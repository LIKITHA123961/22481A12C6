const mockDB = new Map();
const clickStats = new Map();

export const shortenURL = async ({ originalURL, validity, shortcode }) => {
  const code = shortcode || Math.random().toString(36).substring(2, 8);
  if (mockDB.has(code)) throw new Error('Shortcode already exists');
  const now = Date.now();
  const expiry = now + (validity || 30) * 60000;
  mockDB.set(code, { originalURL, createdAt: now, expiry });
  clickStats.set(code, []);
  return { shortcode: code, expiry };
};

export const getOriginalURL = (shortcode) => {
  const entry = mockDB.get(shortcode);
  if (!entry || entry.expiry < Date.now()) throw new Error('Expired or invalid');
  return entry.originalURL;
};

export const logClick = (shortcode, source = 'direct') => {
  if (!clickStats.has(shortcode)) return;
  clickStats.get(shortcode).push({ time: new Date().toISOString(), source });
};

export const getAllStats = () => {
  return Array.from(mockDB.entries()).map(([code, { originalURL, createdAt, expiry }]) => ({
    shortcode: code,
    originalURL,
    createdAt,
    expiry,
    totalClicks: clickStats.get(code)?.length || 0,
    clicks: clickStats.get(code) || []
  }));
};