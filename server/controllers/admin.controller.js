const User = require('../models/User');

async function getAllUsers(req, res) {
  const users = await User.find().select('-password');
  return res.status(200).json(users);
}

async function toggleUserStatus(req, res) {
  const user = await User.findById(req.params.id);
  if (!user) {
    return res.status(404).json({ message: 'User not found' });
  }
  if (user._id.toString() === req.user.id) {
    return res.status(400).json({ message: 'Cannot modify your own account' });
  }
  user.isActive = !user.isActive;
  await user.save();
  const safe = await User.findById(user._id).select('-password');
  return res.status(200).json(safe);
}

async function changeUserRole(req, res) {
  const user = await User.findById(req.params.id);
  if (!user) {
    return res.status(404).json({ message: 'User not found' });
  }
  if (user._id.toString() === req.user.id) {
    return res.status(400).json({ message: 'Cannot change your own role' });
  }
  const { role } = req.body;
  user.role = role;
  await user.save();
  const safe = await User.findById(user._id).select('-password');
  return res.status(200).json(safe);
}

module.exports = {
  getAllUsers,
  toggleUserStatus,
  changeUserRole,
};
