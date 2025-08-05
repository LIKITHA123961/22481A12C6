import React, { useEffect, useState } from 'react';
import { getAllStats } from '../utils/api';
import { Card, Typography } from '@mui/material';

const StatisticsPage = () => {
  const [stats, setStats] = useState([]);

  useEffect(() => {
    setStats(getAllStats());
  }, []);

  return (
    <div style={{ padding: 20 }}>
      <Typography variant="h4">Shortened URL Stats</Typography>
      {stats.map(item => (
        <Card key={item.shortcode} style={{ marginTop: 10, padding: 10 }}>
          <Typography><b>Short URL:</b> http://localhost:3000/{item.shortcode}</Typography>
          <Typography><b>Original:</b> {item.originalURL}</Typography>
          <Typography><b>Created:</b> {new Date(item.createdAt).toLocaleString()}</Typography>
          <Typography><b>Expires:</b> {new Date(item.expiry).toLocaleString()}</Typography>
          <Typography><b>Clicks:</b> {item.totalClicks}</Typography>
          <Typography><b>Click Details:</b></Typography>
          {item.clicks.map((c, i) => (
            <Typography key={i}>
              • {c.time} from {c.source}
            </Typography>
          ))}
        </Card>
      ))}
    </div>
  );
};

export default StatisticsPage;
