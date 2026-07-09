from pydantic import BaseModel


class ClusterCreate(BaseModel):
    name: str
    provider: str
    region: str
    kubernetes_version: str


class ClusterResponse(BaseModel):
    id: int
    name: str
    provider: str
    region: str
    kubernetes_version: str
    organization_id: int

    model_config = {
        "from_attributes": True
    }
