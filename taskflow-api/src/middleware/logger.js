const fs = require('fs');
const path = require('path');

const logsDir = path.join(__dirname, '../../logs');
const logFilePath = path.join(logsDir, 'requests.log');

/**
 * Gelen her API isteğinin method, endpoint ve zaman damgasını
 * hem konsola hem de logs/requests.log dosyasına kaydeder.
 */
const logger = (req, res, next) => {
  const timestamp = new Date().toISOString();
  const logEntry = `[${timestamp}] ${req.method} ${req.originalUrl}`;

  // Konsola yazdır
  console.log(logEntry);

  // Log dosyasına ekle (klasör yoksa oluştur)
  try {
    if (!fs.existsSync(logsDir)) {
      fs.mkdirSync(logsDir, { recursive: true });
    }
    fs.appendFileSync(logFilePath, logEntry + '\n', 'utf8');
  } catch (err) {
    console.error('Log dosyasına yazılamadı:', err.message);
  }

  next();
};

module.exports = logger;
