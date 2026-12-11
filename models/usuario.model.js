const dbConfig = require('../config/db');

function listar() {
  if (!dbConfig.databaseUrl) {
    return [];
  }

  throw new Error(
    'DATABASE_URL está configurada, pero todavía no se ha seleccionado un adaptador de base de datos.',
  );
}

module.exports = {
  listar,
};
