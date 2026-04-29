const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const crypto = require('crypto');
const User = require('../models/User');
const sendEmail = require('../utils/sendEmail');

const cookieOpts = {
  httpOnly: true,
  sameSite: 'lax',
  path: '/',
};

async function register(req, res) {
  const { name, email, password } = req.body;
  const existing = await User.findOne({ email });
  if (existing) {
    return res.status(400).json({ message: 'Email already in use' });
  }
  const hashed = await bcrypt.hash(password, 12);
  const user = await User.create({ name, email, password: hashed });
  const token = jwt.sign(
    { id: user._id.toString(), role: user.role },
    process.env.JWT_SECRET,
    { expiresIn: '7d' }
  );
  const maxAge = 7 * 24 * 60 * 60 * 1000;
  res.cookie('token', token, { ...cookieOpts, maxAge });
  return res.status(201).json({
    user: {
      id: user._id,
      name: user.name,
      email: user.email,
      role: user.role,
    },
  });
}

async function login(req, res) {
  const { email, password, rememberMe } = req.body;
  const user = await User.findOne({ email });
  if (!user) {
    return res.status(401).json({ message: 'Invalid credentials' });
  }
  if (!user.isActive) {
    return res.status(403).json({ message: 'Account is deactivated' });
  }
  const match = await bcrypt.compare(password, user.password);
  if (!match) {
    return res.status(401).json({ message: 'Invalid credentials' });
  }
  const expiresIn = rememberMe ? '30d' : '1d';
  const maxAge = rememberMe
    ? 30 * 24 * 60 * 60 * 1000
    : 1 * 24 * 60 * 60 * 1000;
  const token = jwt.sign(
    { id: user._id.toString(), role: user.role },
    process.env.JWT_SECRET,
    { expiresIn }
  );
  res.cookie('token', token, { ...cookieOpts, maxAge });
  return res.status(200).json({
    user: {
      id: user._id,
      name: user.name,
      email: user.email,
      role: user.role,
    },
  });
}

function logout(req, res) {
  res.clearCookie('token', { ...cookieOpts });
  return res.status(200).json({ message: 'Logged out successfully' });
}

async function forgotPassword(req, res) {
  const { email } = req.body;
  const user = await User.findOne({ email });
  if (!user) {
    return res.status(200).json({ message: 'Reset link sent to your email' });
  }
  const rawToken = crypto.randomBytes(32).toString('hex');
  const hashedToken = crypto.createHash('sha256').update(rawToken).digest('hex');
  user.resetPasswordToken = hashedToken;
  user.resetPasswordExpires = new Date(Date.now() + 10 * 60 * 1000);
  await user.save();
  const url = `${process.env.CLIENT_URL}/reset-password/${rawToken}`;
  try {
    await sendEmail({
      to: user.email,
      subject: 'Password reset',
      html: `<p>Reset your password: <a href="${url}">${url}</a></p><p>This link expires in 10 minutes.</p>`,
    });
  } catch (e) {
    // Do not reveal failure to client for security
  }
  return res.status(200).json({ message: 'Reset link sent to your email' });
}

async function resetPassword(req, res) {
  const rawToken = req.params.token;
  const { password } = req.body;
  const hashedToken = crypto.createHash('sha256').update(rawToken).digest('hex');
  const user = await User.findOne({
    resetPasswordToken: hashedToken,
    resetPasswordExpires: { $gt: new Date() },
  });
  if (!user) {
    return res.status(400).json({ message: 'Token is invalid or expired' });
  }
  user.password = await bcrypt.hash(password, 12);
  user.resetPasswordToken = undefined;
  user.resetPasswordExpires = undefined;
  await user.save();
  return res.status(200).json({ message: 'Password updated successfully' });
}

async function getMe(req, res) {
  const user = await User.findById(req.user.id).select('-password');
  if (!user) {
    return res.status(404).json({ message: 'User not found' });
  }
  return res.status(200).json({
    user: {
      id: user._id,
      name: user.name,
      email: user.email,
      role: user.role,
      isActive: user.isActive,
    },
  });
}

module.exports = {
  register,
  login,
  logout,
  forgotPassword,
  resetPassword,
  getMe,
};
