const run = require('./db');

async function deleteUser(user) {
  const result = await user.deleteOne({ name: 'le' });
  console.log('Số người dùng đã xóa:', result.deletedCount);
  const userFind = await user.findOne({ name: 'le' });
  console.log('Delete user:', userFind);
}

run(deleteUser);
