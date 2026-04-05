require('dotenv').config();
const app = require('./app');
const connectDB = require('./config/db');

// Start DB
connectDB();

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`Ayush AI API running on port ${PORT}`);
});
