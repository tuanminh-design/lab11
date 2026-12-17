const express = require('express');
const mongoose = require('mongoose');
const path = require('node:path');
const router = require('./routes/index');

const app = express();
app.set('views', path.join(__dirname, 'views'));
app.set('view engine', 'ejs');
app.use(express.static(path.join(__dirname, 'public')));
app.use(express.urlencoded({ extended: false }));
app.use('/', router);

app.use((err, req, res, next) => {
  console.error(err);
  res.status(500).send('Có lỗi khi xử lý yêu cầu. Vui lòng thử lại.');
});

async function start(uri, initialUsers) {
  await mongoose.connect(uri, { serverSelectionTimeoutMS: 5000 });
  if (initialUsers) {
    const User = require('./models/user');
    await User.insertMany(initialUsers);
  }
  const port = process.env.PORT || 3000;
  return app.listen(port, '127.0.0.1', (err) => {
    if (err) {
      console.error('Không thể mở cổng HTTP:', err.message);
      process.exit(1);
    }
    console.log(`Mở http://127.0.0.1:${port}`);
  });
}

if (require.main === module) {
  start(process.env.MONGODB_URI || 'mongodb://127.0.0.1:27017/dbmogonodjs')
    .catch((err) => {
      console.error('Không thể kết nối MongoDB:', err.message);
      console.error('Hãy bật MongoDB hoặc chạy npm run demo.');
      process.exit(1);
    });
}

module.exports = start;
