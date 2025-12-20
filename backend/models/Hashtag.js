import mongoose from 'mongoose';

const hashtagSchema = new mongoose.Schema({
  name: {
    type: String,
    required: [true, 'Hashtag name is required'],
    unique: true,
    trim: true,
    lowercase: true
  }
}, {
  timestamps: true
});

const Hashtag = mongoose.model('Hashtag', hashtagSchema);

export default Hashtag;