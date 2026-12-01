export function createHealthController(database) {
  return async function health(_request, response) {
    try {
      await database.checkConnection();
      response.status(200).json({ status: 'ok', database: 'ok' });
    } catch {
      response
        .status(503)
        .json({ status: 'unavailable', database: 'unavailable' });
    }
  };
}
