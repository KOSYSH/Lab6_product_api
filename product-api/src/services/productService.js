const pool = require('../config/db');
const productRepo = require('../repositories/productRepository');
const categoryRepo = require('../repositories/categoryRepository');

function listProducts() {
  return productRepo.getAll();
}

async function getProduct(id) {
  const product = await productRepo.getById(id);
  if (!product) throw new Error('Product not found');
  return product;
}

async function checkCategory(id) {
  if (id !== undefined && !(await categoryRepo.getById(id))) {
    throw new Error('Invalid category_id');
  }
}

async function createProduct(data) {
  if (data.categoryName !== undefined) {
    return createProductWithCategory(data, data.categoryName);
  }
  await checkCategory(data.category_id);
  return productRepo.create(data);
}

async function updateProduct(id, data) {
  await getProduct(id);
  await checkCategory(data.category_id);
  const product = await productRepo.update(id, data);
  if (!product) throw new Error('Product not found');
  return product;
}

async function deleteProduct(id) {
  if (!(await productRepo.remove(id))) throw new Error('Product not found');
}

function searchProducts(filters) {
  return productRepo.search(filters);
}

async function createProductWithCategory(product, categoryName) {
  const connection = await pool.getConnection();
  try {
    await connection.beginTransaction();
    const categoryId = await categoryRepo.findOrCreateId(categoryName, connection);
    const created = await productRepo.create({ ...product, category_id: categoryId }, connection);
    await connection.commit();
    return created;
  } catch (error) {
    await connection.rollback();
    throw error;
  } finally {
    connection.release();
  }
}

module.exports = { listProducts, getProduct, createProduct, updateProduct, deleteProduct, searchProducts };
