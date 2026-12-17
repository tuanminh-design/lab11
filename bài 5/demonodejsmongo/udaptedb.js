const run = require('./db');

async function updateUser(user) {
  const result = await user.updateOne(
    { age: { $gte: 40 } },
    { $set: { name: 'quannew' } }
  );
  if (!result.matchedCount) {
    console.log('Không tìm thấy người dùng từ 40 tuổi trở lên.');
    return;
  }
  const userFind = await user.findOne({ name: 'quannew', age: { $gte: 40 } });
  console.log('Update user:', userFind);
}

run(updateUser);
