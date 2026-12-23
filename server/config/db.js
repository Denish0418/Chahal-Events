const dns = require('dns');
const mongoose = require('mongoose');

const ensureSrvDnsResolution = (mongoUri) => {
  if (!mongoUri.startsWith('mongodb+srv://')) return;

  const currentServers = dns.getServers();
  const onlyLoopback =
    currentServers.length === 0 ||
    currentServers.every((s) => s === '127.0.0.1' || s === '::1');

  // Workaround for Node.js on Windows occasionally reporting loopback-only DNS for c-ares SRV lookups
  if (onlyLoopback) {
    dns.setServers(['8.8.8.8', '1.1.1.1']);
    console.log('[MongoDB] Configured fallback DNS servers (8.8.8.8, 1.1.1.1) for Atlas SRV lookup.');
  }
};

const connectDB = async () => {
  const mongoUri = process.env.MONGO_URI;

  if (!mongoUri) {
    console.error(
      '[MongoDB] MONGO_URI is missing. Please copy server/.env.example to server/.env and set your MongoDB Atlas connection string.'
    );
    process.exit(1);
  }

  try {
    ensureSrvDnsResolution(mongoUri);
    const conn = await mongoose.connect(mongoUri, {
      serverSelectionTimeoutMS: 15000,
    });
    console.log(`[MongoDB] Connected to Atlas: ${conn.connection.host}/${conn.connection.name}`);
    return conn;
  } catch (error) {
    console.error(`[MongoDB] Connection failed: ${error.message}`);
    process.exit(1);
  }
};

module.exports = connectDB;
