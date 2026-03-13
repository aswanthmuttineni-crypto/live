const mongoose = require('mongoose');
const { connectDB, db } = require('./config/db');

const verifyResidentAccess = async () => {
    try {
        await connectDB();
        const User = db.Users;
        const FoodMenu = db.FoodMenu;

        // Find a resident user
        const resident = await User.findOne({ role: 'resident' });
        if (!resident) {
            console.log('No resident found for testing.');
            process.exit(0);
        }

        console.log(`Resident found: ${resident.name} (${resident.phone})`);
        console.log(`AdminId linked: ${resident.adminId}`);

        if (!resident.adminId) {
            console.log('Resident has no adminId. Checking if they appear in any room...');
            // In case the resident was created without adminId (legacy)
            process.exit(0);
        }

        // Simulate the backend logic in food.js
        const menu = await FoodMenu.find({ adminId: resident.adminId });
        console.log(`Found ${menu.length} menu items for this resident's admin.`);

        if (menu.length > 0) {
            console.log('Sample day:', menu[0].day);
        }

        process.exit(0);
    } catch (err) {
        console.error('Error:', err);
        process.exit(1);
    }
};

verifyResidentAccess();
