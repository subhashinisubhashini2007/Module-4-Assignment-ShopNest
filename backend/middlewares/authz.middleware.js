const jwt = require('jsonwebtoken');
const userModel = require('../models/users.model');

const authMiddleware = (...allowedRoles) => {
    return async (req, res, next) => {
        try{
            const authHeaders = req.headers.authorization;
            if (!authHeaders || !authHeaders.startsWith('Bearer ')) {
                return res.status(401).json({ message: "Access Denied. Token Missing" });
            }
            const token = authHeaders.split(" ")[1];

            const decoded = jwt.verify(token, process.env.JWT_SECRET);

            const user = await userModel.findById(decoded.userid).select('-password');
            if (!user) {
                return res.status(404).json({
                    message: "User not found" });
            }

            req.user = user;

            if(allowedRoles.length > 0 && !allowedRoles.includes(user.role)) {
                return res.status(403).json({ 
                    message: "Forbidden.  You do not have permission to access this resource" });
            }

            next();
        } catch (err) {
            return res.status(401).json({
                message: "Invalid Token"
            });
        }

    }
};

module.exports = authMiddleware ;

