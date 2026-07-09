from sqlalchemy.orm import Session

from app.models.metric import Metric
from app.schemas.metric import MetricCreate


def create_metric(
    db: Session,
    metric: MetricCreate,
):
    db_metric = Metric(**metric.model_dump())

    db.add(db_metric)
    db.commit()
    db.refresh(db_metric)

    return db_metric


def get_metrics(db: Session):
    return (
        db.query(Metric)
        .order_by(Metric.id.desc())
        .all()
    )