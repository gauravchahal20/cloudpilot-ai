from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session

from app.database.session import get_db
from app.schemas.metric import MetricCreate
from app.services.metric_service import (
    create_metric,
    get_metrics,
)

router = APIRouter(
    prefix="/metrics",
    tags=["Metrics"],
)


@router.post("")
def receive_metrics(
    metric: MetricCreate,
    db: Session = Depends(get_db),
):
    db_metric = create_metric(
        db=db,
        metric=metric,
    )

    return {
        "status": "received",
        "metric": db_metric,
    }


@router.get("")
def list_metrics(
    db: Session = Depends(get_db),
):
    return get_metrics(db)