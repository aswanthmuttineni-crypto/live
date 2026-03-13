const mongoose = require('mongoose');
const { connectDB } = require('./config/db');
const { db } = require('./config/db');
const User = db.Users;

const checkUser = async () => {
    try {
        await connectDB();
        const user = await User.findOne({ phone: '8555831614' });
        console.log('User found:', user);
        process.exit();
    } catch (err) {
        console.error(err);
        process.exit(1);
    }
};

checkUser();
