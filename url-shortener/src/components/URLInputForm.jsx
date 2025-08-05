import React, { useState } from 'react';
import { TextField, Button, Grid } from '@mui/material';
import { isValidURL, isPositiveInteger, isValidShortcode } from '../utils/validators';

const URLInputForm = ({ onSubmit }) => {
  const [urls, setURLs] = useState([{ url: '', validity: '', shortcode: '' }]);

  const handleChange = (index, field, value) => {
    const newURLs = [...urls];
    newURLs[index][field] = value;
    setURLs(newURLs);
  };

  const handleAdd = () => {
    if (urls.length < 5) setURLs([...urls, { url: '', validity: '', shortcode: '' }]);
  };

  const handleSubmit = () => {
    const valid = urls.every(u =>
      isValidURL(u.url) &&
      (!u.validity || isPositiveInteger(u.validity)) &&
      (!u.shortcode || isValidShortcode(u.shortcode))
    );
    if (valid) onSubmit(urls);
    else alert('Invalid input detected.');
  };

  return (
    <>
      {urls.map((entry, i) => (
        <Grid container spacing={2} key={i}>
          <Grid item xs={12} md={4}>
            <TextField fullWidth label="Original URL" value={entry.url} onChange={e => handleChange(i, 'url', e.target.value)} />
          </Grid>
          <Grid item xs={12} md={3}>
            <TextField fullWidth label="Validity (mins)" value={entry.validity} onChange={e => handleChange(i, 'validity', e.target.value)} />
          </Grid>
          <Grid item xs={12} md={3}>
            <TextField fullWidth label="Custom Shortcode" value={entry.shortcode} onChange={e => handleChange(i, 'shortcode', e.target.value)} />
          </Grid>
        </Grid>
      ))}
      <Button onClick={handleAdd}>Add More</Button>
      <Button variant="contained" onClick={handleSubmit}>Shorten URLs</Button>
    </>
  );
};

export default URLInputForm;
