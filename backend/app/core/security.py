import logging
from typing import Optional
from fastapi import Depends, HTTPException, status
from fastapi.security import HTTPAuthorizationCredentials, HTTPBearer
from sqlalchemy.exc import IntegrityError
from sqlalchemy.orm import Session
from app.core.database import get_db
from app.core.firebase import verify_firebase_id_token
from app.models.user import User

logger = logging.getLogger(__name__)

bearer_scheme = HTTPBearer(auto_error=False)
ADMIN_EMAILS = {"admin@lumen.com", "admin@lumenhardware.com", "demo.account@lumen.com"}


def get_current_user(
    auth_header: Optional[HTTPAuthorizationCredentials] = Depends(bearer_scheme),
    db: Session = Depends(get_db),
) -> User:
    """Verify Firebase Bearer token and return the synced PostgreSQL User."""
    if not auth_header or not auth_header.credentials:
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED,
            detail="Authentication required. Provide a Bearer token.",
            headers={"WWW-Authenticate": "Bearer"},
        )

    claims = verify_firebase_id_token(auth_header.credentials)
    uid = claims.get("uid") or claims.get("sub") or claims.get("user_id")
    if not uid:
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED,
            detail="Token payload is missing uid.",
            headers={"WWW-Authenticate": "Bearer"},
        )

    user = db.query(User).filter(User.id == uid).first()

    if not user:
        # Auto-sync new Firebase user into PostgreSQL
        email = claims.get("email") or f"{uid}@user.lumen"
        name = (claims.get("name") or claims.get("displayName") or "").strip()
        parts = name.split(maxsplit=1)
        first_name = parts[0] if parts else ""
        last_name = parts[1] if len(parts) > 1 else ""
        assigned_role = "admin" if email.strip().lower() in ADMIN_EMAILS else "user"

        user = User(
            id=uid,
            email=email,
            role=assigned_role,
            name=name,
            first_name=first_name,
            last_name=last_name,
            avatar=claims.get("picture"),
            is_active=True,
        )
        try:
            db.add(user)
            db.commit()
            db.refresh(user)
            logger.info(f"Synced new user: uid={uid}, role={assigned_role}")
        except IntegrityError:
            # Handle concurrent first-login requests inserting the same user
            db.rollback()
            user = db.query(User).filter(User.id == uid).first()
    elif user.email and user.email.strip().lower() in ADMIN_EMAILS and user.role != "admin":
        user.role = "admin"
        db.commit()
        db.refresh(user)

    if not user or not user.is_active:
        raise HTTPException(
            status_code=status.HTTP_403_FORBIDDEN,
            detail="Your user account has been deactivated. Please contact support.",
        )

    return user


def get_current_user_optional(
    auth_header: Optional[HTTPAuthorizationCredentials] = Depends(bearer_scheme),
    db: Session = Depends(get_db),
) -> Optional[User]:
    """Return the authenticated User if a valid token is sent, otherwise None."""
    if not auth_header or not auth_header.credentials:
        return None
    try:
        return get_current_user(auth_header=auth_header, db=db)
    except HTTPException:
        return None


def require_admin(current_user: User = Depends(get_current_user)) -> User:
    """Allow access only if the authenticated user has the 'admin' role."""
    if current_user.role != "admin":
        raise HTTPException(
            status_code=status.HTTP_403_FORBIDDEN,
            detail="Forbidden: Administrator privileges required.",
        )
    return current_user


def verify_user_access(target_user_id: str, current_user: User) -> None:
    """Ensure the caller is either the target user or an admin."""
    if current_user.role == "admin":
        return
    if current_user.id != str(target_user_id):
        raise HTTPException(
            status_code=status.HTTP_403_FORBIDDEN,
            detail="Forbidden: You cannot access another user's data.",
        )