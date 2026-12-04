import { execute, query, queryOne } from './DbServices.js';
import { getParceiroId } from './PartnerService.js';

export async function criarNotificacao({ mensagem, tipo, usuarioId }) {
  if (!mensagem || !usuarioId) {
    return { success: false, error: 'Mensagem e usuario obrigatorios.' };
  }
  await execute(
    'INSERT INTO Notificacao (mensagem, tipo, usuario_id, dataEnvio, lida) VALUES (?, ?, ?, ?, 0)',
    [mensagem, tipo || 'info', usuarioId, new Date().toISOString()]
  );
  return { success: true };
}

export async function notificarCasal(usuarioId, mensagem, tipo) {
  await criarNotificacao({ mensagem, tipo, usuarioId });
  const parceiroId = await getParceiroId(usuarioId);
  if (parceiroId) {
    await criarNotificacao({ mensagem, tipo, usuarioId: parceiroId });
  }
}

export async function listarNotificacoes(usuarioId, limite = 20) {
  return query(
    `SELECT id, mensagem, tipo, dataEnvio, lida
     FROM Notificacao
     WHERE usuario_id = ?
     ORDER BY id DESC
     LIMIT ?`,
    [usuarioId, limite]
  );
}

export async function contarNaoLidas(usuarioId) {
  const row = await queryOne(
    'SELECT COUNT(*) as count FROM Notificacao WHERE usuario_id = ? AND lida = 0',
    [usuarioId]
  );
  return row?.count || 0;
}

export async function marcarTodasLidas(usuarioId) {
  await execute(
    'UPDATE Notificacao SET lida = 1 WHERE usuario_id = ? AND lida = 0',
    [usuarioId]
  );
  return { success: true };
}

export async function removerNotificacao(id) {
  await execute('DELETE FROM Notificacao WHERE id = ?', [id]);
  return { success: true };
}
