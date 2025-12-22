export interface IDockerContainer {
    "command": string,
    "created": number,
    "host_config": {
        "NetworkMode": string,
    },
    "id": string,
    "image": string,
    "image_id": string,
    "image_manifest_descriptor": null,
    "labels": {
        "maintainer": string,
    },
    "mounts": {
        "Destination": string,
        "Driver": string,
        "Mode": string,
        "Name": string,
        "Propagation": "",
        "RW": true,
        "Source": string,
        "Type": string,
    }[],
    "names": string[],
    "network_settings": {
        "Networks": {
            "bridge": {
                "EndpointID": string,
                "Gateway": string,
                "GlobalIPv6Address": string,
                "GlobalIPv6PrefixLen": number,
                "GwPriority": number,
                "IPAddress": string,
                "IPAMConfig": {},
                "IPPrefixLen": number,
                "IPv6Gateway": string,
                "MacAddress": string,
                "NetworkID": string,
            }
        }
    },
    "ports": {
        "IP": string,
        "PrivatePort": string,
        "PublicPort": string,
        "Type": string,
    }[],
    "size_root_fs": null,
    "size_rw": null,
    "state": string
    "status": string,
}

export interface IDockerImage {
    "containers": number,
    "created": number,
    "descriptor": null,
    "id": string,
    "labels": {
        "org.opencontainers.image.ref.name": string,
        "org.opencontainers.image.version": string,
    },
    "manifests": any[] | null,
    "parent_id": string,
    "repo_digests": string[],
    "repo_tags": string[],
    "shared_size": number,
    "size": number,
    "virtual_size": number | null
}


export interface IDockerVersions {
    "api_version": string,
    "arch": string,
    "build_time": string,
    "git_commit": string,
    "go_version": string,
    "kernel_version": string,
    "min_api_version": string,
    "os": string,
    "system_version_platform": string,
    "version": string,
}


export interface IDocker {
    "client_version": string,
    "versions": IDockerVersions,
    "images": IDockerImage[],
    "containers": IDockerContainer[],
}