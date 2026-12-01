import { describe, expect, it, vi } from 'vitest';
import { createHealthController } from '../../src/controllers/healthController.js';
import { createProductController } from '../../src/controllers/productController.js';
import { errorHandler } from '../../src/middlewares/errorHandler.js';

function createResponse() {
  const response = { status: vi.fn(), json: vi.fn() };
  response.status.mockReturnValue(response);
  return response;
}

describe('controllers HTTP', () => {
  it('retorna 200 quando o banco responde', async () => {
    const handler = createHealthController({
      checkConnection: async () => undefined,
    });
    const response = createResponse();
    await handler({}, response);
    expect(response.status).toHaveBeenCalledWith(200);
    expect(response.json).toHaveBeenCalledWith({
      status: 'ok',
      database: 'ok',
    });
  });

  it('retorna 503 sem expor detalhes quando o banco falha', async () => {
    const handler = createHealthController({
      checkConnection: async () => {
        throw new Error('detalhe privado');
      },
    });
    const response = createResponse();
    await handler({}, response);
    expect(response.status).toHaveBeenCalledWith(503);
    expect(response.json).toHaveBeenCalledWith({
      status: 'unavailable',
      database: 'unavailable',
    });
    expect(JSON.stringify(response.json.mock.calls)).not.toContain(
      'detalhe privado',
    );
  });

  it('mantém resposta segura quando a listagem falha', async () => {
    const controller = createProductController({
      listProducts: async () => {
        throw new Error('detalhe privado');
      },
    });
    const response = createResponse();
    const next = vi.fn();
    await controller.list({}, response, next);
    expect(next).toHaveBeenCalledOnce();
    const errorResponse = createResponse();
    errorHandler(next.mock.calls[0][0], {}, errorResponse, vi.fn());
    expect(errorResponse.status).toHaveBeenCalledWith(500);
    expect(errorResponse.json).toHaveBeenCalledWith({
      error: {
        code: 'INTERNAL_ERROR',
        message: 'Ocorreu um erro interno. Tente novamente.',
      },
    });
    expect(JSON.stringify(errorResponse.json.mock.calls)).not.toContain(
      'detalhe privado',
    );
  });
});
