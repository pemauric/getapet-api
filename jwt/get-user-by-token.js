const jwt = require("jsonwebtoken");

const User = require("../models/User");

const getUserByToken = async (token) => {
    
    if (!token) {
        res.status(401).json('Access denied');
        return
    }
    
    const decoded = jwt.verify(token, process.env.JWT_SECRET, { algorithms: ['HS256'] });

    const UserId = decoded.id

    const user = await User.findOne({_id: UserId});

    return user;
}

module.exports = getUserByToken;