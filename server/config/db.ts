import mongoose from "mongoose";
import dotenv from "dotenv";
import bcrypt from "bcryptjs";
import User from "../models/user";

dotenv.config();

export const connect = async (): Promise<void> => {
  try {
    const mongoUri = process.env.MONGO_URI;
    if (!mongoUri) {
      throw new Error("MONGO_URI is not defined in .env");
    }
    await mongoose.connect(mongoUri);
    console.log("Connected to MongoDB");

    // After connection, ensure Admin user is created
    await createAdminUser();
  } catch (err) {
    console.error("MongoDB connection error:", err);
  }
};

// Function to create Admin
const createAdminUser = async (): Promise<void> => {
  try {
    const adminEmail = process.env.ADMIN_EMAIL;
    const adminPassword = process.env.ADMIN_PASSWORD;

    if (!adminEmail || !adminPassword) {
      console.log("Admin email/password not set in .env, skipping admin creation");
      return;
    }

    // Check if Admin already exists
    const existingAdmin = await User.findOne({ email: adminEmail });
    if (existingAdmin) {
      console.log("Admin user already exists");
      return;
    }

    // Hash password
    const hashedPassword = await bcrypt.hash(adminPassword, 10);

    // Create Admin user
    const newAdmin = new User({
      name: "Admin",
      email: adminEmail,
      password: hashedPassword,
      role: "admin",
      phone: "0000000000",
      address: "Admin",
    });

    await newAdmin.save();
    console.log("Admin user created successfully");
  } catch (error) {
    console.error("Error creating admin user:", error);
  }
};
