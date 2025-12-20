import User from '../models/User.js';
import { generateRecommendations } from '../utils/recommendAlgo.js';

// @desc    Get recommendations for logged in user
// @route   GET /api/recommend
// @access  Private
const getRecommendations = async (req, res) => {
  try {
    console.log('Getting recommendations for user:', req.user._id);
    
    // Get current user with populated connections
    const currentUser = await User.findById(req.user._id)
      .populate('connections', '_id')
      .populate('ignored', '_id');
    
    if (!currentUser) {
      return res.status(404).json({ message: 'User not found' });
    }
    
    console.log('User connections:', currentUser.connections.map(c => c._id));
    console.log('User ignored:', currentUser.ignored.map(i => i._id));
    
    // Get all users
    const allUsers = await User.find({})
      .populate('connections', '_id')
      .select('-password');
    
    console.log('Total users in system:', allUsers.length);
    
    // Generate recommendations
    const recommendations = generateRecommendations(currentUser, allUsers);
    
    console.log('Generated recommendations:', recommendations.length);
    console.log('Recommended user IDs:', recommendations.map(r => r.user._id));
    
    // Format response
    const formattedRecommendations = recommendations.map(rec => ({
      _id: rec.user._id,
      name: rec.user.name,
      field: rec.user.field,
      skills: rec.user.skills,
      score: rec.score,
      mutualConnections: rec.mutualConnections,
      sameField: rec.sameField
    }));
    
    res.json(formattedRecommendations);
  } catch (error) {
    console.error('Error in getRecommendations:', error);
    res.status(500).json({ message: 'Server error' });
  }
};

export { getRecommendations };