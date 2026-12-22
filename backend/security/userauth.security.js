const authService = require('../services/users.service');
const jwt = require('jsonwebtoken');

const registerApi = async (req, res, next) => {
    try{
        const { username, email, password, role } = req.body;

        if(!username || !email || !password || !role) {
            return res.status(400).json({ message: 'All fields are required' });
        }

        const user = await authService.registerUser(username, email, password, role);
        res.status(201).json({ message: 'User Account created successfully'});
    } catch (err){
        next(err);
    }
};

const loginApi = async (req, res, next) => {
    try {
        const { email, password } = req.body;
        if(!email || !password) {
            return res.status(400).json({ message: 'Email and password are required' });
        }

        const user = await authService.loginUser(email, password);

        const token = jwt.sign({ 
            userid: user._id,
            username: user.username,
            email: user.email,
            role: user.role 
        },process.env.JWT_SECRET, { expiresIn: process.env.JWT_EXPIRES });
        res.status(200).json({ message: 'Login successful', token });
    } catch (err) {
        next(err);
    }
};

module.exports = {
    registerApi,
    loginApi
};
