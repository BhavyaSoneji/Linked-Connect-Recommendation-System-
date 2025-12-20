import mongoose from 'mongoose';

const postSchema = new mongoose.Schema({
  userId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  heading: {
    type: String,
    required: [true, 'Heading is required']
  },
  description: {
    type: String,
    default: ''
  },
  mediaUrls: {
    type: [String],
    default: [] // images or videos URLs
  },
  hashtags: [{
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Hashtag',
    default: []
  }]
}, {
  timestamps: true
});

const Post = mongoose.model('Post', postSchema);

export default Post;