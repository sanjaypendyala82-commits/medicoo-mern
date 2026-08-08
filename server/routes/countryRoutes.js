const express = require('express');
const controller = require('../controllers/countryController');
const { protect, authorize } = require('../middleware/auth');
const attachUserIfPresent = require('../middleware/optionalAuth');

const router = express.Router();

router.get('/', attachUserIfPresent, controller.getCountries);
router.get('/:slug', attachUserIfPresent, controller.getCountryBySlug);

router.post('/', protect, authorize('Super Admin', 'Admin', 'Editor'), controller.createCountry);
router.put('/:id', protect, authorize('Super Admin', 'Admin', 'Editor'), controller.updateCountry);
router.delete('/:id', protect, authorize('Super Admin', 'Admin'), controller.deleteCountry);

module.exports = router;
