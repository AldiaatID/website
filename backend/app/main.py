from __future__ import annotations

import json
import os
import secrets
import sqlite3
from contextlib import asynccontextmanager
from datetime import datetime, timedelta, timezone
from pathlib import Path
from typing import Annotated, Any

import jwt
from fastapi import Depends, FastAPI, HTTPException, status
from fastapi.middleware.cors import CORSMiddleware
from fastapi.security import HTTPAuthorizationCredentials, HTTPBearer
from pydantic import BaseModel

from app.default_content import DEFAULT_CONTENT


DB_PATH = Path(os.environ.get("DB_PATH", "/data/app.db"))
JWT_ALGORITHM = "HS256"
JWT_TTL_DAYS = 7


def _resolve_secret(env_name: str) -> str:
    """Read a secret from env or generate a stable fallback for local dev."""
    value = os.environ.get(env_name)
    if value:
        return value
    if env_name == "ADMIN_PASSWORD":
        return "admin"
    if env_name == "JWT_SECRET":
        return secrets.token_urlsafe(32)
    return ""


ADMIN_PASSWORD = _resolve_secret("ADMIN_PASSWORD")
JWT_SECRET = _resolve_secret("JWT_SECRET")


def _connect() -> sqlite3.Connection:
    DB_PATH.parent.mkdir(parents=True, exist_ok=True)
    conn = sqlite3.connect(DB_PATH)
    conn.row_factory = sqlite3.Row
    return conn


def _init_db() -> None:
    with _connect() as conn:
        conn.execute(
            """
            CREATE TABLE IF NOT EXISTS content (
                id INTEGER PRIMARY KEY CHECK (id = 1),
                data TEXT NOT NULL,
                updated_at TEXT NOT NULL
            )
            """
        )
        row = conn.execute("SELECT 1 FROM content WHERE id = 1").fetchone()
        if not row:
            conn.execute(
                "INSERT INTO content (id, data, updated_at) VALUES (1, ?, ?)",
                (json.dumps(DEFAULT_CONTENT), datetime.now(timezone.utc).isoformat()),
            )
        conn.commit()


@asynccontextmanager
async def lifespan(_: FastAPI):
    _init_db()
    yield


app = FastAPI(lifespan=lifespan)

# Disable CORS. Do not remove this for full-stack development.
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],  # Allows all origins
    allow_credentials=True,
    allow_methods=["*"],  # Allows all methods
    allow_headers=["*"],  # Allows all headers
)


bearer_scheme = HTTPBearer(auto_error=False)


class LoginRequest(BaseModel):
    password: str


class LoginResponse(BaseModel):
    access_token: str
    token_type: str = "bearer"


def _create_token() -> str:
    payload = {
        "sub": "admin",
        "iat": int(datetime.now(timezone.utc).timestamp()),
        "exp": int(
            (datetime.now(timezone.utc) + timedelta(days=JWT_TTL_DAYS)).timestamp()
        ),
    }
    return jwt.encode(payload, JWT_SECRET, algorithm=JWT_ALGORITHM)


def _require_admin(
    credentials: Annotated[
        HTTPAuthorizationCredentials | None, Depends(bearer_scheme)
    ],
) -> str:
    if credentials is None or not credentials.credentials:
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED, detail="Missing token"
        )
    try:
        payload = jwt.decode(
            credentials.credentials, JWT_SECRET, algorithms=[JWT_ALGORITHM]
        )
    except jwt.ExpiredSignatureError as exc:
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED, detail="Token expired"
        ) from exc
    except jwt.InvalidTokenError as exc:
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED, detail="Invalid token"
        ) from exc
    if payload.get("sub") != "admin":
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED, detail="Invalid subject"
        )
    return "admin"


@app.get("/healthz")
async def healthz() -> dict[str, str]:
    return {"status": "ok"}


@app.post("/api/auth/login", response_model=LoginResponse)
async def login(req: LoginRequest) -> LoginResponse:
    if not ADMIN_PASSWORD:
        raise HTTPException(
            status_code=status.HTTP_500_INTERNAL_SERVER_ERROR,
            detail="Admin password not configured",
        )
    if not secrets.compare_digest(req.password, ADMIN_PASSWORD):
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED, detail="Password salah"
        )
    return LoginResponse(access_token=_create_token())


@app.get("/api/auth/verify")
async def verify(_: Annotated[str, Depends(_require_admin)]) -> dict[str, bool]:
    return {"ok": True}


@app.get("/api/content")
async def get_content() -> dict[str, Any]:
    with _connect() as conn:
        row = conn.execute(
            "SELECT data, updated_at FROM content WHERE id = 1"
        ).fetchone()
    if not row:
        return {"data": DEFAULT_CONTENT, "updated_at": None}
    return {"data": json.loads(row["data"]), "updated_at": row["updated_at"]}


@app.put("/api/content")
async def put_content(
    payload: dict[str, Any],
    _: Annotated[str, Depends(_require_admin)],
) -> dict[str, Any]:
    if not isinstance(payload, dict):
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail="Body harus berupa objek JSON",
        )
    now = datetime.now(timezone.utc).isoformat()
    with _connect() as conn:
        conn.execute(
            "UPDATE content SET data = ?, updated_at = ? WHERE id = 1",
            (json.dumps(payload), now),
        )
        conn.commit()
    return {"data": payload, "updated_at": now}


@app.post("/api/content/reset")
async def reset_content(
    _: Annotated[str, Depends(_require_admin)],
) -> dict[str, Any]:
    now = datetime.now(timezone.utc).isoformat()
    with _connect() as conn:
        conn.execute(
            "UPDATE content SET data = ?, updated_at = ? WHERE id = 1",
            (json.dumps(DEFAULT_CONTENT), now),
        )
        conn.commit()
    return {"data": DEFAULT_CONTENT, "updated_at": now}
