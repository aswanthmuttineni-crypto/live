const bcrypt = require('bcryptjs');

const hash = '$2b$10$kvbrmMq.YQCMAulLrTDOtO2.nEjJisb0CszwE7fn1jggMHtU8wJXm';
const password = 'arun';

console.log('Testing password:', password);
console.log('Against hash:', hash);

bcrypt.compare(password, hash).then(res => {
    console.log(`Match Result: ${res}`);
}).catch(err => console.error(err));
