const productService = require('../services/productService');

async function getAll(req, res, next) {
  try {
    res.json(await productService.listProducts());
  } catch (error) {
    next(error);
  }
}

async function getOne(req, res, next) {
  try {
    res.json(await productService.getProduct(req.params.id));
  } catch (error) {
    next(error);
  }
}

async function create(req, res, next) {
  try {
    res.status(201).json(await productService.createProduct(req.body));
  } catch (error) {
    next(error);
  }
}

async function update(req, res, next) {
  try {
    res.json(await productService.updateProduct(req.params.id, req.body));
  } catch (error) {
    next(error);
  }
}

async function remove(req, res, next) {
  try {
    await productService.deleteProduct(req.params.id);
    res.status(204).send();
  } catch (error) {
    next(error);
  }
}

async function search(req, res, next) {
  try {
    const { name, minPrice, maxPrice, categoryId, limit, offset, sort } = req.query;
    const filters = {
      name,
      minPrice,
      maxPrice,
      categoryId,
      limit: limit === undefined ? undefined : Number(limit),
      offset: offset === undefined ? undefined : Number(offset),
      sort,
    };
    res.json(await productService.searchProducts(filters));
  } catch (error) {
    next(error);
  }
}

module.exports = { getAll, getOne, create, update, remove, search };
