import type { ISwap } from "./swap"
import type {ICpu} from "./cpu.ts";
import type {IDisk} from "./disk.ts";
import type {IProcess} from "./process.ts";
import type {IMemory} from "./memory.ts";
import type {IGpu} from "./gpu.ts";
import type {IDocker} from "./IDocker.ts";

export interface ISystem {
    "uptime": number,
    "host_name": string
    "timestamp": number,
    "kernel_long_version": string,
    "long_os_version": string,
    "cpu": ICpu
    "disk": IDisk[],
    "docker": IDocker |null,
    "gpu":IGpu |null,
    "memory": IMemory,
    "processes": IProcess[]
    "swap": ISwap |null,
}