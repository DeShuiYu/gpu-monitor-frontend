export interface IProcess {
    "cmd": string[],
    "cpu_usage": number,
    "memory": number,
    "name":string,
    "pid": number,
    "ppid": number,
    "runtime": number,
    "status": string
    "virtual_memory": number,
}