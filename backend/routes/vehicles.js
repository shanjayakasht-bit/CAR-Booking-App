import express from 'express';
import { readFileSync, writeFileSync } from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const router = express.Router();
const __dirname = path.dirname(fileURLToPath(import.meta.url));
const DATA_FILE = path.join(__dirname, '../data/vehicles.json');

const getVehicles = () => {
  try {
    const data = readFileSync(DATA_FILE, 'utf-8');
    return JSON.parse(data);
  } catch (error) {
    return [];
  }
};

const saveVehicles = (vehicles) => {
  writeFileSync(DATA_FILE, JSON.stringify(vehicles, null, 2));
};

// @desc    Get all vehicles
// @route   GET /api/vehicles
router.get('/', (req, res) => {
  res.json(getVehicles());
});

// @desc    Get vehicle by ID
// @route   GET /api/vehicles/:id
router.get('/:id', (req, res) => {
  const vehicles = getVehicles();
  const vehicle = vehicles.find(v => v.id === parseInt(req.params.id));
  if (vehicle) {
    res.json(vehicle);
  } else {
    res.status(404).json({ message: 'Vehicle not found' });
  }
});

// @desc    Add new vehicle (Admin only)
// @route   POST /api/vehicles
router.post('/', (req, res) => {
  const vehicles = getVehicles();
  const newVehicle = { id: Date.now(), ...req.body };
  vehicles.push(newVehicle);
  saveVehicles(vehicles);
  res.status(201).json(newVehicle);
});

// @desc    Update vehicle (Assign driver/status)
// @route   PATCH /api/vehicles/:id
router.patch('/:id', (req, res) => {
  const vehicles = getVehicles();
  const index = vehicles.findIndex(v => v.id === parseInt(req.params.id));
  if (index !== -1) {
    Object.keys(req.body).forEach(key => {
      vehicles[index][key] = req.body[key];
    });
    saveVehicles(vehicles);
    res.json(vehicles[index]);
  } else {
    res.status(404).json({ message: 'Vehicle not found' });
  }
});

// @desc    Delete vehicle
// @route   DELETE /api/vehicles/:id
router.delete('/:id', (req, res) => {
  const vehicles = getVehicles();
  const vehicleIndex = vehicles.findIndex(v => v.id === parseInt(req.params.id));
  if (vehicleIndex !== -1) {
    vehicles.splice(vehicleIndex, 1);
    saveVehicles(vehicles);
    res.json({ message: 'Vehicle deleted successfully' });
  } else {
    res.status(404).json({ message: 'Vehicle not found' });
  }
});

export default router;
