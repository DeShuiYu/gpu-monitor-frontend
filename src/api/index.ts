import axios from 'axios';
import {BASE_URL} from "../constant.ts";

export const request = axios.create({
    baseURL: BASE_URL,
    timeout: 10000,
    headers: {
        'Content-Type': 'application/json',
    },
});

