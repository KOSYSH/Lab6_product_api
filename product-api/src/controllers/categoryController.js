const categoryService = require('../services/categoryService');

async function getAll(req, res, next) {
  try {
    res.json(await categoryService.listCategories());
  } catch (error) {
    next(error);
  }
}

async function getOne(req, res, next) {
  try {
    res.json(await categoryService.getCategory(req.params.id));
  } catch (error) {
    next(error);
  }
}

async function create(req, res, next) {
  try {
    res.status(201).json(await categoryService.createCategory(req.body));
  } catch (error) {
    next(error);
  }
}

async function update(req, res, next) {
  try {
    res.json(await categoryService.updateCategory(req.params.id, req.body));
  } catch (error) {
    next(error);
  }
}

async function remove(req, res, next) {
  try {
    await categoryService.deleteCategory(req.params.id);
    res.status(204).send();
  } catch (error) {
    next(error);
  }
}

module.exports = { getAll, getOne, create, update, remove };
