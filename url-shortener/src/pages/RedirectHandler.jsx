import React, { useEffect } from 'react';
import { useParams } from 'react-router-dom';
import { getOriginalURL, logClick } from '../utils/api';

const RedirectHandler = () => {
  const { shortcode } = useParams();

  useEffect(() => {
    try {
      const url = getOriginalURL(shortcode);
      logClick(shortcode, document.referrer || 'direct');
      window.location.href = url;
    } catch {
      alert('Link expired or invalid');
    }
  }, [shortcode]);

  return <p>Redirecting...</p>;
};

export default RedirectHandler;

