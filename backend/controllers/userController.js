import User from '../models/User.js';

// @desc    Get user profile
// @route   GET /api/users/profile
// @access  Private
const getUserProfile = async (req, res) => {
  try {
    const user = await User.findById(req.user._id);
    
    if (user) {
      res.json({
        _id: user._id,
        name: user.name,
        email: user.email,
        field: user.field,
        skills: user.skills,
        connections: user.connections,
        ignored: user.ignored
      });
    } else {
      res.status(404).json({ message: 'User not found' });
    }
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server error' });
  }
};

// @desc    Connect with another user
// @route   POST /api/users/connect/:id
// @access  Private
const connectUser = async (req, res) => {
  try {
    const userToConnect = await User.findById(req.params.id);
    
    if (!userToConnect) {
      return res.status(404).json({ message: 'User not found' });
    }
    
    // Check if trying to connect with self
    if (req.user._id.toString() === req.params.id) {
      return res.status(400).json({ message: 'Cannot connect with yourself' });
    }
    
    // Check if already connected
    if (req.user.connections.includes(req.params.id)) {
      return res.status(400).json({ message: 'Already connected with this user' });
    }
    
    // Add connection for current user
    await User.findByIdAndUpdate(
      req.user._id,
      { $push: { connections: req.params.id }, $pull: { ignored: req.params.id } },
      { new: true }
    );
    
    res.json({ message: 'Connection request successful' });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server error' });
  }
};

// @desc    Ignore another user
// @route   POST /api/users/ignore/:id
// @access  Private
const ignoreUser = async (req, res) => {
  try {
    const userToIgnore = await User.findById(req.params.id);
    
    if (!userToIgnore) {
      return res.status(404).json({ message: 'User not found' });
    }
    
    // Check if trying to ignore self
    if (req.user._id.toString() === req.params.id) {
      return res.status(400).json({ message: 'Cannot ignore yourself' });
    }
    
    // Check if already ignored
    if (req.user.ignored.includes(req.params.id)) {
      return res.status(400).json({ message: 'Already ignoring this user' });
    }
    
    // Add to ignored list and remove from connections if exists
    await User.findByIdAndUpdate(
      req.user._id,
      { $push: { ignored: req.params.id }, $pull: { connections: req.params.id } },
      { new: true }
    );
    
    res.json({ message: 'User ignored successfully' });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server error' });
  }
};

// @desc    Get all users (for demo purposes)
// @route   GET /api/users/all
// @access  Private
const getAllUsers = async (req, res) => {
  try {
    const users = await User.find({}).select('-password');
    res.json(users);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server error' });
  }
};

// @desc    Get user's connections (people they're connected to)
// @route   GET /api/users/connections
// @access  Private
const getConnections = async (req, res) => {
  try {
    console.log('Getting connections for user:', req.user._id);
    
    const user = await User.findById(req.user._id)
      .populate('connections', 'name email field skills');
    
    if (!user) {
      console.log('User not found');
      return res.status(404).json({ message: 'User not found' });
    }
    
    console.log('User found. Connections array:', user.connections);
    console.log('Number of connections:', user.connections.length);
    
    res.json(user.connections);
  } catch (error) {
    console.error('Error in getConnections:', error);
    res.status(500).json({ message: 'Server error' });
  }
};

// @desc    Disconnect from a user (remove connection)
// @route   DELETE /api/users/disconnect/:id
// @access  Private
const disconnectUser = async (req, res) => {
  try {
    console.log('Disconnect request - User ID:', req.user._id, 'Target:', req.params.id);
    
    const userToDisconnect = await User.findById(req.params.id);
    
    if (!userToDisconnect) {
      console.log('Target user not found');
      return res.status(404).json({ message: 'User not found' });
    }
    
    // Check if actually connected
    const isConnected = req.user.connections.some(conn => conn.toString() === req.params.id);
    console.log('Is connected:', isConnected);
    console.log('Current connections:', req.user.connections);
    
    if (!isConnected) {
      return res.status(400).json({ message: 'Not connected with this user' });
    }
    
    // Remove from connections
    const updatedUser = await User.findByIdAndUpdate(
      req.user._id,
      { $pull: { connections: req.params.id } },
      { new: true }
    );
    
    console.log('Disconnected successfully. Remaining connections:', updatedUser.connections.length);
    res.json({ message: 'Disconnected successfully' });
  } catch (error) {
    console.error('Error in disconnectUser:', error);
    res.status(500).json({ message: 'Server error' });
  }
};

export { getUserProfile, connectUser, ignoreUser, getAllUsers, getConnections, disconnectUser };