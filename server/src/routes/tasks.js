const express = require('express');
const router = express.Router();
const taskController = require('../controllers/taskController');
const requireAuth = require('../middleware/authMiddleware');
const { createTaskValidator, updateTaskValidator } = require('../validators/taskValidators');

// All routes require auth
router.use(requireAuth);

// GET /tasks
router.get('/', taskController.getTasks);

// POST /tasks
router.post('/', createTaskValidator, taskController.createTask);

// PUT /tasks/:id
router.put('/:id', updateTaskValidator, taskController.updateTask);

// DELETE /tasks/:id
router.delete('/:id', taskController.deleteTask);

module.exports = router;
