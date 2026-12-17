const run = require('./db');

async function findUser(user) {
  const userFind = await user.find();
  console.log('Find user:', userFind);
}

run(findUser);
