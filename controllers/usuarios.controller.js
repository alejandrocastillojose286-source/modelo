const usuarioModel = require('../models/usuario.model');

function listar(req, res) {
  res.render('usuarios', {
    title: 'Usuarios',
    usuarios: usuarioModel.listar(),
  });
}

module.exports = {
  listar,
};
