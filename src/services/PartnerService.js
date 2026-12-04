import { execute, query, queryOne } from './DbServices.js';

export async function getParceiroId(usuarioId) {
  if (!usuarioId) return null;
  const row = await queryOne(
    `SELECT parceiro_id AS id FROM Noivos WHERE usuario_id = ?
     UNION
     SELECT usuario_id AS id FROM Noivos WHERE parceiro_id = ?
     LIMIT 1`,
    [usuarioId, usuarioId]
  );
  return row?.id || null;
}

export async function getParceiro(usuarioId) {
  const id = await getParceiroId(usuarioId);
  if (!id) return null;
  return queryOne(
    'SELECT id, nome, email, tipo FROM Usuario WHERE id = ?',
    [id]
  );
}

export async function getIdsCompartilhados(usuarioId) {
  const parceiroId = await getParceiroId(usuarioId);
  return parceiroId ? [usuarioId, parceiroId] : [usuarioId];
}

export async function vincularParceiro(usuarioId, parceiroEmail) {
  if (!usuarioId || !parceiroEmail || !parceiroEmail.trim()) {
    return { success: false, error: 'Informe o e-mail do parceiro.' };
  }
  const parceiro = await queryOne(
    'SELECT id, nome, tipo FROM Usuario WHERE email = ?',
    [parceiroEmail.trim().toLowerCase()]
  );
  if (!parceiro) {
    return { success: false, error: 'Nenhum usuario com esse e-mail.' };
  }
  if (parceiro.id === usuarioId) {
    return { success: false, error: 'Voce nao pode se vincular a si mesmo.' };
  }
  if (parceiro.tipo === 'CONVIDADO') {
    return {
      success: false,
      error: 'Parceiro precisa estar cadastrado como Noivo ou Noiva.',
    };
  }

  const jaVinculado = await getParceiroId(usuarioId);
  if (jaVinculado) {
    return { success: false, error: 'Voce ja tem um parceiro vinculado.' };
  }
  const parceiroJaVinculado = await getParceiroId(parceiro.id);
  if (parceiroJaVinculado) {
    return {
      success: false,
      error: 'Esse parceiro ja esta vinculado a outra conta.',
    };
  }

  await execute(
    'INSERT INTO Noivos (usuario_id, parceiro_id) VALUES (?, ?)',
    [usuarioId, parceiro.id]
  );
  return { success: true, parceiro };
}

export async function desvincularParceiro(usuarioId) {
  await execute(
    'DELETE FROM Noivos WHERE usuario_id = ? OR parceiro_id = ?',
    [usuarioId, usuarioId]
  );
  return { success: true };
}
