const express = require('express');
const mongoose = require('mongoose');
const User = require('../models/user');
const router = express.Router();

// Đọc danh sách và truyền biến ds sang views/index.ejs.
router.get('/', async (req, res) => {
  const ds = await User.find();
  res.render('index', { ds });
});

// Các trang sửa và xóa đều cần tìm người dùng theo id.
router.param('id', async (req, res, next, id) => {
  if (!mongoose.isObjectIdOrHexString(id)) {
    return res.status(400).send('ID không hợp lệ.');
  }
  req.user = await User.findById(id);
  if (!req.user) {
    return res.status(404).send('Không tìm thấy người dùng.');
  }
  next();
});

router.get('/form-add', (req, res) => {
  res.render('form', { user: {}, error: null });
});

router.get('/form-update/:id', (req, res) => {
  res.render('form', { user: req.user, error: null });
});

// Dùng chung biểu mẫu cho thao tác thêm và cập nhật.
async function saveUser(req, res) {
  const name = typeof req.body?.name === 'string' ? req.body.name.trim() : '';
  const age = typeof req.body?.age === 'string' ? req.body.age.trim() : '';
  let error;
  if (!name || name.length > 100) {
    error = 'Vui lòng nhập tên từ 1 đến 100 ký tự.';
  } else if (!/^\d+$/.test(age) || Number(age) > 150) {
    error = 'Tuổi phải là số nguyên từ 0 đến 150.';
  }
  if (error) {
    return res.status(400).render('form', {
      user: { _id: req.params.id, name, age }, error
    });
  }

  const user = req.user || new User();
  user.name = name;
  user.age = Number(age);
  await user.save();
  res.redirect(303, '/');
}

router.post('/form-add', saveUser);
router.post('/form-update/:id', saveUser);

// Mở liên kết Delete chỉ hiển thị trang xác nhận.
router.get('/form-delete/:id', (req, res) => {
  res.render('delete', { user: req.user });
});

router.post('/form-delete/:id', async (req, res) => {
  await req.user.deleteOne();
  res.redirect(303, '/');
});

module.exports = router;
