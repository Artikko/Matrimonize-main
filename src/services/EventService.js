import { execute, query, queryOne } from './DbServices.js';
import { getIdsCompartilhados } from './PartnerService.js';

export async function getEventoByUsuario(usuarioId) {
  const ids = await getIdsCompartilhados(usuarioId);
  const placeholders = ids.map(() => '?').join(', ');
  return queryOne(
    `SELECT * FROM Evento
     WHERE usuario_id IN (${placeholders})
     ORDER BY (usuario_id = ?) DESC, id DESC
     LIMIT 1`,
    [...ids, usuarioId]
  );
}

export async function criarEvento({ nome, data, orcamentoTotal, usuarioId }) {
  if (!nome || !usuarioId) {
    return { success: false, error: 'Nome do evento obrigatorio.' };
  }
  const result = await execute(
    'INSERT INTO Evento (nome, data, orcamentoTotal, usuario_id) VALUES (?, ?, ?, ?)',
    [nome.trim(), data || null, Number(orcamentoTotal) || 0, usuarioId]
  );
  return { success: true, eventoId: result.lastInsertRowId };
}

export async function atualizarEvento(id, { nome, data, orcamentoTotal }) {
  await execute(
    'UPDATE Evento SET nome = ?, data = ?, orcamentoTotal = ? WHERE id = ?',
    [nome, data || null, Number(orcamentoTotal) || 0, id]
  );
  return { success: true };
}

export async function listarEventos() {
  return query('SELECT * FROM Evento ORDER BY id DESC');
}

export async function listarEventosDisponiveis() {
  return query(
    `SELECT e.id, e.nome, e.data, u.nome AS organizador
     FROM Evento e
     INNER JOIN Usuario u ON u.id = e.usuario_id
     ORDER BY e.data IS NULL, e.data ASC`
  );
}

export async function getEventoById(id) {
  return queryOne(
    `SELECT e.*, 
       u.nome AS organizador,
       u.plano AS planoOrganizador
     FROM Evento e
     INNER JOIN Usuario u ON u.id = e.usuario_id
     WHERE e.id = ?`,
    [id]
  );
}

export async function listarPaletaCores(eventoId) {
  return query(
    'SELECT id, corHex, corPantone FROM PaletaCores WHERE evento_id = ? ORDER BY id',
    [eventoId]
  );
}

export async function adicionarCor({ corHex, corPantone, eventoId }) {
  if (!corHex || !eventoId) {
    return { success: false, error: 'Informe a cor e o evento.' };
  }
  const hex = String(corHex).trim().toUpperCase();
  if (!/^#?[0-9A-F]{6}$/.test(hex)) {
    return { success: false, error: 'Hex invalido. Use formato #RRGGBB.' };
  }
  const normalizado = hex.startsWith('#') ? hex : `#${hex}`;
  const result = await execute(
    'INSERT INTO PaletaCores (corHex, corPantone, evento_id) VALUES (?, ?, ?)',
    [normalizado, corPantone || null, eventoId]
  );
  return { success: true, corId: result.lastInsertRowId };
}

export async function removerCor(id) {
  await execute('DELETE FROM PaletaCores WHERE id = ?', [id]);
  return { success: true };
}

export async function listarGuiaTraje(eventoId) {
  return query(
    'SELECT id, descricao, referenciaVisual FROM GuiaTraje WHERE evento_id = ? ORDER BY id',
    [eventoId]
  );
}

export async function adicionarItemTraje({ descricao, referenciaVisual, eventoId }) {
  if (!descricao || !descricao.trim()) {
    return { success: false, error: 'Descreva o item do guia.' };
  }
  if (!eventoId) {
    return { success: false, error: 'Evento obrigatorio.' };
  }
  const result = await execute(
    'INSERT INTO GuiaTraje (descricao, referenciaVisual, evento_id) VALUES (?, ?, ?)',
    [descricao.trim(), referenciaVisual || null, eventoId]
  );
  return { success: true, itemId: result.lastInsertRowId };
}

export async function removerItemTraje(id) {
  await execute('DELETE FROM GuiaTraje WHERE id = ?', [id]);
  return { success: true };
}
