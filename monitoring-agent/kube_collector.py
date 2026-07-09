from kubernetes import client, config


def load_cluster():
    config.load_kube_config()


def get_nodes():
    v1 = client.CoreV1Api()
    resp = v1.list_node()
    # some kubernetes client stubs may not expose `items` on the response type,
    # so use getattr to safely extract it when present
    return getattr(resp, "items", resp)


def get_pods():
    v1 = client.CoreV1Api()
    resp = v1.list_pod_for_all_namespaces()
    return getattr(resp, "items", resp)


def get_namespaces():
    v1 = client.CoreV1Api()
    resp = v1.list_namespace()
    return getattr(resp, "items", resp)