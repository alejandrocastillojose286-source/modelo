const coleccionModel = require('../models/coleccion.model');

function mostrarInicio(req, res) {
  res.render('index', {
    title: 'Colección',
    productos: coleccionModel.listar(),
  });
}

module.exports = {
  mostrarInicio,
};
