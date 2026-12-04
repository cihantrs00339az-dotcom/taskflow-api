const express = require('express');
const logger = require('./middleware/logger');
const taskRoutes = require('./routes/taskRoutes');

const app = express();

// Gelen JSON gövdelerini ayrıştırmak için yerleşik Express middleware
app.use(express.json());

// Tüm API isteklerini kaydeden temel Logger middleware
app.use(logger);

// Ana sağlık kontrolü (health-check) ve API bilgi ucu
app.get('/', (req, res) => {
  res.status(200).json({
    project: 'TASKFLOW — Görev ve Proje Yönetim Sistemi API',
    version: '1.0.0',
    status: 'active',
    endpoints: {
      listTasks: 'GET /tasks',
      getTaskById: 'GET /tasks/:id',
      createTask: 'POST /tasks',
      updateTask: 'PUT /tasks/:id',
      deleteTask: 'DELETE /tasks/:id'
    }
  });
});

// Görev yönetimi rotaları
app.use('/tasks', taskRoutes);

// Tanımsız rotalar için 404 yanıtı
app.use((req, res) => {
  res.status(404).json({
    success: false,
    message: `İstek yapılan '${req.originalUrl}' adresi bulunamadı.`
  });
});

// Genel hata yakalama middleware'i
app.use((err, req, res, next) => {
  console.error('Sunucu Hatası:', err.message);
  res.status(500).json({
    success: false,
    message: 'Sunucu tarafında beklenmeyen bir hata oluştu.'
  });
});

module.exports = app;
