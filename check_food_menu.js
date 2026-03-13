const mongoose = require('mongoose');
const fs = require('fs');
const { connectDB, db } = require('./config/db');

const checkFoodMenu = async () => {
    try {
        await connectDB();
        const FoodMenu = db.FoodMenu;
        const allMenus = await FoodMenu.find().populate('adminId', 'name phone').lean();

        fs.writeFileSync('food_menu_data.json', JSON.stringify(allMenus, null, 2));
        console.log('Data written to food_menu_data.json');
        process.exit(0);
    } catch (err) {
        console.error('Error:', err);
        process.exit(1);
    }
};

checkFoodMenu();
