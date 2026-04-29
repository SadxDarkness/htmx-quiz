require('dotenv').config();
const jwt = require('jsonwebtoken');

const createJWT = (userId) => {
    const token = jwt.sign(
        { userId },
        process.env.JWT_SECRET,
        { expiresIn: '1h' }
    );

    return token;
};

module.exports = createJWT;