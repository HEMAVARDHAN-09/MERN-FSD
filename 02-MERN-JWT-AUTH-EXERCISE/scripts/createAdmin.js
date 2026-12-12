
require("dotenv").config();

const mongoose = require("mongoose");
const connectDB = require("../config/db");
const User = require("../model/userSchema");

const createAdmin = async () => {
    try {
        await connectDB();

        const existingAdmin = await User.findOne({
            role: "ADMIN"
        });

        if (existingAdmin) {
            console.log("Admin account already exists");
            return;
        }

        const { ADMIN_NAME, ADMIN_EMAIL, ADMIN_PASSWORD, ADMIN_AGE } = process.env;

        if (!ADMIN_NAME || !ADMIN_EMAIL || !ADMIN_PASSWORD || !ADMIN_AGE) {
            throw new Error("Admin details are missing in .env");
        }

        const admin = await User.create({
            name: ADMIN_NAME,
            email: ADMIN_EMAIL,
            password: ADMIN_PASSWORD,
            age: Number(ADMIN_AGE),
            role: "ADMIN"
        });

        console.log("Admin created successfully:", admin.email);

    } catch (error) {
        console.error("Admin creation failed:", error.message);
    } finally {
        await mongoose.disconnect();
    }
};

createAdmin();
