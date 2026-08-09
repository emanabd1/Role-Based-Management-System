const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');

const userSchema = new mongoose.Schema({
    fullName: { 
        type: String, 
        required: true 
    },
    email: { 
        type: String, 
        required: true, 
        unique: true // Prevents duplicate emails
    },
    password: { 
        type: String, 
        required: true,
        minlength: 8 // As required by documentation
    },
    role: {
        type: String,
        enum: ['Admin', 'Supervisor', 'User'], // Only these three roles are allowed
        default: 'User' // New users are regular Users by default
    },
    division: { 
        type: String, 
        required: true 
    },
    year: { 
        type: String, 
        required: true 
    }
}, { timestamps: true }); // Automatically adds createdAt and updatedAt dates

// This function hashes the password automatically before saving a user to the database
userSchema.pre('save', async function(next) {
    // If password is not modified, skip hashing
    if (!this.isModified('password')) {
        return next();
    }
    
    // Hash the password with a salt
    const salt = await bcrypt.genSalt(10);
    this.password = await bcrypt.hash(this.password, salt);
    next();
});

module.exports = mongoose.model('User', userSchema);