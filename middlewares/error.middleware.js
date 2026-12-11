function errorMiddleware(err, req, res, next) {
  console.error(err);

  if (res.headersSent) {
    return next(err);
  }

  res.status(500).render('error', {
    title: 'Error',
    message: 'Ocurrió un error al procesar la solicitud.',
  });
}

module.exports = errorMiddleware;
