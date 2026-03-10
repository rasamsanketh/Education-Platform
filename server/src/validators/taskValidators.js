const { body, param } = require('express-validator');

const createTaskValidator = [
  body('title').isString().notEmpty().withMessage('title required'),
  body('userId').isMongoId().withMessage('userId must be valid'),
  body('progress').optional().isIn(['not-started','in-progress','completed'])
];

const updateTaskValidator = [
  param('id').isMongoId(),
  body('title').optional().isString(),
  body('description').optional().isString(),
  body('progress').optional().isIn(['not-started','in-progress','completed']),
];

module.exports = { createTaskValidator, updateTaskValidator };
