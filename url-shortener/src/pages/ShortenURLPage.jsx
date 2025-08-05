import React, { useState } from 'react';
import URLInputForm from '../components/URLInputForm';
import { shortenURL } from '../utils/api';
import { logger } from '../utils/loggerMiddleware';
import { Card, Typography } from '@mui/material';

const ShortenURLPage = () => {
  const [results, setResults] = useState([]);

  const handleSubmit = async (urls) => {
    const shortened = [];
    for (let u of urls) {
      try {
        const res = await shortenURL({ originalURL: u.url, validity: +u.validity || 30, shortcode: u.shortcode });
        shortened.push({ ...res, originalURL: u.url });
        logger('ShortenSuccess', res);
      } catch (err) {
        logger('ShortenError', { error: err.message });
        alert(err.message);
      }
    }
    setResults(shortened);
  };

  return (
    <div style={{ padding: 20 }}>
      <Typography variant="h4">URL Shortener</Typography>
      <URLInputForm onSubmit={handleSubmit} />
      {results.map(r => (
        <Card key={r.shortcode} style={{ marginTop: 10, padding: 10 }}>
          <Typography>Original: {r.originalURL}</Typography>
          <Typography>Short: http://localhost:3000/{r.shortcode}</Typography>
          <Typography>Expires at: {new Date(r.expiry).toLocaleString()}</Typography>
        </Card>
      ))}
    </div>
  );
};

export default ShortenURLPage;

