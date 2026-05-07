const getCurrentDateTime = () => new Date().toLocaleString('ru');

const getCurrentTime = () => new Date().toLocaleString('ru', { hour: '2-digit', minute: '2-digit' });

const getCurrentDate = () => new Date().toLocaleString('ru', { day: 'numeric', month: 'numeric', year: 'numeric' });

module.exports = {
  getCurrentDateTime,
  getCurrentTime,
  getCurrentDate
};
