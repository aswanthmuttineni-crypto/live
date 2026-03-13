const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');
const { connectDB, db } = require('./config/db');

const testBcrypt = async () => {
    try {
        console.log('Connecting to DB...');
        await connectDB();
        console.log('DB Connected');

        const User = db.Users;
        const testPhone = '0000000000';
        const testPassword = 'password123';

        // Clean up previous test
        await User.deleteOne({ phone: testPhone });

        // Hash password
        const salt = await bcrypt.genSalt(10);
        const hashedPassword = await bcrypt.hash(testPassword, salt);
        console.log('Generated Hash:', hashedPassword);

        // Create user
        const newUser = new User({
            name: 'Bcrypt Test User',
            phone: testPhone,
            role: 'admin',
            password: hashedPassword
        });
        await newUser.save();
        console.log('Test User Saved');

        // Fetch user
        const fetchedUser = await User.findOne({ phone: testPhone });
        console.log('Fetched User:', fetchedUser);

        // Verify password
        const isMatch = await bcrypt.compare(testPassword, fetchedUser.password);
        console.log('Password Match (Should be true):', isMatch);

        const isWrongMatch = await bcrypt.compare('wrongpassword', fetchedUser.password);
        console.log('Wrong Password Match (Should be false):', isWrongMatch);

        // Clean up
        await User.deleteOne({ phone: testPhone });
        console.log('Test User Deleted');

        process.exit(0);
    } catch (err) {
        console.error('Error:', err);
        process.exit(1);
    }
};

testBcrypt();
