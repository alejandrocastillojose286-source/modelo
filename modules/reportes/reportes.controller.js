const reporteModel = require('./reportes.model');
const path = require('node:path');

function mostrar(req, res) {
  res.render(path.join(__dirname, 'reportes.view.ejs'), {
    title: 'Reportes',
    resumen: reporteModel.obtenerResumen(),
  });
}

module.exports = {
  mostrar,
};
