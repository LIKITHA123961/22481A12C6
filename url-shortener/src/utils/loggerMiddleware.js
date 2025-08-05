export const logger = (message, data = {}) => {
  const timestamp = new Date().toISOString();
  const logEntry = { timestamp, message, ...data };
  console.log('[CUSTOM_LOGGER]', JSON.stringify(logEntry));
};
