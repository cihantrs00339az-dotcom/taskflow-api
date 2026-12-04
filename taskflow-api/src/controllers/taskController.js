const { readTasks, writeTasks } = require('../utils/fileHelper');

/**
 * Tüm görevleri listeler.
 * GET /tasks
 */
const getAllTasks = (req, res) => {
  try {
    const tasks = readTasks();
    res.status(200).json({
      success: true,
      count: tasks.length,
      data: tasks
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

/**
 * ID'ye göre tek bir görevin detayını getirir.
 * GET /tasks/:id
 */
const getTaskById = (req, res) => {
  try {
    const tasks = readTasks();
    const taskId = Number(req.params.id);
    const task = tasks.find((t) => t.id === taskId);

    if (!task) {
      return res.status(404).json({
        success: false,
        message: `${req.params.id} ID'li görev bulunamadı.`
      });
    }

    res.status(200).json({
      success: true,
      data: task
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

/**
 * Yeni bir görev oluşturur.
 * POST /tasks
 */
const createTask = (req, res) => {
  try {
    const { title, description, status, priority, assignee } = req.body;

    if (!title || typeof title !== 'string' || title.trim() === '') {
      return res.status(400).json({
        success: false,
        message: 'Görev başlığı (title) zorunludur.'
      });
    }

    const tasks = readTasks();
    const nextId = tasks.length > 0 ? Math.max(...tasks.map((t) => t.id)) + 1 : 1;
    const now = new Date().toISOString();

    const newTask = {
      id: nextId,
      title: title.trim(),
      description: description ? String(description).trim() : '',
      status: status || 'pending',
      priority: priority || 'medium',
      assignee: assignee || 'atanmamış',
      createdAt: now,
      updatedAt: now
    };

    tasks.push(newTask);
    writeTasks(tasks);

    res.status(201).json({
      success: true,
      message: 'Görev başarıyla oluşturuldu.',
      data: newTask
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

/**
 * Mevcut bir görevin bilgilerini günceller.
 * PUT /tasks/:id | PATCH /tasks/:id
 */
const updateTask = (req, res) => {
  try {
    const tasks = readTasks();
    const taskId = Number(req.params.id);
    const taskIndex = tasks.findIndex((t) => t.id === taskId);

    if (taskIndex === -1) {
      return res.status(404).json({
        success: false,
        message: `${req.params.id} ID'li görev bulunamadı.`
      });
    }

    const existingTask = tasks[taskIndex];
    const { title, description, status, priority, assignee } = req.body;

    const updatedTask = {
      ...existingTask,
      title: title !== undefined ? String(title).trim() : existingTask.title,
      description: description !== undefined ? String(description).trim() : existingTask.description,
      status: status !== undefined ? status : existingTask.status,
      priority: priority !== undefined ? priority : existingTask.priority,
      assignee: assignee !== undefined ? assignee : existingTask.assignee,
      updatedAt: new Date().toISOString()
    };

    tasks[taskIndex] = updatedTask;
    writeTasks(tasks);

    res.status(200).json({
      success: true,
      message: 'Görev başarıyla güncellendi.',
      data: updatedTask
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

/**
 * Belirtilen ID'ye sahip görevi siler.
 * DELETE /tasks/:id
 */
const deleteTask = (req, res) => {
  try {
    const tasks = readTasks();
    const taskId = Number(req.params.id);
    const taskIndex = tasks.findIndex((t) => t.id === taskId);

    if (taskIndex === -1) {
      return res.status(404).json({
        success: false,
        message: `${req.params.id} ID'li görev bulunamadı.`
      });
    }

    const [deletedTask] = tasks.splice(taskIndex, 1);
    writeTasks(tasks);

    res.status(200).json({
      success: true,
      message: 'Görev başarıyla silindi.',
      data: deletedTask
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

module.exports = {
  getAllTasks,
  getTaskById,
  createTask,
  updateTask,
  deleteTask
};
