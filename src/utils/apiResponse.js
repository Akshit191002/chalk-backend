export const response = (code, message, data = null, req = {}) => {
    const details = {
        method: req.method || null,
        endPoint: req.originalUrl || null,
        code,
        message,
        data
    };

    return { code, message, data };
};
