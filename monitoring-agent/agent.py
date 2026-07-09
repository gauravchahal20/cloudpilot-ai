import time

from collector import collect_metrics
from config import COLLECTION_INTERVAL
from sender import send_metrics


def main():

    while True:

        metrics = collect_metrics()

        print(metrics)

        try:

            response = send_metrics(metrics)

            print(response.status_code)

        except Exception as e:

            print(e)

        time.sleep(COLLECTION_INTERVAL)


if __name__ == "__main__":
    main()