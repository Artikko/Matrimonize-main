import { execute, query } from './DbServices.js';

export async function salvarMetodoPagamento(usuarioId, { bandeira, numero, validade, cvv, cpfTitular }) {
  try {
    await execute(
      'INSERT INTO MetodoPagamento (usuario_id, bandeira, numero, validade, cvv, cpfTitular) VALUES (?, ?, ?, ?, ?, ?)',
      [usuarioId, bandeira, numero, validade, cvv, cpfTitular]
    );
    return { success: true };
  } catch (e) {
    return { success: false, error: String(e) };
  }
}

export async function obterMetodosPagamentoPorUsuario(usuarioId) {
  try {
    const rows = await query('SELECT * FROM MetodoPagamento WHERE usuario_id = ?', [usuarioId]);
    return { success: true, methods: rows };
  } catch (e) {
    return { success: false, error: String(e) };
  }
}

export async function removerMetodoPagamento(id) {
  try {
    await execute('DELETE FROM MetodoPagamento WHERE id = ?', [id]);
    return { success: true };
  } catch (e) {
    return { success: false, error: String(e) };
  }
}

export async function atualizarMetodoPagamento(id, { bandeira, numero, validade, cvv, cpfTitular }) {
  try {
    await execute(
      'UPDATE MetodoPagamento SET bandeira = ?, numero = ?, validade = ?, cvv = ?, cpfTitular = ? WHERE id = ?',
      [bandeira, numero, validade, cvv, cpfTitular, id]
    );
    return { success: true };
  } catch (e) {
    return { success: false, error: String(e) };
  }
}
