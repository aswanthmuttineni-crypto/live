const mongoose = require('mongoose');
const { connectDB, db } = require('./config/db');

const verifyQueries = async () => {
    try {
        await connectDB();
        const phone = '0000000000';
        console.log(`Verifying queries for phone: "${phone}"`);

        // Query 1: Find User
        const resident = await db.Users.findOne({ phone, role: 'resident' }).select('-password');
        console.log('User.findOne result:', resident ? { id: resident._id, phone: resident.phone, role: resident.role } : 'NULL');

        // Query 2: Find Room
        const room = await db.Rooms.findOne({ "beds.phone": phone });
        console.log('Room.findOne result:', room ? { id: room._id, roomId: room.roomId } : 'NULL');

        if (room) {
            const bed = room.beds.find(b => b.phone === phone);
            console.log('Bed search in room result:', bed ? { number: bed.number, phone: bed.phone } : 'NOT FOUND IN BEDS ARRAY');
        }

        process.exit();
    } catch (err) {
        console.error(err);
        process.exit(1);
    }
};

verifyQueries();
