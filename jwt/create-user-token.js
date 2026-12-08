const jwt = require('jsonwebtoken');

const createUserToken = async (user, req, res ) => {
    const token = jwt.sign({
        name : user.name,
        id : user._id
    }, process.env.JWT_SECRET, { algorithm: 'HS256', expiresIn: '7d' });

    res.status(201).json({
        message: 'Token created successfully', 
        token: token, 
        userId: user._id
    });
};

module.exports = createUserToken