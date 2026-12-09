const { body, param, query, validationResult } = require('express-validator');

const idRules = [param('id').isInt({ min: 1, max: 2147483647 }).toInt()];

const productRules = [
  body('name').isString().bail().trim().isLength({ min: 3, max: 150 })
    .withMessage('Name must have between 3 and 150 chars'),
  body('price').isFloat({ gt: 0, max: 99999999.99 }).bail().toFloat()
    .withMessage('Price must be positive and fit DECIMAL(10,2)'),
  body('category_id').optional().isInt({ min: 1, max: 2147483647 }).bail().toInt()
    .withMessage('category_id must be a positive integer'),
];

const productCreationRules = [
  ...productRules,
  body('categoryName').optional().isString().bail().trim().isLength({ min: 2, max: 100 })
    .withMessage('Category name must have between 2 and 100 chars')
    .custom((value, { req }) => req.body.category_id === undefined)
    .withMessage('Use either categoryName or category_id'),
];

const categoryRules = [
  body('name').isString().bail().trim().isLength({ min: 2, max: 100 })
    .withMessage('Category name must have between 2 and 100 chars'),
];

const searchRules = [
  query('name').optional().isString(),
  query('minPrice').optional().isString().bail().isFloat({ min: 0 }),
  query('maxPrice').optional().isString().bail().isFloat({ min: 0 }),
  query('categoryId').optional().isString().bail().isInt({ min: 1, max: 2147483647 }),
  query('limit').optional().isString().bail().isInt({ min: 1, max: 2147483647 }),
  query('offset').optional().isString().bail().isInt({ min: 0, max: 2147483647 }),
  query('sort').optional().isString().bail().isIn(['id', 'name', 'price', 'category_id']),
];

function validate(req, res, next) {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(400).json({ errors: errors.array() });
  }
  next();
}

module.exports = { idRules, productRules, productCreationRules, categoryRules, searchRules, validate };
