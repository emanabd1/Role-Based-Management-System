const jwt = require('jsonwebtoken');
const User = require('../models/User');

const protect = async (req, res, next) => {
    let token;

    // Check if the request has an authorization header starting with 'Bearer'
    if (
        req.headers.authorization &&
        req.headers.authorization.startsWith('Bearer')
    ) {
        try {
            // 1. Get token from header (Format is usually "Bearer <token>", so we split by space and take index 1)
            token = req.headers.authorization.split(' ')[1];

            // 2. Verify the token using our secret key
            const decoded = jwt.verify(token, process.env.JWT_SECRET);

            // 3. Find the user by ID stored in the token and attach it to req.user (excluding password)
            req.user = await User.findById(decoded.id).select('-password');

            // 4. Move on to the next function (the controller)
            next();
        } catch (error) {
            console.error("Token verification failed:", error);
            return res.status(401).json({ message: "Not authorized, token failed." });
        }
    }

    // If no token was found in the headers at all
    if (!token) {
        return res.status(401).json({ message: "Not authorized, no token provided." });
    }
};

module.exports = { protect };