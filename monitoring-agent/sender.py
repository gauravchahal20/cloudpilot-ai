import requests

from config import BACKEND_URL


def send_metrics(metrics):

    url = f"{BACKEND_URL}/metrics"

    response = requests.post(
        url,
        json=metrics,
        timeout=10,
    )

    return response