require('dotenv').config();

const express = require('express');
const expressLayouts = require('express-ejs-layouts');
const path = require('node:path');
const indexRoutes = require('./routes/index.routes');
const usuariosRoutes = require('./routes/usuarios.routes');
const usuariosV2Routes = require('./routes/v2/usuarios.routes');
const reportesRoutes = require('./modules/reportes/reportes.routes');
const errorMiddleware = require('./middlewares/error.middleware');

const app = express();
const PORT = Number(process.env.PORT) || 3000;

app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'views'));
app.set('layout', 'layouts/main');
app.use(expressLayouts);
app.use(express.urlencoded({ extended: false }));
app.use(express.json());
app.use(express.static(path.join(__dirname, 'public')));

app.use('/', indexRoutes);
app.use('/usuarios', usuariosRoutes);
app.use('/api/v2/usuarios', usuariosV2Routes);
app.use('/reportes', reportesRoutes);
app.use(errorMiddleware);

if (require.main === module) {
  app.listen(PORT, () => {
    console.log(`Servidor corriendo en http://localhost:${PORT}`);
  });
}

module.exports = app;
