const reporteService = require('../../services/reporte.service');

function obtenerResumen() {
  return reporteService.obtenerResumen();
}

module.exports = {
  obtenerResumen,
};
