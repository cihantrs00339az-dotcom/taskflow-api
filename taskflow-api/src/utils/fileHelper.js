const fs = require('fs');
const path = require('path');

const dataFilePath = path.join(__dirname, '../data/tasks.json');

/**
 * JSON dosyasından görev listesini okur.
 * @returns {Array} Görev dizisi
 */
const readTasks = () => {
  try {
    if (!fs.existsSync(dataFilePath)) {
      fs.writeFileSync(dataFilePath, '[]', 'utf8');
      return [];
    }
    const rawData = fs.readFileSync(dataFilePath, 'utf8');
    return JSON.parse(rawData || '[]');
  } catch (error) {
    throw new Error('Görev verileri okunurken hata oluştu: ' + error.message);
  }
};

/**
 * Görev listesini JSON dosyasına kaydeder.
 * @param {Array} tasks Kaydedilecek görev dizisi
 */
const writeTasks = (tasks) => {
  try {
    const dir = path.dirname(dataFilePath);
    if (!fs.existsSync(dir)) {
      fs.mkdirSync(dir, { recursive: true });
    }
    fs.writeFileSync(dataFilePath, JSON.stringify(tasks, null, 2), 'utf8');
  } catch (error) {
    throw new Error('Görev verileri kaydedilirken hata oluştu: ' + error.message);
  }
};

module.exports = {
  readTasks,
  writeTasks
};
