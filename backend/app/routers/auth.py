from fastapi import APIRouter, Depends, HTTPException, status
from fastapi.security import OAuth2PasswordBearer, OAuth2PasswordRequestForm
from sqlalchemy import func
from sqlalchemy.orm import Session
from datetime import datetime, timedelta
import threading
import time
from jose import JWTError, jwt
from passlib.context import CryptContext

from ..database import get_db
from ..models.user import User
from ..schemas.user import UserCreate, UserResponse, Token
from ..config import settings

router = APIRouter(prefix="/api/auth", tags=["Auth"])

pwd_context = CryptContext(schemes=["bcrypt"], deprecated="auto")
oauth2_scheme = OAuth2PasswordBearer(tokenUrl="/api/auth/login")

# After this many wrong passwords a username waits. This also lets someone lock out
# another user on purpose, which is why the wait is short.
MAX_WRONG_TRIES = 5
PAUSE_SECONDS = 5 * 60
# ponytail: kept in memory, so a restart clears it and it covers one server process only.
# Move it to the database if the app is ever run with several.
wrong_tries = {}
wrong_tries_lock = threading.Lock()


def count_try(name: str):
    # Counted before the password check, so many requests at once cannot all slip through.
    with wrong_tries_lock:
        count, last = wrong_tries.get(name, (0, 0.0))
        if time.monotonic() - last >= PAUSE_SECONDS:
            count = 0
        if count >= MAX_WRONG_TRIES:
            raise HTTPException(status_code=429, detail="Too many wrong tries. Wait 5 minutes.")
        wrong_tries[name] = (count + 1, time.monotonic())

def verify_password(plain_password, hashed_password):
    return pwd_context.verify(plain_password, hashed_password)

def get_password_hash(password):
    return pwd_context.hash(password)

def create_access_token(data: dict, expires_delta: timedelta = None):
    to_encode = data.copy()
    expire = datetime.utcnow() + (expires_delta or timedelta(minutes=settings.ACCESS_TOKEN_EXPIRE_MINUTES))
    to_encode.update({"exp": expire})
    return jwt.encode(to_encode, settings.SECRET_KEY, algorithm=settings.ALGORITHM)

def get_current_user(token: str = Depends(oauth2_scheme), db: Session = Depends(get_db)):
    credentials_exception = HTTPException(
        status_code=status.HTTP_401_UNAUTHORIZED,
        detail="Could not validate credentials",
        headers={"WWW-Authenticate": "Bearer"},
    )
    try:
        payload = jwt.decode(token, settings.SECRET_KEY, algorithms=[settings.ALGORITHM])
        username: str = payload.get("sub")
        if username is None:
            raise credentials_exception
    except JWTError:
        raise credentials_exception
    user = db.query(User).filter(User.username == username).first()
    if user is None:
        raise credentials_exception
    return user

@router.post("/register", response_model=UserResponse)
def register(user_data: UserCreate, db: Session = Depends(get_db)):
    db_user = db.query(User).filter((func.trim(User.username) == user_data.username) | (User.email == user_data.email)).first()
    if db_user:
        raise HTTPException(status_code=400, detail="Username or Email already registered")
    
    hashed_pwd = get_password_hash(user_data.password)
    new_user = User(
        username=user_data.username,
        email=user_data.email,
        hashed_password=hashed_pwd,
        role="Security Analyst"
    )
    db.add(new_user)
    db.commit()
    db.refresh(new_user)
    return new_user

@router.post("/login", response_model=Token)
def login(form_data: OAuth2PasswordRequestForm = Depends(), db: Session = Depends(get_db)):
    # Compare trimmed names, so an account already saved with a stray space can still sign in.
    name = form_data.username.strip()
    count_try(name)
    matches = db.query(User).filter(func.trim(User.username) == name).all()
    user = next((u for u in matches if verify_password(form_data.password, u.hashed_password)), None)
    if not user:
        raise HTTPException(status_code=400, detail="Incorrect username or password")
    wrong_tries.pop(name, None)

    access_token = create_access_token(data={"sub": user.username})
    return {
        "access_token": access_token,
        "token_type": "bearer",
        "user": user
    }

@router.get("/me", response_model=UserResponse)
def get_me(current_user: User = Depends(get_current_user)):
    return current_user
