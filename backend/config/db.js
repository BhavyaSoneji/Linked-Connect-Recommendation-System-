import mongoose from 'mongoose';
import process from 'process';

const connectDB = async () => {
  try {
    console.log('🔄 Connecting to MongoDB Atlas...');
    
    // Configure mongoose to avoid deprecation warnings and handle timeouts
    mongoose.set('strictQuery', false);
    
    const conn = await mongoose.connect(process.env.MONGO_URI, {
      serverSelectionTimeoutMS: 10000, // 10 second timeout for initial connection
      socketTimeoutMS: 45000,           // 45 seconds for socket operations
      family: 4,                        // Use IPv4, skip trying IPv6
    });
    
    console.log(`✅ MongoDB Connected Successfully!`);
    console.log(`   Host: ${conn.connection.host}`);
    console.log(`   Database: ${conn.connection.name}`);
    
  } catch (error) {
    console.error('\n❌ MongoDB Connection FAILED!\n');
    console.error(`Error: ${error.message}\n`);
    
    // Provide helpful troubleshooting steps
    console.error('🔧 Troubleshooting Steps:');
    console.error('   1. Check MongoDB Atlas → Network Access');
    console.error('      → Add your IP or use 0.0.0.0/0 (allow all)');
    console.error('   2. Check if cluster is ACTIVE (not paused)');
    console.error('   3. Verify credentials in .env file');
    console.error('   4. Wait 2-3 minutes after changing Network Access\n');
    
    process.exit(1);
  }
};

export default connectDB;