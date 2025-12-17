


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