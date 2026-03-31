require('dotenv').config();
const express = require('express');
const pool = require('./config/db');

const app = express();
app.use(express.json());


const akrRoutes = require('./routes/AkrRoutes');
const rechargeRoutes = require('./routes/rechargeRoutes')
const banner = require('./routes/bannerManagements')
const popup = require('./routes/popupManagements')

app.use('/uploads', express.static('uploads'));


pool.connect()
  .then(client => {
    console.log('PostgreSQL connected successfully');
    client.release();
  })
  .catch(err => {
    console.error('PostgreSQL connection failed:', err.message);
  });

app.use('/api', akrRoutes);
app.use('/api',rechargeRoutes)
app.use('/api',banner)
app.use('/api',popup)

const port = process.env.PORT || 5050;
app.listen(port, () => {
  console.log(`Server running on port ${port}`);
});