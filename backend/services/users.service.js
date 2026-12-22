const usermodel = require('../models/users.model');

const bcrypt = require("bcryptjs");

const registerUser = async (username,email,password,role) => {
        const existingUser = await usermodel.findOne({ email });
        if (existingUser) {
            throw new Error('Email already exists');
        }

        const hashedPassword = await bcrypt.hash(password, 10);
        const user = await usermodel.create({ 
            username, 
            email, 
            password: hashedPassword, 
            role
        });
        return user;
};

const loginUser = async (email, password) => {
    const user = await usermodel.findOne({ email }).select('+password');
    if (!user) {
        throw new Error('Invalid email or password');
    }

    const passwordMatch = await bcrypt.compare(password, user.password);

    if (!passwordMatch) {
        throw new Error('Invalid email or password');
    }

    return user;
};

module.exports = {
    registerUser,
    loginUser
};

