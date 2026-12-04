import { execute, query, queryOne } from './DbServices.js';
import { notificarCasal } from './NotificationService.js';
import { getMesaById } from './TableService.js';

export async function listarConvidados(eventoId) {
  return query(
    `SELECT
       c.id,
       c.nome,
       c.telefone,
       c.categoria,
       c.statusRSVP,
       c.evento_id,
       c.usuario_id,
       c.codigoConvite,
       c.mesa_id,
       m.nome AS mesaNome,
       m.capacidade AS mesaCapacidade
     FROM Convidado c
     LEFT JOIN Mesa m ON m.id = c.mesa_id
     WHERE c.evento_id = ?
     ORDER BY c.categoria, c.nome`,
    [eventoId]
  );
}

export async function contarConvidados(eventoId) {
  const total = await queryOne(
    'SELECT COUNT(*) as count FROM Convidado WHERE evento_id = ?',
    [eventoId]
  );
  const confirmados = await queryOne(
    "SELECT COUNT(*) as count FROM Convidado WHERE evento_id = ? AND statusRSVP = 'confirmado'",
    [eventoId]
  );
  const pendentes = await queryOne(
    "SELECT COUNT(*) as count FROM Convidado WHERE evento_id = ? AND statusRSVP = 'pendente'",
    [eventoId]
  );
  const recusados = await queryOne(
    "SELECT COUNT(*) as count FROM Convidado WHERE evento_id = ? AND statusRSVP = 'recusado'",
    [eventoId]
  );
  return {
    total: total?.count || 0,
    confirmados: confirmados?.count || 0,
    pendentes: pendentes?.count || 0,
    recusados: recusados?.count || 0,
  };
}

function gerarCodigoConvite() {
  // 6 caracteres alfanumericos sem ambiguos (sem 0/O/1/I/L)
  const pool = 'ABCDEFGHJKMNPQRSTUVWXYZ23456789';
  let codigo = '';
  for (let i = 0; i < 6; i += 1) {
    codigo += pool.charAt(Math.floor(Math.random() * pool.length));
  }
  return codigo;
}

async function gerarCodigoUnico() {
  for (let tentativa = 0; tentativa < 10; tentativa += 1) {
    const codigo = gerarCodigoConvite();
    const existente = await queryOne(
      'SELECT id FROM Convidado WHERE codigoConvite = ?',
      [codigo]
    );
    if (!existente) return codigo;
  }
  // fallback improvavel
  return `${Date.now().toString(36).toUpperCase()}${gerarCodigoConvite()}`;
}

export async function adicionarConvidado({
  nome,
  telefone,
  categoria = 'familia',
  eventoId,
  mesaId = null,
}) {
  if (!nome || !eventoId) {
    return { success: false, error: 'Nome e evento sao obrigatorios.' };
  }

  // Validar limite do plano free (RF-003)
  const evento = await queryOne('SELECT usuario_id FROM Evento WHERE id = ?', [eventoId]);
  if (evento) {
    const usuario = await queryOne('SELECT plano FROM Usuario WHERE id = ?', [evento.usuario_id]);
    if (usuario && usuario.plano === 'free') {
      const { total } = await contarConvidados(eventoId);
      if (total >= 50) {
        return {
          success: false,
          error: 'Limite de 50 convidados atingido no plano gratuito. Faça o upgrade para Premium!',
        };
      }
    }
  }

  let mesaSelecionada = null;
  if (mesaId) {
    mesaSelecionada = await getMesaById(mesaId);
    if (!mesaSelecionada || mesaSelecionada.evento_id !== eventoId) {
      return { success: false, error: 'Mesa nao encontrada para este evento.' };
    }
    if ((mesaSelecionada.ocupacao || 0) >= mesaSelecionada.capacidade) {
      return { success: false, error: 'A mesa selecionada ja esta cheia.' };
    }
  }

  const codigoConvite = await gerarCodigoUnico();
  const result = await execute(
    'INSERT INTO Convidado (nome, telefone, categoria, evento_id, codigoConvite, mesa_id) VALUES (?, ?, ?, ?, ?, ?)',
    [nome.trim(), telefone || null, categoria, eventoId, codigoConvite, mesaId || null]
  );
  return { success: true, convidadoId: result.lastInsertRowId, codigoConvite };
}

export async function vincularPorCodigo(codigo, usuarioId) {
  if (!codigo || !usuarioId) {
    return { success: false, error: 'Informe o codigo do convite.' };
  }
  const codigoNormalizado = String(codigo).trim().toUpperCase();
  const convidado = await queryOne(
    'SELECT id, nome, usuario_id FROM Convidado WHERE codigoConvite = ?',
    [codigoNormalizado]
  );
  if (!convidado) {
    return { success: false, error: 'Codigo de convite invalido.' };
  }
  if (convidado.usuario_id && convidado.usuario_id !== usuarioId) {
    return {
      success: false,
      error: 'Esse convite ja foi vinculado a outra conta.',
    };
  }
  if (!convidado.usuario_id) {
    await execute(
      'UPDATE Convidado SET usuario_id = ? WHERE id = ?',
      [usuarioId, convidado.id]
    );
  }
  return { success: true, convidadoId: convidado.id, nome: convidado.nome };
}

export async function atualizarStatusRSVP(id, statusRSVP) {
  await execute('UPDATE Convidado SET statusRSVP = ? WHERE id = ?', [
    statusRSVP,
    id,
  ]);
  return { success: true };
}

export async function atualizarConvidado(id, { nome, telefone, categoria }) {
  if (!nome || !nome.trim()) {
    return { success: false, error: 'Informe o nome do convidado.' };
  }
  await execute(
    'UPDATE Convidado SET nome = ?, telefone = ?, categoria = ? WHERE id = ?',
    [nome.trim(), telefone || null, categoria, id]
  );
  return { success: true };
}

export async function removerConvidado(id) {
  await execute('DELETE FROM Convidado WHERE id = ?', [id]);
  return { success: true };
}

export async function listarEventosDoConvidado(usuarioId) {
  return query(
    `SELECT
       e.id, e.nome, e.data, e.orcamentoTotal,
       c.id AS convidadoId, c.statusRSVP, c.categoria
     FROM Convidado c
     INNER JOIN Evento e ON e.id = c.evento_id
     WHERE c.usuario_id = ?
     ORDER BY e.data IS NULL, e.data ASC`,
    [usuarioId]
  );
}

export async function listarConvidadosNaoVinculados(eventoId) {
  return query(
    `SELECT id, nome, telefone, categoria, statusRSVP
     FROM Convidado
     WHERE evento_id = ? AND usuario_id IS NULL
     ORDER BY nome`,
    [eventoId]
  );
}

export async function vincularConvidado(convidadoId, usuarioId) {
  if (!convidadoId || !usuarioId) {
    return { success: false, error: 'Convidado e usuario obrigatorios.' };
  }
  const ja = await queryOne(
    'SELECT id FROM Convidado WHERE id = ? AND (usuario_id IS NULL OR usuario_id = ?)',
    [convidadoId, usuarioId]
  );
  if (!ja) {
    return { success: false, error: 'Este convite ja foi vinculado a outra conta.' };
  }
  await execute('UPDATE Convidado SET usuario_id = ? WHERE id = ?', [
    usuarioId,
    convidadoId,
  ]);
  return { success: true };
}

export async function getConvidadoById(id) {
  return queryOne(
    `SELECT
       c.*,
       m.nome AS mesaNome,
       m.capacidade AS mesaCapacidade,
       COALESCE(m.tipo, 'livre') AS mesaTipo
     FROM Convidado c
     LEFT JOIN Mesa m ON m.id = c.mesa_id
     WHERE c.id = ?`,
    [id]
  );
}

async function notificarMudancaRSVP(convidadoId, status) {
  const info = await queryOne(
    `SELECT c.nome AS convidadoNome, e.usuario_id, e.nome AS eventoNome
     FROM Convidado c
     INNER JOIN Evento e ON e.id = c.evento_id
     WHERE c.id = ?`,
    [convidadoId]
  );
  if (!info) return;
  const verbo = status === 'confirmado' ? 'confirmou' : 'recusou';
  const mensagem = `${info.convidadoNome} ${verbo} presença em ${info.eventoNome}.`;
  await notificarCasal(info.usuario_id, mensagem, `rsvp_${status}`);
}

export async function confirmarPresenca(id) {
  const r = await atualizarStatusRSVP(id, 'confirmado');
  await notificarMudancaRSVP(id, 'confirmado');
  return r;
}

export async function recusarPresenca(id) {
  const r = await atualizarStatusRSVP(id, 'recusado');
  await notificarMudancaRSVP(id, 'recusado');
  return r;
}
