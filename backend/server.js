const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const helmet = require('helmet');
const bodyParser = require('body-parser');
require('dotenv').config();

const User = require('./models/User');
const app = express();
const PORT = process.env.PORT || 5001;

app.use(helmet());
app.use(cors());
app.use(bodyParser.json());
app.use(bodyParser.urlencoded({ extended: true }));

mongoose.connect(process.env.MONGODB_URI || 'mongodb://localhost:27017/bootcamp', {
  serverSelectionTimeoutMS: 10000,
});

const db = mongoose.connection;
db.on('error', (error) => {
  console.error('MongoDB connection error:', error.message);
});
db.on('disconnected', () => {
  console.warn('MongoDB disconnected. Waiting to reconnect...');
});
db.on('reconnected', () => {
  console.log('MongoDB reconnected');
});
db.once('open', async () => {
  console.log('Connected to MongoDB');
  await seedAdminUser();
});

async function seedAdminUser() {
  const adminEmail = process.env.ADMIN_EMAIL;
  const adminPassword = process.env.ADMIN_PASSWORD;

  if (!adminEmail || !adminPassword) {
    console.log('Admin seed skipped: set ADMIN_EMAIL and ADMIN_PASSWORD in .env');
    return;
  }

  const existingAdmin = await User.findOne({ email: adminEmail.toLowerCase() });
  if (existingAdmin) return;

  await User.create({
    name: process.env.ADMIN_NAME || 'Bootcamp Admin',
    email: adminEmail,
    password: adminPassword,
    phone: process.env.ADMIN_PHONE || '+2340000000000',
    role: 'admin',
  });

  console.log(`Admin account created for ${adminEmail}`);
}

app.use('/api/auth', require('./routes/auth'));
app.use('/api/programs', require('./routes/programs'));
app.use('/api/applications', require('./routes/applications'));
app.use('/api/admin', require('./routes/admin'));
app.use('/api/enrollments', require('./routes/enrollments'));

app.get('/', (req, res) => {
  res.json({ message: 'Bootcamp Registration API is running' });
});

app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).json({ message: 'Something went wrong!' });
});

const server = app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});

server.on('error', (error) => {
  if (error.code === 'EADDRINUSE') {
    console.error(`Port ${PORT} is already in use.`);
    console.error(`Stop the other server with: lsof -ti :${PORT} | xargs kill -9`);
    console.error(`Or set a different PORT in backend/.env`);
    process.exit(1);
  }

  throw error;
});
