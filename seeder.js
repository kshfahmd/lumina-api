const dotenv = require('dotenv');
const connectDB = require('./config/db');

const User = require('./models/User');
const Product = require('./models/Product');

const products = require('./data/products');

dotenv.config();

connectDB();

const importData = async () => {
    try {
        await Product.deleteMany();
        const adminUser = await User.findOne({ email: 'kashif@example.com' });
        
        if (!adminUser) {
            console.error("Admin User not found! Please register 'kashif@example.com' first.");
            process.exit(1);
        }

        const sampleProducts = products.map((product) => {
            return { ...product, user: adminUser._id };
        });

        await Product.insertMany(sampleProducts);

        console.log('Data Imported Successfully!');
        process.exit();
    } catch (error) {
        console.error(`Error: ${error.message}`);
        process.exit(1);
    }
};

const destroyData = async () => {
    try {
        await Product.deleteMany();
        
        console.log('✅ Data Destroyed!');
        process.exit();
    } catch (error) {
        console.error(`❌ Error: ${error.message}`);
        process.exit(1);
    }
};

if (process.argv[2] === '-d') {
    destroyData();
} else {
    importData();
}