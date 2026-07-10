from sqlalchemy.orm import Session

from app.models.organization import Organization
from app.schemas.organization import OrganizationCreate


def create_organization(
    db: Session,
    owner_id: int,
    organization: OrganizationCreate,
):

    existing = (
        db.query(Organization)
        .filter(
            Organization.name == organization.name,
            Organization.owner_id == owner_id,
        )
        .first()
    )

    if existing:
        return existing

    org = Organization(
        name=organization.name,
        owner_id=owner_id,
    )

    db.add(org)
    db.commit()
    db.refresh(org)

    return org


def get_organizations(db: Session, owner_id: int):
    return (
        db.query(Organization)
        .filter(Organization.owner_id == owner_id)
        .all()
    )


def delete_organization(db: Session, owner_id: int, organization_id: int):
    org = (
        db.query(Organization)
        .filter(
            Organization.id == organization_id,
            Organization.owner_id == owner_id,
        )
        .first()
    )
    if org:
        db.delete(org)
        db.commit()
        return True
    return False