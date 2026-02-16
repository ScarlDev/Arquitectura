const LOG_LEVELS = {
    ERROR: 'ERROR',
    WARN: 'WARN',
    INFO: 'INFO',
    DEBUG: 'DEBUG',
};

const formatMessage = (level, message) => {
    const timestamp = new Date().toISOString();
    return `[${timestamp}] [${level}]`;
};

export const logger = {
    error: (message, ...args) => {
        console.error(formatMessage(LOG_LEVELS.ERROR, message), message, ...args);
    },

    warn: (message, ...args) => {
        console.warn(formatMessage(LOG_LEVELS.WARN, message), message, ...args);
    },

    info: (message, ...args) => {
        console.log(formatMessage(LOG_LEVELS.INFO, message), message, ...args);
    },

    debug: (message, ...args) => {
        if (process.env.NODE_ENV === 'development') {
            console.log(formatMessage(LOG_LEVELS.DEBUG, message), message, ...args);
        }
    },
};
