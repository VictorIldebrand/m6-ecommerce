export function errorHandler(_error, _request, response, _next) {
  response.status(500).json({
    error: {
      code: 'INTERNAL_ERROR',
      message: 'Ocorreu um erro interno. Tente novamente.',
    },
  });
}
