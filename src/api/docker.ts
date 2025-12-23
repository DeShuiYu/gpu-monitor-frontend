// 获取 Docker 信息
import type {IDocker} from "../types/docker.ts";
import {request} from "./index.ts";

export const getDockerEntryInfo = async (): Promise<IDocker> => {
    try {
        const response = await request.get("/docker");
        return response.data as IDocker;
    } catch (error) {
        console.error("Failed to fetch Docker info:", error);
        throw error; // 重新抛出错误，让调用方处理
    }
};