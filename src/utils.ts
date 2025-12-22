


export function formatBytes(bytes: number, decimals: number = 2): string {
    if (bytes === 0) return '0B';

    const k = 1024;
    const dm = decimals < 0 ? 0 : decimals;
    const sizes = ['B', 'K', 'M', 'G', 'T'];

    const i = Math.floor(Math.log(bytes) / Math.log(k));

    return parseFloat((bytes / Math.pow(k, i)).toFixed(dm)) +"" + sizes[i];
}



// 秒转化为 天:时:分:秒 格式
export function formatSeconds(seconds: number): string {
    // 确保输入是有效数字
    if (typeof seconds !== 'number' || seconds < 0) {
        return "00:00:00:00";
    }

    // 1. 计算天 (d)，天数不需要限制在两位
    const d = Math.floor(seconds / (24 * 3600));

    // 2. 剩余秒数
    const remainingSeconds = seconds % (24 * 3600);

    // 3. 计算时、分、秒
    const h = Math.floor(remainingSeconds / 3600); // 0-23
    const m = Math.floor((remainingSeconds % 3600) / 60); // 0-59
    const s = Math.floor(remainingSeconds % 60); // 0-59

    // 4. 格式化输出
    // 只有 h, m, s 强制 padStart(2, '0')
    const formattedH = h.toString().padStart(2, '0');
    const formattedM = m.toString().padStart(2, '0');
    const formattedS = s.toString().padStart(2, '0');

    // 天数 d 保持原样，只做字符串转换，不限制位数
    const formattedD = d.toString();

    // 返回格式：d:hh:mm:ss
    return `${formattedD}:${formattedH}:${formattedM}:${formattedS}`;
}


export function formatJson(value: any) {
    if (value === null || value === undefined) return 'null'
    try {
        return JSON.stringify(value, null, 2)
    } catch {
        return String(value)
    }
}


/**
 * 将 Unix 时间戳转换为日期时间字符串
 * @param timestamp 时间戳（可以是秒或毫秒）
 * @param isMilliseconds 是否为毫秒时间戳（默认为 true，即大多数 JS 时间戳为毫秒）
 * @param format 格式化选项：
 *   - 'default': YYYY-MM-DD HH:mm:ss（默认）
 *   - 'iso': ISO 8601 格式（如 2025-12-19T10:30:45.000Z）
 *   - 'locale': 使用本地格式（如中文环境下：2025年12月19日 10:30:45）
 * @returns 格式化后的日期时间字符串
 */
export function timestampToDateTime(
    timestamp: number,
    isMilliseconds: boolean = true,
    format: 'default' | 'iso' | 'locale' = 'default'
): string {
    // 如果是秒级时间戳，转换为毫秒
    const date = new Date(isMilliseconds ? timestamp : timestamp * 1000);

    // 检查是否为有效日期
    if (isNaN(date.getTime())) {
        return '无效的时间戳';
    }

    switch (format) {
        case 'iso':
            return date.toISOString();
        case 'locale':
            return date.toLocaleString('zh-CN', {
                year: 'numeric',
                month: '2-digit',
                day: '2-digit',
                hour: '2-digit',
                minute: '2-digit',
                second: '2-digit',
                hour12: false,
            }).replace(/\//g, '-');

        case 'default':
        default:
            const year = date.getFullYear();
            const month = String(date.getMonth() + 1).padStart(2, '0');
            const day = String(date.getDate()).padStart(2, '0');
            const hours = String(date.getHours()).padStart(2, '0');
            const minutes = String(date.getMinutes()).padStart(2, '0');
            const seconds = String(date.getSeconds()).padStart(2, '0');

            return `${year}-${month}-${day} ${hours}:${minutes}:${seconds}`;
    }
}



