function errorHandler(error, req, res, next) {
  if (res.headersSent) return next(error);

  if (error.message.includes('not found') && !error.code) {
    return res.status(404).json({ error: error.message });
  }
  if (error.code === 'ER_DUP_ENTRY') {
    return res.status(400).json({ error: 'Category already exists' });
  }
  if (error.code === 'ER_NO_REFERENCED_ROW_2') {
    return res.status(400).json({ error: 'Invalid category_id' });
  }
  if (error.type === 'entity.parse.failed') {
    return res.status(400).json({ error: 'Invalid JSON' });
  }
  if (!error.code) {
    return res.status(400).json({ error: error.message });
  }

  console.error(error);
  res.status(500).json({ error: 'Internal server error' });
}

module.exports = errorHandler;
