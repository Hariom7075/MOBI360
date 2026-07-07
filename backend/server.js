const express = require('express');
const cors = require('cors');
const mongoose = require('mongoose');

const app = express();
const PORT = process.env.PORT || 5000;
const MONGODB_URI = process.env.MONGODB_URI || 'mongodb://127.0.0.1:27017/mobi360';

app.use(cors());
app.use(express.json());

// Connect to MongoDB
mongoose.connect(MONGODB_URI)
  .then(() => console.log('Successfully connected to MongoDB.'))
  .catch(err => {
    console.error('MongoDB connection error:', err);
    console.log('Server is running, but database operations will fail until MongoDB is started.');
  });

// Schema definition
const userSchema = new mongoose.Schema({
  name: { type: String, required: true },
  email: { type: String, required: true, unique: true, lowercase: true },
  password: { type: String, required: true }, // Simple plain password as per original request requirement
  createdAt: { type: Date, default: Date.now }
});

const User = mongoose.model('User', userSchema);

// Middleware to check database connection status
app.use((req, res, next) => {
  if (req.path.startsWith('/api') && mongoose.connection.readyState !== 1) {
    return res.status(503).json({
      success: false,
      message: 'Database Connection Error. Please ensure MongoDB is running on your machine.'
    });
  }
  next();
});

// Temporary in-memory storage for pending OTP verifications
let pendingSignups = {};

// Route: Get all users (for Database page demo)
app.get('/api/database/users', async (req, res) => {
  try {
    const users = await User.find().sort({ createdAt: 1 });
    const sanitizedUsers = users.map(u => ({
      name: u.name,
      email: u.email,
      passwordMasked: '•'.repeat(Math.min(u.password.length, 12)),
      createdAt: u.createdAt
    }));
    res.json(sanitizedUsers);
  } catch (error) {
    console.error('Error fetching users:', error);
    res.status(500).json({ success: false, message: 'Failed to retrieve database records.' });
  }
});

// Route: Clear database
app.post('/api/database/clear', async (req, res) => {
  try {
    await User.deleteMany({});
    res.json({ success: true, message: 'MongoDB collection cleared successfully.' });
  } catch (error) {
    console.error('Error clearing database:', error);
    res.status(500).json({ success: false, message: 'Failed to clear MongoDB database.' });
  }
});

// Route: Signup Initiated (generates OTP)
app.post('/api/auth/signup', async (req, res) => {
  const { name, email, password, confirmPassword } = req.body;

  if (!name || !email || !password || !confirmPassword) {
    return res.status(400).json({ success: false, message: 'All fields are required.' });
  }

  if (password !== confirmPassword) {
    return res.status(400).json({ success: false, message: 'Passwords do not match.' });
  }

  try {
    // Check if user already exists in MongoDB
    const exists = await User.findOne({ email: email.toLowerCase() });
    if (exists) {
      return res.status(400).json({ success: false, message: 'Email already registered.' });
    }

    // Generate 6-digit OTP
    const otp = Math.floor(100000 + Math.random() * 900000).toString();
    
    // Store pending signup details (expires in 5 minutes)
    pendingSignups[email.toLowerCase()] = {
      name,
      email,
      password,
      otp,
      expiresAt: Date.now() + 5 * 60 * 1000 // 5 mins
    };

    console.log(`[DEMO MODE] OTP for ${email}: ${otp}`);

    res.json({
      success: true,
      message: 'OTP sent successfully to your email (simulated).',
      otp: otp // Included for demo simulation convenience
    });
  } catch (error) {
    console.error('Signup initialization error:', error);
    res.status(500).json({ success: false, message: 'Internal server error during signup.' });
  }
});

// Route: Verify OTP
app.post('/api/auth/verify-otp', async (req, res) => {
  const { email, otp } = req.body;

  if (!email || !otp) {
    return res.status(400).json({ success: false, message: 'Email and OTP are required.' });
  }

  const pending = pendingSignups[email.toLowerCase()];

  if (!pending) {
    return res.status(400).json({ success: false, message: 'No pending registration found for this email.' });
  }

  if (Date.now() > pending.expiresAt) {
    delete pendingSignups[email.toLowerCase()];
    return res.status(400).json({ success: false, message: 'OTP expired. Please signup again.' });
  }

  if (pending.otp !== otp) {
    return res.status(400).json({ success: false, message: 'Invalid OTP. Please try again.' });
  }

  try {
    // Double check if registered in the meantime
    const exists = await User.findOne({ email: email.toLowerCase() });
    if (exists) {
      delete pendingSignups[email.toLowerCase()];
      return res.status(400).json({ success: false, message: 'Email already registered.' });
    }

    // Save to MongoDB
    const newUser = new User({
      name: pending.name,
      email: pending.email.toLowerCase(),
      password: pending.password
    });

    await newUser.save();
    delete pendingSignups[email.toLowerCase()];
    
    res.json({ success: true, message: 'Signup successful and user saved to MongoDB!' });
  } catch (error) {
    console.error('OTP verification save error:', error);
    res.status(500).json({ success: false, message: 'Error saving user to database.' });
  }
});

// Route: Login
app.post('/api/auth/login', async (req, res) => {
  const { email, password } = req.body;

  if (!email || !password) {
    return res.status(400).json({ success: false, message: 'Email and password are required.' });
  }

  try {
    const user = await User.findOne({ email: email.toLowerCase() });

    if (!user || user.password !== password) {
      return res.status(400).json({ success: false, message: 'Invalid email or password.' });
    }

    res.json({
      success: true,
      message: 'Login successful!',
      user: {
        name: user.name,
        email: user.email
      }
    });
  } catch (error) {
    console.error('Login database query error:', error);
    res.status(500).json({ success: false, message: 'Error querying database during login.' });
  }
});

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
