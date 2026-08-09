const mongoose = require('mongoose');

const connectDB = async () => {
    try {
        // We will pass our MongoDB connection string from the .env file here
        const conn = await mongoose.connect(process.env.MONGO_URI);
        console.log(`MongoDB Connected`);
    } catch (error) {
        console.error(`Error: ${error.message}`);
        process.exit(1); // Exit process with failure
    }
};

module.exports = connectDB;