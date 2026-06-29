/**
 * Authentication Controller Layer
 */
const authService = require('../services/authService');

async function login(req, res) {
  try {
    const { username, password } = req.body;
    
    if (!username || !password) {
      return res.status(400).json({ success: false, message: 'Please provide both username and password.' });
    }

    const data = await authService.login(username, password);
    
    // Save token in session if using Express Sessions
    if (req.session) {
      req.session.token = data.token;
      req.session.user = data.user;
    }

    res.status(200).json({
      success: true,
      message: 'Logged in successfully.',
      data: {
        token: data.token,
        user: data.user
      }
    });
  } catch (err) {
    res.status(401).json({ success: false, message: err.message });
  }
}

async function logout(req, res) {
  try {
    if (req.session) {
      req.session.destroy();
    }
    res.status(200).json({ success: true, message: 'Logged out successfully.' });
  } catch (err) {
    res.status(500).json({ success: false, message: 'Failed to process logout.' });
  }
}

module.exports = {
  login,
  logout
};
