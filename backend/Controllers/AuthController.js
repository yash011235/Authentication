const UserModel = require("../Models/User");
const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");

// SIGNUP
const signup = async (req, res) => {
    try {
        const { name, email, password } = req.body;
        if (!name || !email || !password) {
            return res.status(400).json({ message: "Name, email, and password are required" });
        }

        const existingUser = await UserModel.findOne({ email });
        if (existingUser) {
            return res.status(409).json({ message: "User already exists, please login" });
        }

        const hashedPassword = await bcrypt.hash(password, 10);
        const user = new UserModel({ name, email, password: hashedPassword });
        await user.save();

        res.status(201).json({ message: "Signup successful", user: { name, email } });
    } catch (err) {
        res.status(500).json({ message: "Internal server error", error: err.message });
    }
};

// LOGIN
const login = async (req, res) => {
    try {
        const { email, password } = req.body;
        if (!email || !password) {
            return res.status(400).json({ message: "Email and password are required" });
        }

        const existingUser = await UserModel.findOne({ email });
        if (!existingUser || !(await bcrypt.compare(password, existingUser.password))) {
            return res.status(401).json({ message: "Invalid email or password" });
        }

        const token = jwt.sign(
            { _id: existingUser._id, email: existingUser.email },
            process.env.JWT_SECRET,
            { expiresIn: "24h" }
        );

        res.status(200).json({
            message: "Login successful",
            token,
            user: { name: existingUser.name, email: existingUser.email },
        });
    } catch (err) {
        res.status(500).json({ message: "Internal server error", error: err.message });
    }
};

// UPDATE USER
const updateUser = async (req, res) => {
    try {
        const userId = req.user._id;
        const updates = {};

        if (req.body.name) updates.name = req.body.name;
        if (req.body.email) updates.email = req.body.email;
        if (req.body.password) updates.password = await bcrypt.hash(req.body.password, 10);

        if (Object.keys(updates).length === 0) {
            return res.status(400).json({ message: "No valid fields to update" });
        }

        const updatedUser = await UserModel.findByIdAndUpdate(userId, updates, { new: true });
        res.status(200).json({ message: "User updated", user: updatedUser });
    } catch (err) {
        res.status(500).json({ message: "Failed to update user", error: err.message });
    }
};

// DELETE USER
const deleteUser = async (req, res) => {
    try {
        const deletedUser = await UserModel.findByIdAndDelete(req.user._id);
        if (!deletedUser) return res.status(404).json({ message: "User not found" });
        res.status(200).json({ message: "User deleted successfully" });
    } catch (err) {
        res.status(500).json({ message: "Failed to delete user", error: err.message });
    }
};

module.exports = { signup, login, updateUser, deleteUser };
