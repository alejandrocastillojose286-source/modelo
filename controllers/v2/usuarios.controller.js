const usuarioModel = require('../../models/usuario.model');

function listar(req, res) {
  res.json({
    version: 2,
    data: usuarioModel.listar(),
  });
}

module.exports = {
  listar,
};
