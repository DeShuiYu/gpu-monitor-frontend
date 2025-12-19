export interface ICpuCore {

    "brand": string
    "cpu_usage": number,
    "frequency": number,
    "name": string,
    "vendor_id": string
}

export interface ICpu {
    "cpu_arch": string,
    "cpus": ICpuCore[],
    "fifteen_load_avg": number,
    "five_load_avg": number,
    "one_load_avg": number,
    "physical_core_count": number,
    "total_cpu_usage": number,
}