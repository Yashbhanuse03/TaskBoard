const express = require('express');
const { body, validationResult } = require('express-validator');
const db = require('../db');
const { authenticateToken, isAdmin } = require('../middleware/auth');

const router = express.Router();

// Get all tasks - users see their own, admins see all
router.get('/', authenticateToken, (req, res) => {
    try {
        let tasks;
        if (req.user.role === 'admin') {
            tasks = db.prepare('SELECT tasks.*, users.username FROM tasks JOIN users ON tasks.user_id = users.id').all();
        } else {
            tasks = db.prepare('SELECT * FROM tasks WHERE user_id = ?').all(req.user.id);
        }
        res.json(tasks);
    } catch (err) {
        res.status(500).json({ error: 'Internal server error' });
    }
});

// Get task by ID
router.get('/:id', authenticateToken, (req, res) => {
    try {
        const task = db.prepare('SELECT * FROM tasks WHERE id = ?').get(req.params.id);
        if (!task) return res.status(404).json({ error: 'Task not found' });

        if (req.user.role !== 'admin' && task.user_id !== req.user.id) {
            return res.status(403).json({ error: 'Access denied' });
        }
        res.json(task);
    } catch (err) {
        res.status(500).json({ error: 'Internal server error' });
    }
});

// Create task
router.post('/', authenticateToken, [
    body('title').notEmpty().withMessage('Title is required').trim().escape()
], (req, res) => {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
        return res.status(400).json({ errors: errors.array() });
    }

    const { title, description } = req.body;

    try {
        const stmt = db.prepare('INSERT INTO tasks (title, description, user_id) VALUES (?, ?, ?)');
        const info = stmt.run(title, description, req.user.id);
        res.status(201).json({ id: info.lastInsertRowid, title, description, status: 'pending', user_id: req.user.id });
    } catch (err) {
        res.status(500).json({ error: 'Internal server error' });
    }
});

// Update task
router.put('/:id', authenticateToken, [
    body('title').optional().trim().escape(),
    body('status').optional().isIn(['pending', 'in-progress', 'completed']).withMessage('Invalid status')
], (req, res) => {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
        return res.status(400).json({ errors: errors.array() });
    }

    try {
        const task = db.prepare('SELECT * FROM tasks WHERE id = ?').get(req.params.id);
        if (!task) return res.status(404).json({ error: 'Task not found' });

        if (req.user.role !== 'admin' && task.user_id !== req.user.id) {
            return res.status(403).json({ error: 'Access denied' });
        }

        const title = req.body.title || task.title;
        const description = req.body.description !== undefined ? req.body.description : task.description;
        const status = req.body.status || task.status;

        const stmt = db.prepare('UPDATE tasks SET title = ?, description = ?, status = ? WHERE id = ?');
        stmt.run(title, description, status, req.params.id);

        res.json({ message: 'Task updated successfully' });
    } catch (err) {
        res.status(500).json({ error: 'Internal server error' });
    }
});

// Delete task
router.delete('/:id', authenticateToken, (req, res) => {
    try {
        const task = db.prepare('SELECT * FROM tasks WHERE id = ?').get(req.params.id);
        if (!task) return res.status(404).json({ error: 'Task not found' });

        if (req.user.role !== 'admin' && task.user_id !== req.user.id) {
            return res.status(403).json({ error: 'Access denied' });
        }

        const stmt = db.prepare('DELETE FROM tasks WHERE id = ?');
        stmt.run(req.params.id);

        res.json({ message: 'Task deleted successfully' });
    } catch (err) {
        res.status(500).json({ error: 'Internal server error' });
    }
});

// Admin only route: get user stats
router.get('/admin/stats', authenticateToken, isAdmin, (req, res) => {
    try {
        const usersCount = db.prepare('SELECT COUNT(*) as count FROM users').get();
        const tasksCount = db.prepare('SELECT COUNT(*) as count FROM tasks').get();
        res.json({
            users: usersCount.count,
            tasks: tasksCount.count
        });
    } catch (err) {
        res.status(500).json({ error: 'Internal server error' });
    }
});

module.exports = router;
