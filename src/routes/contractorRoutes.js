// src/routes/contractorRoutes.js
const express = require('express');
const router = express.Router();

const ContractorController = require('../controllers/ContractorController');
const validationMiddleware = require('../middlewares/validationMiddleware');
const auth = require('../middlewares/auth');
const CreateContractorRequest = require('../validators/CreateContractorRequest');

// ---------------------------
// Public Routes
// ---------------------------

// Register a new contractor
router.post(
  '/register',
  validationMiddleware(CreateContractorRequest),
  ContractorController.register
);

// Login contractor
router.post('/login', ContractorController.login);

// ---------------------------
// Protected Routes
// ---------------------------

// Get contractor profile
router.get('/profile', auth, ContractorController.profile);

// Future protected routes:
// router.put('/update', auth, validationMiddleware(UpdateContractorRequest), ContractorController.update);
// router.delete('/:id', auth, ContractorController.delete);

module.exports = router;
