import base64
import json
import logging
import os
from typing import Any, Dict, Optional
from fastapi import HTTPException, status
import firebase_admin
from firebase_admin import auth, credentials
from app.core.config import settings

logger = logging.getLogger(__name__)

_firebase_app: Optional[firebase_admin.App] = None


def get_firebase_app() -> firebase_admin.App:
    global _firebase_app

    if _firebase_app is not None:
        return _firebase_app

    if firebase_admin._apps:
        _firebase_app = firebase_admin.get_app()
        return _firebase_app

    # Prefer service account file (local .env or Render Secret File)
    if settings.FIREBASE_CREDENTIALS_PATH and os.path.isfile(settings.FIREBASE_CREDENTIALS_PATH):
        cred = credentials.Certificate(settings.FIREBASE_CREDENTIALS_PATH)
        _firebase_app = firebase_admin.initialize_app(cred)
        return _firebase_app

    _firebase_app = firebase_admin.initialize_app(
        options={"projectId": settings.FIREBASE_PROJECT_ID}
    )
    return _firebase_app


def verify_firebase_id_token(token: str) -> Dict[str, Any]:
    if not token or not token.strip():
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED,
            detail="Authentication token is missing.",
            headers={"WWW-Authenticate": "Bearer"},
        )

    if token.startswith("Bearer "):
        token = token[7:].strip()

    try:
        app = get_firebase_app()
        # check_revoked=False verifies locally against cached public keys
        return auth.verify_id_token(token, app=app, check_revoked=False)
    except auth.ExpiredIdTokenError:
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED,
            detail="Authentication token has expired. Please re-authenticate.",
            headers={"WWW-Authenticate": "Bearer"},
        )
    except auth.InvalidIdTokenError:
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED,
            detail="Invalid authentication token.",
            headers={"WWW-Authenticate": "Bearer"},
        )
    except Exception as exc:
        logger.debug(f"Firebase verification failed: {exc}")

    # Offline fallback for local dev/testing (comment out before deploy)
    if settings.ENVIRONMENT == "development":
        try:
            parts = token.split(".")
            if len(parts) == 3:
                payload_b64 = parts[1] + "=" * ((4 - len(parts[1]) % 4) % 4)
                claims = json.loads(base64.urlsafe_b64decode(payload_b64).decode("utf-8"))
                uid = claims.get("uid") or claims.get("user_id") or claims.get("sub")
                if uid:
                    claims["uid"] = uid
                    return claims
            elif token.startswith("test-token-"):
                uid = token.replace("test-token-", "")
                return {"uid": uid, "email": f"{uid}@example.com", "name": f"User {uid}", "auth_time": 0}
        except Exception:
            pass

    raise HTTPException(
        status_code=status.HTTP_401_UNAUTHORIZED,
        detail="Could not validate credentials.",
        headers={"WWW-Authenticate": "Bearer"},
    )