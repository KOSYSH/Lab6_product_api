const express = require('express');
const controller = require('../controllers/productController');
const {
  idRules, productRules, productCreationRules, searchRules, validate,
} = require('../middlewares/validation');

const router = express.Router();

router.get('/', controller.getAll);
router.get('/search', searchRules, validate, controller.search);
router.get('/:id', idRules, validate, controller.getOne);
router.post('/', productCreationRules, validate, controller.create);
router.put('/:id', idRules, productRules, validate, controller.update);
router.delete('/:id', idRules, validate, controller.remove);

module.exports = router;
