const { MongoMemoryServer } = require('mongodb-memory-server');
require('dotenv').config();

async function start() {
  if (process.env.MONGODB_URI) {
    require('../server');
    return;
  }

  const mongod = await MongoMemoryServer.create();
  process.env.MONGODB_URI = mongod.getUri();
  console.log('Using in-memory MongoDB for local development');

  const shutdown = async () => {
    await mongod.stop();
    process.exit(0);
  };

  process.on('SIGINT', shutdown);
  process.on('SIGTERM', shutdown);

  require('../server');
}

start().catch((error) => {
  console.error('Failed to start development server:', error);
  process.exit(1);
});
