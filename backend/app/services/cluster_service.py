from sqlalchemy.orm import Session

from app.models.cluster import Cluster
from app.schemas.cluster import ClusterCreate


def create_cluster(
    db: Session,
    organization_id: int,
    cluster: ClusterCreate,
):
    db_cluster = Cluster(
        name=cluster.name,
        provider=cluster.provider,
        region=cluster.region,
        kubernetes_version=cluster.kubernetes_version,
        organization_id=organization_id,
    )

    db.add(db_cluster)
    db.commit()
    db.refresh(db_cluster)

    return db_cluster


def get_clusters(
    db: Session,
    organization_id: int,
):
    return (
        db.query(Cluster)
        .filter(Cluster.organization_id == organization_id)
        .all()
    )


def delete_cluster(db: Session, cluster_id: int):
    cluster = db.query(Cluster).filter(Cluster.id == cluster_id).first()
    if cluster:
        db.delete(cluster)
        db.commit()
        return True
    return False