const User = require("../models/User");
const jwt = require('jsonwebtoken');
const bcrypt = require("bcryptjs");

//const pool = require('../config/db').pool;

exports.getUsers = async (req, res, next) => {
    try {
        const users = await User.findAll();
        if (!users) {
            res.status(404).json({ errors: [{ msg: 'User doesn\'t exist'}] })
        }
        res.status(200).json(users);
    } catch (err) {
        console.error(err);
        res.status(500).json({ error: 'Server Error!' });
    }
};

exports.signUp = async (req, res) => {
    const name = await req.body.name;
    const email = await req.body.email;
    const phone = await req.body.phone;
    const password = await req.body.password;
    const salt = await bcrypt.genSaltSync(10);
    //const { name, email, phonenum, password } = req.body;

    try {
        let user = await User.findOne({ email });
        
        if (user.email == email) {
            res.status(400).json({ errors: [{ msg: 'User already exists'}] });
        }

        const hashedPassword = bcrypt.hashSync(password, salt);

        user = new User({
            name, 
            email,
            password: hashedPassword, 
            phone,
        });

        await user.save();
        
        // Return jsonwebtoken
        const payload = {
            user: {
                id: user.id
            }
        };

        jwt.sign(
            payload,
            '1234', // backend token
            { expiresIn: '5h' },
            (err, token) => {
                if (err) throw err;
                res.status(201).json({ token,  user: { id: user.id, name: user.name, email: user.email, phone: user.phone } });
            }
        );

    } catch (err) {
        console.error(err.message);
        res.status(500).send('Server error');
    }
};

exports.updateName = async (req, res) => {
  const { value, userId } = req.body;
    if (!value || !userId) {
        return res.status(400).json({ message: 'Name and user ID are required' });
    }
    if (typeof value !== 'string' || value.trim() === '') { 
        return res.status(400).json({ message: 'Invalid name value' });
    }
    // Update the user's name in the database using sequelize
    if (!userId) {
            return res.status(400).json({ message: 'User ID is required' });
        }
    const user = await User.findOne({ where: {id: userId} });
    if (!user) {
        return res.status(404).json({ message: 'User not found' });
    }
    // Assuming you have a User model with a method to update the name
    if (user.name === value) {
        return res.status(400).json({ message: 'Name is already set to this value' });
    }
    // Update the user's name
    try {
        await user.update({ name: value });
    } catch (error) {
        return res.status(500).json({ message: 'Error updating name' });
    }
    // Return success response
    res.json({ success: true, message: 'Name updated successfully' });
};
  

exports.updateEmail = async (req, res) => {
  const { value, userId } = req.body;
    if (!value || !userId) {
        return res.status(400).json({ message: 'Email and user ID are required' });
    }       
    if (typeof value !== 'string' || !value.includes('@')) { 
        return res.status(400).json({ message: 'Invalid email format' });
    }
    // Update the user's email in the database using sequelize
    const user = await User.findOne({ where: {id: userId} });
    if (!user) {
        return res.status(404).json({ message: 'User not found' });
    }
    // Assuming you have a User model with a method to update the email
    if (user.email === value) {
        return res.status(400).json({ message: 'Email is already set to this value' });
    }
    // Update the user's email
    try {
        await user.update({ email: value });
    } catch (error) {
        return res.status(500).json({ message: 'Error updating email' });
    }
    // Return success response
    res.json({ success: true, message: 'Email updated successfully' });
};

exports.updatePhone = async (req, res) => {
  const { value, userId } = req.body;
    if (!value || !userId) {
            return res.status(400).json({ message: 'Phone number and user ID are required' });
        }
        if (typeof value !== 'string' || value.trim() === '') { 
            return res.status(400).json({ message: 'Invalid phone number format' });
        }
        // Update the user's phone in the database using sequelize
        const user = await User.findOne({ where: {id: userId} });
        if (!user) {
            return res.status(404).json({ message: 'User not found' });
        }
        // Assuming you have a User model with a method to update the phone
        if (user.phone === value) {
            return res.status(400).json({ message: 'Phone number is already set to this value' });
        }
        // Update the user's phone
        try {
            await user.update({ phone: value });
        } catch (error) {
            return res.status(500).json({ message: 'Error updating phone number' });
        }
        // Return success response
        res.json({ success: true, message: 'Phone number updated successfully' });
};

exports.updatePassword = async (req, res) => {
  const { value, userId } = req.body;
  
    if (!value || !userId) {
        return res.status(400).json({ message: 'Password and user ID are required' });
    }
    if (typeof value !== 'string' || value.length < 6) { 
        return res.status(400).json({ message: 'Password must be at least 6 characters long' });
    }
    // Hash the new password
    const salt = await bcrypt.genSaltSync(10);
    const hashedPassword = bcrypt.hashSync(value, salt);
    // Check if the hashed password is valid
    if (!hashedPassword) {
        return res.status(400).json({ message: 'Password hashing failed' });
    }
    // Update the user's password in the database using sequelize
    const user = await User.findOne({ where: {id: userId} });
    if (!user) {
        return res.status(404).json({ message: 'User not found' });
    }
    // Assuming you have a User model with a method to update the password
    if (user.password === hashedPassword) {
        return res.status(400).json({ message: 'Password is already set to this value' });
    }
    // Update the user's password
    try {
        await user.update({ password: hashedPassword });
    } catch (error) {
        return res.status(500).json({ message: 'Error updating password' });
    }
    // Return success response
    res.json({ success: true, message: 'Password updated successfully' });
};

/*
exports.signIn = async (req, res, next) => {
    //const { email, password } = req.body;
    const email = req.body.email;
    const password = req.body.password;

    try {

        const existingUser = await User.findOne({ email });

        if (!existingUser) {
            res.status(404).json({ errors: [{ msg: 'User doesn\'t exist'}] })
        }
        const isPasswordCorrect = bcrypt.compareSync(password, existingUser.password);

        if (!isPasswordCorrect) {
            res.status(400).json({ errors: [{ msg: "Invalid Credentials" }] });
        }

        res.status(200).json({ user: existingUser });
    } catch (err) {
        console.log(err);
    }

}
*/