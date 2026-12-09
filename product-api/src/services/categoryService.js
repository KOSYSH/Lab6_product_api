const categoryRepo = require('../repositories/categoryRepository');

function listCategories() {
  return categoryRepo.getAll();
}

async function getCategory(id) {
  const category = await categoryRepo.getById(id);
  if (!category) throw new Error('Category not found');
  return category;
}

function createCategory(data) {
  return categoryRepo.create(data);
}

async function updateCategory(id, data) {
  const category = await categoryRepo.update(id, data);
  if (!category) throw new Error('Category not found');
  return category;
}

async function deleteCategory(id) {
  if (!(await categoryRepo.remove(id))) {
    await getCategory(id);
    throw new Error('Cannot delete category with linked products');
  }
}

module.exports = { listCategories, getCategory, createCategory, updateCategory, deleteCategory };
