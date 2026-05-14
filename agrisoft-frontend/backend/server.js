const express = require('express');
const cors = require('cors');

const app = express();
const PORT = 8081;

// Middleware
app.use(cors());
app.use(express.json());

// In-memory 'database'
const users = [];

// Helper to generate IDs
const generateId = () => Math.random().toString(36).substr(2, 9);

// POST /api/auth/register
app.post('/api/auth/register', (req, res) => {
  const { username, email, phone, password, role } = req.body;

  if (!username || !email || !password || !role) {
    return res.status(400).json({ message: 'Missing required fields' });
  }

  // Check if user exists
  if (users.find(u => u.username === username || u.email === email)) {
    return res.status(400).json({ message: 'Username or Email already exists' });
  }

  const newUser = {
    id: generateId(),
    concatenatedId: `APP-${generateId().toUpperCase()}`,
    username,
    email,
    phone,
    password, // Storing in plain text for mock purposes only
    role,
  };

  users.push(newUser);
  console.log('User registered:', username);

  // You can return JSON or plain text. returning JSON for best practice.
  return res.status(201).json({ message: 'User registered successfully!', user: newUser });
});

// POST /api/auth/login
app.post('/api/auth/login', (req, res) => {
  const { username, password } = req.body;

  if (!username || !password) {
    return res.status(400).json({ message: 'Username and password are required' });
  }

  const user = users.find(u => u.username === username && u.password === password);

  if (!user) {
    return res.status(401).json({ message: 'Invalid credentials' });
  }

  const mockToken = `mock-jwt-token-${generateId()}`;
  console.log('User logged in:', username);

  return res.status(200).json({
    message: 'Login successful',
    token: mockToken,
    user: {
      id: user.id,
      concatenatedId: user.concatenatedId,
      username: user.username,
      role: user.role,
    }
  });
});

app.listen(PORT, () => {
  console.log(`Mock Backend server is running on http://localhost:${PORT}`);
});
