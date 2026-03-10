const Task = require('../models/Task');
const User = require('../models/User');
const { validationResult } = require('express-validator');
const mongoose = require('mongoose');

/*
Rules from spec:
- Students: only see and CRUD their own tasks.
- Teachers: view tasks belonging to their assigned students AND tasks created by the teacher.
         They can modify (CRUD) only tasks they personally created.
- The userId of a newly created task must match the logged-in user's ID.
*/

exports.getTasks = async (req, res, next) => {
  try {
    const user = req.user; // populated by authMiddleware
    const { progress, due } = req.query; // optional filters: progress, due (for bonus)
    const query = {};

    if (user.role === 'student') {
      // Students only get their own tasks
      query.userId = user._id;
    } else if (user.role === 'teacher') {
      // Teachers: tasks created by the teacher OR tasks that belong to their assigned students.
      // Find students assigned to this teacher
      const studentIds = await User.find({ teacherId: user._id }).select('_id').lean();
      const ids = studentIds.map(s => s._id);
      query.$or = [
        { userId: user._id },               // tasks created by teacher
        { userId: { $in: ids } }            // tasks that belong to assigned students
      ];
    }

    // optional filter: progress
    if (progress) query.progress = progress;
    // optional due filters could be added (bonus) — e.g., overdue, this-week
    const tasks = await Task.find(query).sort({ createdAt: -1 });
    res.json({ success: true, data: tasks });
  } catch (err) {
    next(err);
  }
};

exports.createTask = async (req, res, next) => {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      const err = new Error('Validation failed');
      err.status = 400;
      err.errors = errors.array();
      throw err;
    }
    const user = req.user;
    const { title, description, dueDate, progress } = req.body;

    // Enforce server-side: the task's userId must be the authenticated user's id.
    // Ignore any client-sent userId to prevent spoofing/stale-token issues.
    const taskUserId = user._id;

    const task = new Task({ userId: taskUserId, title, description, dueDate, progress });
    await task.save();
    res.status(201).json({ success: true, data: task });
  } catch (err) {
    next(err);
  }
};

exports.updateTask = async (req, res, next) => {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      const err = new Error('Validation failed');
      err.status = 400;
      err.errors = errors.array();
      throw err;
    }
    const user = req.user;
    const taskId = req.params.id;
    const task = await Task.findById(taskId);
    if (!task) {
      const err = new Error('Task not found');
      err.status = 404;
      throw err;
    }

    // Who can update?
    // - If requester is the owner (task.userId === req.user._id) -> allowed (both students & teachers who created it)
    // - Teacher who is NOT the owner cannot update tasks created by students or other teachers.
    if (!task.userId.equals(user._id)) {
      const err = new Error('Only the task owner can update the task');
      err.status = 403;
      throw err;
    }

    // apply allowed fields
    const { title, description, progress, dueDate } = req.body;
    if (title !== undefined) task.title = title;
    if (description !== undefined) task.description = description;
    if (progress !== undefined) task.progress = progress;
    if (dueDate !== undefined) task.dueDate = dueDate;

    await task.save();
    res.json({ success: true, data: task });
  } catch (err) {
    next(err);
  }
};

exports.deleteTask = async (req, res, next) => {
  try {
    const user = req.user;
    const taskId = req.params.id;
    const task = await Task.findById(taskId);
    if (!task) {
      const err = new Error('Task not found');
      err.status = 404;
      throw err;
    }

    // Delete allowed only to task owner
    if (!task.userId.equals(user._id)) {
      const err = new Error('Only the task owner can delete the task');
      err.status = 403;
      throw err;
    }

    await Task.findByIdAndDelete(taskId);
    res.json({ success: true, message: 'Task deleted' });
  } catch (err) {
    next(err);
  }
};
