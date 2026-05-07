import express from 'express';
import { readFileSync, writeFileSync } from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const router = express.Router();
const __dirname = path.dirname(fileURLToPath(import.meta.url));
const DATA_FILE = path.join(__dirname, '../data/bookings.json');

const getBookings = () => {
  try {
    const data = readFileSync(DATA_FILE, 'utf-8');
    return JSON.parse(data);
  } catch (error) {
    return [];
  }
};

const saveBookings = (bookings) => {
  writeFileSync(DATA_FILE, JSON.stringify(bookings, null, 2));
};

// @desc    Get all bookings
// @route   GET /api/bookings
router.get('/', (req, res) => {
  res.json(getBookings());
});

// @desc    Create new booking
// @route   POST /api/bookings
router.post('/', (req, res) => {
  const bookings = getBookings();
  const newBooking = { 
    id: Date.now(), 
    ...req.body, 
    status: 'Pending' 
  };
  bookings.push(newBooking);
  saveBookings(bookings);
  res.status(201).json(newBooking);
});

// @desc    Update booking status or assign driver
// @route   PATCH /api/bookings/:id
router.patch('/:id', (req, res) => {
  const bookings = getBookings();
  const index = bookings.findIndex(b => b.id.toString() === req.params.id.toString());
  if (index !== -1) {
    Object.keys(req.body).forEach(key => {
      bookings[index][key] = req.body[key];
    });
    saveBookings(bookings);
    res.json(bookings[index]);
  } else {
    res.status(404).json({ message: 'Booking not found' });
  }
});

export default router;
