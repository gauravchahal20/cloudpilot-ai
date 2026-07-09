import psutil
from collections.abc import Sized

from kube_collector import (
    load_cluster,
    get_nodes,
    get_pods,
    get_namespaces,
)


def _safe_len(value):
    return len(value) if isinstance(value, Sized) else 0


def collect_metrics():

    try:
        load_cluster()

        nodes = _safe_len(get_nodes())
        pods = _safe_len(get_pods())
        namespaces = _safe_len(get_namespaces())

    except Exception:
        nodes = 0
        pods = 0
        namespaces = 0

    return {
        "cpu_percent": psutil.cpu_percent(),

        "memory_percent": psutil.virtual_memory().percent,

        "disk_percent": psutil.disk_usage("/").percent,

        "nodes": nodes,

        "pods": pods,

        "namespaces": namespaces,
    }