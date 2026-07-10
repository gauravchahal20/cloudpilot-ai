from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session

from app.core.dependencies import get_current_user
from app.database.session import get_db
from app.models.user import User
from app.schemas.cluster import ClusterCreate, ClusterResponse
from app.services.cluster_service import (
    create_cluster,
    get_clusters,
    delete_cluster,
)

router = APIRouter(
    prefix="/clusters",
    tags=["Clusters"],
)


@router.post(
    "/{organization_id}",
    response_model=ClusterResponse,
    status_code=201,
)
def register_cluster(
    organization_id: int,
    cluster: ClusterCreate,
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user),
):
    return create_cluster(
        db=db,
        organization_id=organization_id,
        cluster=cluster,
    )


@router.get(
    "/{organization_id}",
    response_model=list[ClusterResponse],
)
def list_clusters(
    organization_id: int,
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user),
):
    return get_clusters(
        db=db,
        organization_id=organization_id,
    )


@router.delete("/{cluster_id}")
def delete_cluster_route(
    cluster_id: int,
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user),
):
    success = delete_cluster(
        db=db,
        cluster_id=cluster_id,
    )
    if not success:
        raise HTTPException(
            status_code=404,
            detail="Cluster not found",
        )
    return {"status": "deleted"}