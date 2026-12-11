const usuarioModel = require('../models/usuario.model');

function obtenerResumen() {
  const usuarios = usuarioModel.listar();

  return {
    totalUsuarios: usuarios.length,
  };
}

module.exports = {
  obtenerResumen,
};
