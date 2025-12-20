
/** Generate recommendations for a user
 * @param {Object} currentUser - The user to generate recommendations for
 * @param {Array} allUsers - All users in the system
 * @returns {Array} - Sorted recommendations
 */
const generateRecommendations = (currentUser, allUsers) => {
  // Get current user's connections and ignored users as strings for comparison
  const userConnections = currentUser.connections.map(id => id.toString());
  const userIgnored = currentUser.ignored.map(id => id.toString());
  
  console.log('Algorithm - Current user:', currentUser._id);
  console.log('Algorithm - User has', userConnections.length, 'connections');
  console.log('Algorithm - User has', userIgnored.length, 'ignored users');
  
  // Create a map of potential recommendations with scores
  const recommendations = [];
  let skippedSelf = 0;
  let skippedConnected = 0;
  let skippedIgnored = 0;
  let skippedNoScore = 0;
  
  // Process each user
  allUsers.forEach(user => {
    const userId = user._id.toString();
    
    // Skip if it's the current user
    if (userId === currentUser._id.toString()) {
      skippedSelf++;
      return;
    }
    
    // Skip if already connected
    if (userConnections.includes(userId)) {
      skippedConnected++;
      console.log('Skipping connected user:', user.name, userId);
      return;
    }
    
    // Skip if ignored
    if (userIgnored.includes(userId)) {
      skippedIgnored++;
      return;
    }
    
    // Calculate mutual connections
    const userConnectionsSet = new Set(userConnections);
    const mutualConnections = user.connections
      .map(id => id.toString())
      .filter(id => userConnectionsSet.has(id))
      .length;
    
    // Calculate score based on mutual connections and same field
    const sameField = user.field === currentUser.field;
    const score = (2 * mutualConnections) + (sameField ? 1 : 0);
    
    // Add to recommendations if score > 0
    if (score > 0) {
      recommendations.push({
        user,
        score,
        mutualConnections,
        sameField
      });
    } else {
      skippedNoScore++;
    }
  });
  
  console.log('Algorithm - Skipped:', {
    self: skippedSelf,
    connected: skippedConnected,
    ignored: skippedIgnored,
    noScore: skippedNoScore
  });
  console.log('Algorithm - Found', recommendations.length, 'candidates');
  
  // Sort by score (descending)
  recommendations.sort((a, b) => b.score - a.score);
  
  // Return top 5 recommendations
  return recommendations.slice(0, 5);
};

export { generateRecommendations };