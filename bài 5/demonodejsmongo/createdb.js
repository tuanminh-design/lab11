const run = require('./db');

async function createUser(user) {
  const users = await user.create([
    { name: 'le', age: 41 },
    { name: 'the', age: 22 }
  ]);
  console.log('Create user:', users);
}

run(createUser);
