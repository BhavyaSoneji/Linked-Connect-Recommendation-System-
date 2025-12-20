import mongoose from 'mongoose';
import bcrypt from 'bcryptjs';

const userSchema = new mongoose.Schema({
  name: { type: String, required: [true, 'Name is required'] },
  email: { type: String, required: [true, 'Email is required'], unique: true, match: [/^\w+([\.-]?\w+)*@\w+([\.-]?\w+)*(\.\w{2,3})+$/, 'Please add a valid email'] },
  password: { type: String, required: [true, 'Password is required'], minlength: 6, select: false },
  field: { type: String, required: [true, 'Academic field is required'] },
  skills: { type: [String], default: [] },
  connections: [{ type: mongoose.Schema.Types.ObjectId, ref: 'User' }],
  ignored: [{ type: mongoose.Schema.Types.ObjectId, ref: 'User' }],

  // New profile fields
  contact: { type: String },
  bio: { type: String },
  userType: { type: String, enum: ['Student', 'Employee', 'CEO', 'Other'], default: 'Student' },
  city: { type: String },
  state: { type: String },
  country: { type: String },
  followers: [{ type: mongoose.Schema.Types.ObjectId, ref: 'User', default: [] }],
  following: [{ type: mongoose.Schema.Types.ObjectId, ref: 'User', default: [] }],
  education: { type: String },
  profileImage: { type: String }
}, { timestamps: true });

// Encrypt password using bcrypt
userSchema.pre('save', async function(next) {
  if (!this.isModified('password')) {
    return next();
  }
  const salt = await bcrypt.genSalt(10);
  this.password = await bcrypt.hash(this.password, salt);
  next();
});

// Match user entered password to hashed password in database
userSchema.methods.matchPassword = async function(enteredPassword) {
  return await bcrypt.compare(enteredPassword, this.password);
};

const User = mongoose.model('User', userSchema);

export default User;