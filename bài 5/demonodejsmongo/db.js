const mongoose = require('mongoose');

const userSchema = new mongoose.Schema({
  name: String,
  age: Number
});
const user = mongoose.model('user', userSchema);

// Mỗi tệp CRUD dùng chung kết nối và tự đóng kết nối khi chạy xong.
async function run(operation) {
  try {
    const uri = process.env.MONGODB_URI || 'mongodb://127.0.0.1:27017/quandb';
    await mongoose.connect(uri, { serverSelectionTimeoutMS: 5000 });
    await operation(user);
  } catch (err) {
    console.error('Lỗi MongoDB:', err.message);
    process.exitCode = 1;
  } finally {
    await mongoose.disconnect();
  }
}

module.exports = run;
