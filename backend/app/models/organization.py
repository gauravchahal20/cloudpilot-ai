from __future__ import annotations

from sqlalchemy import ForeignKey, Integer, String
from sqlalchemy.orm import Mapped, mapped_column, relationship
from typing import TYPE_CHECKING

from app.database.base import Base


class Organization(Base):
    __tablename__ = "organizations"

    id: Mapped[int] = mapped_column(
        Integer,
        primary_key=True,
        index=True,
    )

    name: Mapped[str] = mapped_column(
        String(150),
        unique=True,
        nullable=False,
    )

    owner_id: Mapped[int] = mapped_column(
        ForeignKey("users.id"),
        nullable=False,
    )

    owner: Mapped["User"] = relationship(
        "User",
        back_populates="organizations",
    )

    clusters: Mapped[list["Cluster"]] = relationship(
        "Cluster",
        back_populates="organization",
        cascade="all, delete-orphan",
    )

if TYPE_CHECKING:
    # import for type checkers to resolve the forward reference
    from app.models.cluster import Cluster
    from app.models.user import User