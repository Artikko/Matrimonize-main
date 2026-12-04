jest.mock('../src/services/DbServices.js', () => ({
  execute: jest.fn(),
  query: jest.fn(),
  queryOne: jest.fn(),
}));

import { execute, queryOne } from '../src/services/DbServices.js';
import {
  mesaCompativelComCategoria,
  vincularConvidadoAMesa,
} from '../src/services/TableService.js';

describe('TableService', () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  it('valida compatibilidade entre categoria do convidado e tipo de mesa', () => {
    expect(mesaCompativelComCategoria('livre', 'familia')).toBe(true);
    expect(mesaCompativelComCategoria('familia', 'familia')).toBe(true);
    expect(mesaCompativelComCategoria('familia', 'amigos')).toBe(false);
    expect(mesaCompativelComCategoria('amigos', 'amigos')).toBe(true);
    expect(mesaCompativelComCategoria('padrinhos', 'padrinho')).toBe(true);
    expect(mesaCompativelComCategoria('padrinhos', 'madrinha')).toBe(true);
    expect(mesaCompativelComCategoria('padrinhos', 'familia')).toBe(false);
  });

  it('bloqueia vinculo quando a mesa esta cheia', async () => {
    queryOne
      .mockResolvedValueOnce({
        id: 10,
        evento_id: 1,
        nome: 'Mesa Amigos',
        capacidade: 2,
        tipo: 'amigos',
        ocupacao: 2,
      })
      .mockResolvedValueOnce({
        id: 20,
        evento_id: 1,
        mesa_id: null,
        categoria: 'amigos',
      });

    const resultado = await vincularConvidadoAMesa(20, 10);

    expect(resultado).toEqual({
      success: false,
      error: 'A mesa selecionada ja esta cheia.',
    });
    expect(execute).not.toHaveBeenCalled();
  });
});
