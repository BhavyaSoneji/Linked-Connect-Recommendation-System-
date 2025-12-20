import mongoose from 'mongoose';
import dotenv from 'dotenv';
import bcrypt from 'bcryptjs';
import User from '../models/User.js';
import connectDB from '../config/db.js';

// Load environment variables
dotenv.config();

// Connect to database
connectDB();

// Sample user data
const users = [
  {
    name: 'John Doe',
    email: 'john@example.com',
    password: 'password123',
    field: 'Computer Science',
    skills: ['JavaScript', 'React', 'Node.js']
  },
  {
    name: 'Jane Smith',
    email: 'jane@example.com',
    password: 'password123',
    field: 'Computer Science',
    skills: ['Python', 'Machine Learning', 'Data Science']
  },
  {
    name: 'Bob Johnson',
    email: 'bob@example.com',
    password: 'password123',
    field: 'Electrical Engineering',
    skills: ['Circuit Design', 'Microcontrollers', 'IoT']
  },
  {
    name: 'Alice Williams',
    email: 'alice@example.com',
    password: 'password123',
    field: 'Computer Science',
    skills: ['Java', 'Spring', 'Databases']
  },
  {
    name: 'Mike Brown',
    email: 'mike@example.com',
    password: 'password123',
    field: 'Mechanical Engineering',
    skills: ['CAD', '3D Printing', 'Robotics']
  },
  {
    name: 'Sarah Davis',
    email: 'sarah@example.com',
    password: 'password123',
    field: 'Data Science',
    skills: ['Python', 'R', 'Statistics', 'Machine Learning']
  },
  {
    name: 'Tom Wilson',
    email: 'tom@example.com',
    password: 'password123',
    field: 'Computer Science',
    skills: ['C++', 'Game Development', 'Graphics']
  }
];

// Seed data function
const seedData = async () => {
  try {
    // Clear existing data
    await User.deleteMany({});
    console.log('Data cleared...');

    // Create users with hashed passwords
    const createdUsers = [];
    for (const user of users) {
      const salt = await bcrypt.genSalt(10);
      user.password = await bcrypt.hash(user.password, salt);
      const createdUser = await User.create(user);
      createdUsers.push(createdUser);
    }

    // Add some connections
    // John connects with Jane and Bob
    await User.findByIdAndUpdate(
      createdUsers[0]._id,
      { $push: { connections: [createdUsers[1]._id, createdUsers[2]._id] } }
    );

    // Jane connects with John and Alice
    await User.findByIdAndUpdate(
      createdUsers[1]._id,
      { $push: { connections: [createdUsers[0]._id, createdUsers[3]._id] } }
    );

    // Bob connects with John and Mike
    await User.findByIdAndUpdate(
      createdUsers[2]._id,
      { $push: { connections: [createdUsers[0]._id, createdUsers[4]._id] } }
    );

    // Alice connects with Jane and Sarah
    await User.findByIdAndUpdate(
      createdUsers[3]._id,
      { $push: { connections: [createdUsers[1]._id, createdUsers[5]._id] } }
    );

    // Mike connects with Bob
    await User.findByIdAndUpdate(
      createdUsers[4]._id,
      { $push: { connections: [createdUsers[2]._id] } }
    );

    // Sarah connects with Alice
    await User.findByIdAndUpdate(
      createdUsers[5]._id,
      { $push: { connections: [createdUsers[3]._id] } }
    );

    console.log('Sample data seeded successfully!');
    process.exit();
  } catch (error) {
    console.error(`Error: ${error.message}`);
    process.exit(1);
  }
};

// Run the seed function
seedData();