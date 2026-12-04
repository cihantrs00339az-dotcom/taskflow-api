const express = require('express');
const router = express.Router();
const taskController = require('../controllers/taskController');

// Tüm görevleri listeleme
router.get('/', taskController.getAllTasks);

// Belirli bir görevin detayını getirme
router.get('/:id', taskController.getTaskById);

// Yeni görev ekleme
router.post('/', taskController.createTask);

// Mevcut görevi güncelleme
router.put('/:id', taskController.updateTask);
router.patch('/:id', taskController.updateTask);

// Görevi sistemden silme
router.delete('/:id', taskController.deleteTask);

module.exports = router;
