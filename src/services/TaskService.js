import { execute, query, queryOne } from './DbServices.js';

export async function listarTarefas(eventoId) {
  return query(
    `SELECT id, titulo, concluida, prazo
     FROM Tarefa
     WHERE evento_id = ?
     ORDER BY concluida ASC, prazo IS NULL ASC, prazo ASC, id DESC`,
    [eventoId]
  );
}

export async function contarTarefas(eventoId) {
  const total = await queryOne(
    'SELECT COUNT(*) as count FROM Tarefa WHERE evento_id = ?',
    [eventoId]
  );
  const pendentes = await queryOne(
    'SELECT COUNT(*) as count FROM Tarefa WHERE evento_id = ? AND concluida = 0',
    [eventoId]
  );
  return {
    total: total?.count || 0,
    pendentes: pendentes?.count || 0,
  };
}

export async function adicionarTarefa({ titulo, prazo, eventoId }) {
  if (!titulo || !titulo.trim()) {
    return { success: false, error: 'Informe o titulo da tarefa.' };
  }
  if (!eventoId) {
    return { success: false, error: 'Evento obrigatorio.' };
  }
  const result = await execute(
    'INSERT INTO Tarefa (titulo, prazo, evento_id) VALUES (?, ?, ?)',
    [titulo.trim(), prazo || null, eventoId]
  );
  return { success: true, tarefaId: result.lastInsertRowId };
}

export async function alternarConcluida(id) {
  await execute(
    'UPDATE Tarefa SET concluida = CASE concluida WHEN 1 THEN 0 ELSE 1 END WHERE id = ?',
    [id]
  );
  return { success: true };
}

export async function removerTarefa(id) {
  await execute('DELETE FROM Tarefa WHERE id = ?', [id]);
  return { success: true };
}
