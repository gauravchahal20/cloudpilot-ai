from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session

from app.core.dependencies import get_current_user
from app.database.session import get_db
from app.models.user import User
from app.schemas.organization import (
    OrganizationCreate,
    OrganizationResponse,
)
from app.services.organization_service import (
    create_organization,
    get_organizations,
    delete_organization,
)

router = APIRouter(
    prefix="/organizations",
    tags=["Organizations"],
)


@router.post(
    "",
    response_model=OrganizationResponse,
    status_code=201,
)
def create_org(
    organization: OrganizationCreate,
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user),
):
    return create_organization(
        db=db,
        owner_id=current_user.id,
        organization=organization,
    )


@router.get(
    "",
    response_model=list[OrganizationResponse],
)
def list_orgs(
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user),
):
    return get_organizations(
        db=db,
        owner_id=current_user.id,
    )


@router.delete("/{organization_id}")
def delete_org(
    organization_id: int,
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user),
):
    success = delete_organization(
        db=db,
        owner_id=current_user.id,
        organization_id=organization_id,
    )
    if not success:
        raise HTTPException(
            status_code=404,
            detail="Organization not found or you are not the owner",
        )
    return {"status": "deleted"}


