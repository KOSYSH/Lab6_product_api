const express = require('express');
const controller = require('../controllers/categoryController');
const { idRules, categoryRules, validate } = require('../middlewares/validation');

const router = express.Router();

router.get('/', controller.getAll);
router.get('/:id', idRules, validate, controller.getOne);
router.post('/', categoryRules, validate, controller.create);
router.put('/:id', idRules, categoryRules, validate, controller.update);
router.delete('/:id', idRules, validate, controller.remove);

module.exports = router;
