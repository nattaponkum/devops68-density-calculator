const express = require('express');
const app = express();

app.get('/calculate', (req, res) => {
  const { mass, volume } = req.query;
  if (!mass || !volume) return res.status(400).json({ error: 'Missing mass or volume parameter' });
  
  const m = parseFloat(mass);
  const v = parseFloat(volume);
  
  if (isNaN(m) || isNaN(v)) return res.status(400).json({ error: 'Mass and volume must be numbers' });
  if (v === 0) return res.status(400).json({ error: 'Volume cannot be zero' });
  
  const density = m / v;
  res.json({ mass: m, volume: v, density: Math.round(density * 100) / 100 });
});

app.listen(3025, () => console.log('Density Calculator API on port 3025'));
