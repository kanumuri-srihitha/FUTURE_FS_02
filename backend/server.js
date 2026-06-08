const express = require('express');
const cors = require('cors');
const dotenv = require('dotenv');
const sequelize = require('./config/database');
const leadRoutes = require('./routes/leadRoutes');

dotenv.config();

const app = express();

// Middleware
app.use(cors());
app.use(express.json());

// Routes
app.use('/api/leads', leadRoutes);

// Sync Database and Start App
const PORT = process.env.PORT || 5000;

sequelize.sync({ force: false }) // 'force: false' prevents dropping tables on every restart
  .then(() => {
    console.log('✅ MySQL Tables Synced Successfully');
    app.listen(PORT, () => {
      console.log(`🚀 Server running on port ${PORT}`);
    });
  })
  .catch((err) => {
    console.error('❌ Failed to sync Database:', err);
  });