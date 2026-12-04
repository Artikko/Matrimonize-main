import { execute, query, queryOne } from './DbServices.js';

export async function listarDespesas(eventoId) {
  return query(
    'SELECT * FROM Despesa WHERE evento_id = ? ORDER BY id DESC',
    [eventoId]
  );
}

export async function totaisDespesa(eventoId) {
  const row = await queryOne(
    `SELECT
       COALESCE(SUM(valorPrevisto), 0) as totalPrevisto,
       COALESCE(SUM(valorPago), 0) as totalPago
     FROM Despesa
     WHERE evento_id = ?`,
    [eventoId]
  );
  return {
    totalPrevisto: row?.totalPrevisto || 0,
    totalPago: row?.totalPago || 0,
  };
}

export async function adicionarDespesa({
  descricao,
  valorPrevisto = 0,
  valorPago = 0,
  categoria,
  data,
  eventoId,
}) {
  if (!descricao || !eventoId) {
    return { success: false, error: 'Descricao e evento sao obrigatorios.' };
  }
  const result = await execute(
    'INSERT INTO Despesa (descricao, valorPrevisto, valorPago, categoria, data, evento_id) VALUES (?, ?, ?, ?, ?, ?)',
    [
      descricao.trim(),
      Number(valorPrevisto) || 0,
      Number(valorPago) || 0,
      categoria || null,
      data || null,
      eventoId,
    ]
  );
  return { success: true, despesaId: result.lastInsertRowId };
}

export async function atualizarDespesa(id, { descricao, valorPrevisto, valorPago, categoria, data }) {
  await execute(
    'UPDATE Despesa SET descricao = ?, valorPrevisto = ?, valorPago = ?, categoria = ?, data = ? WHERE id = ?',
    [
      descricao,
      Number(valorPrevisto) || 0,
      Number(valorPago) || 0,
      categoria || null,
      data || null,
      id,
    ]
  );
  return { success: true };
}

export async function removerDespesa(id) {
  await execute('DELETE FROM Despesa WHERE id = ?', [id]);
  return { success: true };
}

export async function agregarPorCategoria(eventoId) {
  return query(
    `SELECT
       COALESCE(NULLIF(TRIM(categoria), ''), 'Sem categoria') AS categoria,
       COUNT(*) AS quantidade,
       COALESCE(SUM(valorPrevisto), 0) AS totalPrevisto,
       COALESCE(SUM(valorPago), 0) AS totalPago
     FROM Despesa
     WHERE evento_id = ?
     GROUP BY COALESCE(NULLIF(TRIM(categoria), ''), 'Sem categoria')
     ORDER BY totalPrevisto DESC`,
    [eventoId]
  );
}
