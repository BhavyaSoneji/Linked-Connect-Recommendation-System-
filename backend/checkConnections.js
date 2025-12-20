import mongoose from 'mongoose';
import dotenv from 'dotenv';
import User from './models/User.js';
import connectDB from './config/db.js';

dotenv.config();
connectDB();

const checkConnections = async () => {
  try {
    console.log('🔍 Checking all users and their connections...\n');
    
    const users = await User.find({})
      .populate('connections', 'name email')
      .select('name email connections');
    
    console.log(`Total users: ${users.length}\n`);
    
    users.forEach((user, index) => {
      console.log(`${index + 1}. ${user.name} (${user.email})`);
      console.log(`   Connections: ${user.connections.length}`);
      if (user.connections.length > 0) {
        user.connections.forEach((conn, i) => {
          console.log(`      ${i + 1}. ${conn.name} (${conn.email})`);
        });
      }
      console.log('');
    });
    
    process.exit(0);
  } catch (error) {
    console.error('Error:', error);
    process.exit(1);
  }
};

setTimeout(checkConnections, 2000);
