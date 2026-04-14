const express = require('express');
const app = express();

app.get('/', (req, res) => {
  res.status(200).json({ message: 'API is running' });
});

app.get('/health', (req, res) => {
  res.status(200).json({ message: 'healthy' });
});

app.get('/me', (req, res) => {
  res.status(200).json({
    name: 'Vivian Nduka',
    email: 'ifechukwudenduka@gmail.com',
    github: 'https://github.com/Vivian-04'
  });
});

app.listen(3000, () => {
  console.log('API running on port 3000');
});
