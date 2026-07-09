from pydantic import BaseModel


class MetricCreate(BaseModel):
    cpu_percent: float
    memory_percent: float
    disk_percent: float