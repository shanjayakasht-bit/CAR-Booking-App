import express from 'express';
import { readFileSync, writeFileSync } from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const router = express.Router();
const __dirname = path.dirname(fileURLToPath(import.meta.url));
const DATA_FILE = path.join(__dirname, '../data/users.json');

const getUsers = () => {
  try {
    const data = readFileSync(DATA_FILE, 'utf-8');
    return JSON.parse(data);
  } catch (error) {
    return [];
  }
};

const saveUsers = (users) => {
  writeFileSync(DATA_FILE, JSON.stringify(users, null, 2));
};

// @desc    Register new user
// @route   POST /api/users/register
router.post('/register', (req, res) => {
  const users = getUsers();
  const { name, email, password } = req.body;

  if (users.find(u => u.email === email)) {
    return res.status(400).json({ message: 'User already exists' });
  }

  const newUser = { id: Date.now(), name, email, password };
  users.push(newUser);
  saveUsers(users);

  res.status(201).json({ id: newUser.id, name: newUser.name, email: newUser.email });
});

// @desc    Login user
// @route   POST /api/users/login
router.post('/login', (req, res) => {
  const users = getUsers();
  const { email, password } = req.body;

  const user = users.find(u => u.email === email && u.password === password);
  if (user) {
    res.json({ id: user.id, name: user.name, email: user.email });
  } else {
    res.status(401).json({ message: 'Invalid credentials' });
  }
});

export default router;
