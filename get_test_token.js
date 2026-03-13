const jwt = require('jsonwebtoken');
const dotenv = require('dotenv');
dotenv.config();

const payload = {
    user: {
        id: '6998597c2d0685535ce79546', // Existing admin ID from debug output
        role: 'admin'
    }
};

const token = jwt.sign(
    payload,
    process.env.JWT_SECRET || 'secret',
    { expiresIn: '1h' }
);

console.log(token);
