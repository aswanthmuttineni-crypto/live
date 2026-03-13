const mongoose = require('mongoose');
const fs = require('fs');
const { connectDB, db } = require('./config/db');

const debugDB = async () => {
    try {
        await connectDB();
        let output = 'Connected to DB\n';

        const users = await db.Users.find({});
        output += '--- Users ---\n';
        users.forEach(u => {
            output += `ID: ${u._id}, Name: "${u.name}", Phone: "${u.phone}", Role: "${u.role}", Length: ${u.phone ? u.phone.length : 0}\n`;
        });

        const rooms = await db.Rooms.find({});
        output += '\n--- Rooms & Beds ---\n';
        rooms.forEach(room => {
            output += `Room: ${room.roomId || room._id}, CreatedBy: ${room.createdBy}\n`;
            room.beds.forEach(bed => {
                if (bed.phone) {
                    output += `  Bed: ${bed.number}, Resident: "${bed.residentName}", Phone: ${JSON.stringify(bed.phone)}, Length: ${bed.phone.length}\n`;
                }
            });
        });

        fs.writeFileSync('debug_output_utf8.txt', output);
        console.log('Debug output written to debug_output_utf8.txt');
        process.exit();
    } catch (err) {
        console.error(err);
        process.exit(1);
    }
};

debugDB();
