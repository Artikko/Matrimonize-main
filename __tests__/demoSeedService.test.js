jest.mock('../src/services/DbServices.js', () => ({
  execute: jest.fn(),
  initDatabase: jest.fn(() => Promise.resolve()),
  query: jest.fn(),
  queryOne: jest.fn(),
}));

jest.mock('../src/services/AuthService.js', () => ({
  hashPassword: jest.fn((senha) => Promise.resolve(`hash:${senha}`)),
}));

import { execute, initDatabase, query, queryOne } from '../src/services/DbServices.js';
import { clearDemoData, seedDemoData } from '../src/services/DemoSeedService.js';

function mockInsertIds() {
  let id = 0;
  execute.mockImplementation(() => {
    id += 1;
    return Promise.resolve({ lastInsertRowId: id });
  });
}

function findExecuteCall(sql) {
  return execute.mock.calls.find(([statement]) => statement === sql);
}

describe('DemoSeedService', () => {
  beforeEach(() => {
    jest.clearAllMocks();
    mockInsertIds();
    query.mockResolvedValue([]);
    queryOne.mockResolvedValue(null);
  });

  it('seedDemoData cria os dados principais da demonstracao', async () => {
    queryOne.mockResolvedValueOnce({ id: 3, nome: 'Casamento Ana e João' });

    const resultado = await seedDemoData();

    expect(resultado.success).toBe(true);
    expect(resultado.codigoConvite).toBe('DEMO123');
    expect(initDatabase).toHaveBeenCalled();
    expect(execute).toHaveBeenCalledWith(
      'INSERT INTO Usuario (nome, email, senha, tipo, plano) VALUES (?, ?, ?, ?, ?)',
      ['Hugo Organizador', 'org@matrimonize.com', 'hash:123456', 'NOIVO', 'premium']
    );
    const eventoCall = findExecuteCall(
      'INSERT INTO Evento (nome, data, orcamentoTotal, usuario_id) VALUES (?, ?, ?, ?)'
    );
    expect(eventoCall[1]).toEqual([
      expect.stringContaining('Casamento Ana'),
      '20/12/2026',
      10000,
      expect.any(Number),
    ]);
    expect(execute).toHaveBeenCalledWith(
      'INSERT INTO Mesa (evento_id, nome, capacidade, tipo) VALUES (?, ?, ?, ?)',
      [expect.any(Number), 'Mesa Livre', 1, 'livre']
    );

    const despesaCalls = execute.mock.calls.filter(
      ([statement]) =>
        statement ===
        'INSERT INTO Despesa (descricao, valorPrevisto, valorPago, categoria, data, evento_id) VALUES (?, ?, ?, ?, ?, ?)'
    );
    expect(despesaCalls).toEqual(
      expect.arrayContaining([
        [
          expect.any(String),
          ['Buffet', 5000, 5000, expect.stringContaining('Alimenta'), null, expect.any(Number)],
        ],
      ])
    );
  });

  it('clearDemoData remove usuarios e registros ligados aos dados demo', async () => {
    query
      .mockResolvedValueOnce([{ id: 7 }])
      .mockResolvedValueOnce([{ id: 1 }, { id: 2 }]);

    const resultado = await clearDemoData();

    expect(resultado).toEqual({ success: true, eventosRemovidos: 1 });
    expect(execute).toHaveBeenCalledWith('DELETE FROM Despesa WHERE evento_id = ?', [7]);
    expect(execute).toHaveBeenCalledWith('DELETE FROM Convidado WHERE evento_id = ?', [7]);
    expect(execute).toHaveBeenCalledWith('DELETE FROM Mesa WHERE evento_id = ?', [7]);
    expect(execute).toHaveBeenCalledWith('DELETE FROM Evento WHERE id = ?', [7]);
    expect(execute).toHaveBeenCalledWith('DELETE FROM Usuario WHERE email IN (?, ?)', [
      'org@matrimonize.com',
      'convidado@matrimonize.com',
    ]);
    expect(execute).not.toHaveBeenCalledWith(
      expect.stringContaining('DELETE FROM Usuario WHERE id'),
      expect.anything()
    );
  });
});
