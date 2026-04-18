const express = require('express');
const path = require('path');
const app = express();
const PORT = process.env.PORT || 3000;

// Serve static files from the current directory
app.use(express.static(__dirname));

// Express route to handle all requests and return index.html for SPA behavior
app.get('*', (req, res) => {
  res.sendFile(path.join(__dirname, 'index.html'));
});

app.listen(PORT, () => {
  console.log(`TNCE College Management Server is running on http://localhost:${PORT}`);
  console.log('You can also view the site by opening index.html directly in your browser.');
});
