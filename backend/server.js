const express = require('express');
const app = express();
const port = 8000;
app.use(express.json());
app.post('/api/submit-order', (req, res) => {
  res.json({ message: 'Your item will be delivered soon.' });
});
app.listen(port,() =>{
  console.log(`server running on http://localhost:${port}`);
});