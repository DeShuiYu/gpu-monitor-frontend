

export interface IGpuCore {
    "architecture": string
    "bar1_memory_info": {
        "free": number,
        "total": number,
        "used": number
    },
    "brand": string,
    "current_pcie_link_gen": number,
    "current_pcie_link_width": number,
    "fan_speed": [],
    "index": number,
    "max_pcie_link_gen": number,
    "max_pcie_link_speed": number,
    "max_pcie_link_width": number,
    "memory_info": {
        "free": number,
        "reserved": number,
        "total": number,
        "used": number,
        "version": number,
    },
    "name":string,
    "pci_info": {
        "bus": number,
        "bus_id": string,
        "device": number,
        "domain": number,
        "pci_device_id": number,
        "pci_sub_system_id": number
    },
    "pcie_link_speed": number
    "pcie_replay_counter": number,
    "pcie_throughput_receive": number,
    "pcie_throughput_send": number,
    "performance_state": string
    "power_management_limit": number,
    "power_management_limit_constraints": {
        "max_limit": number,
        "min_limit": number
    },
    "power_management_limit_default": number,
    "power_source": string,
    "power_usage": number,
    "processes": [],
    "temperature": number,
    "utilization_rates": {
        "gpu": number,
        "memory": number
    },
    util: number,
    mutil: number,
    "uuid": string,
}

export interface IGpu {
    "cuda_version": number,
    "driver_version": string,
    "gpus": IGpuCore[]
}