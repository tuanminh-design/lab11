// Chạy thử khi máy chưa cài dịch vụ MongoDB.
const fs = require('node:fs');
const path = require('node:path');
const mongoose = require('mongoose');
const { MongoMemoryServer } = require('mongodb-memory-server-core');
const start = require('./app');

async function demo() {
  const dbPath = path.join(__dirname, '.mongo-demo');
  fs.mkdirSync(dbPath, { recursive: true });
  const firstRun = fs.readdirSync(dbPath).length === 0;
  const mongo = await MongoMemoryServer.create({ instance: { dbPath } });
  const sampleUsers = [
    { name: 'quannew', age: 41 },
    { name: 'the', age: 22 },
    { name: 'Minh Anh', age: 20 }
  ];
  const server = await start(mongo.getUri('dbmogonodjs'), firstRun ? sampleUsers : null);

  async function stop() {
    server.close();
    await mongoose.disconnect();
    await mongo.stop({ doCleanup: false });
  }
  process.once('SIGINT', stop);
  process.once('SIGTERM', stop);
}

demo().catch((err) => {
  console.error('Không thể chạy bản demo:', err.message);
  process.exit(1);
});
