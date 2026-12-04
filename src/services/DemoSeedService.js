import { execute, initDatabase, query, queryOne } from './DbServices.js';
import { hashPassword } from './AuthService.js';

const DEMO_PASSWORD = '123456';
const DEMO_ORG_EMAIL = 'org@matrimonize.com';
const DEMO_GUEST_EMAIL = 'convidado@matrimonize.com';
const DEMO_EVENT_NAME = 'Casamento Ana e Joao';
const DEMO_INVITE_CODE = 'DEMO123';

async function insertUser({ nome, email, senha, tipo, plano }) {
  const senhaHash = await hashPassword(senha);
  const result = await execute(
    'INSERT INTO Usuario (nome, email, senha, tipo, plano) VALUES (?, ?, ?, ?, ?)',
    [nome, email, senhaHash, tipo, plano]
  );
  return result.lastInsertRowId;
}

async function getDemoEventIds() {
  const rows = await query(
    `SELECT DISTINCT e.id
     FROM Evento e
     LEFT JOIN Usuario u ON u.id = e.usuario_id
     LEFT JOIN Convidado c ON c.evento_id = e.id
     WHERE e.nome = ?
        OR u.email IN (?, ?)
        OR c.codigoConvite = ?`,
    [DEMO_EVENT_NAME, DEMO_ORG_EMAIL, DEMO_GUEST_EMAIL, DEMO_INVITE_CODE]
  );
  return rows.map((row) => row.id);
}

async function deleteByEventIds(tableName, eventIds) {
  for (const eventoId of eventIds) {
    await execute(`DELETE FROM ${tableName} WHERE evento_id = ?`, [eventoId]);
  }
}

export async function clearDemoData() {
  await initDatabase();

  const eventIds = await getDemoEventIds();
  const demoUsers = await query(
    'SELECT id FROM Usuario WHERE email IN (?, ?)',
    [DEMO_ORG_EMAIL, DEMO_GUEST_EMAIL]
  );
  const demoUserIds = demoUsers.map((row) => row.id);

  for (const userId of demoUserIds) {
    await execute('DELETE FROM Notificacao WHERE usuario_id = ?', [userId]);
    await execute('DELETE FROM MetodoPagamento WHERE usuario_id = ?', [userId]);
    await execute('DELETE FROM Noivos WHERE usuario_id = ? OR parceiro_id = ?', [
      userId,
      userId,
    ]);
  }

  await deleteByEventIds('Despesa', eventIds);
  await deleteByEventIds('Tarefa', eventIds);
  await deleteByEventIds('GuiaTraje', eventIds);
  await deleteByEventIds('PaletaCores', eventIds);
  await deleteByEventIds('Convidado', eventIds);
  await deleteByEventIds('Mesa', eventIds);

  for (const eventoId of eventIds) {
    await execute('DELETE FROM Evento WHERE id = ?', [eventoId]);
  }

  await execute('DELETE FROM Usuario WHERE email IN (?, ?)', [
    DEMO_ORG_EMAIL,
    DEMO_GUEST_EMAIL,
  ]);

  return { success: true, eventosRemovidos: eventIds.length };
}

export async function seedDemoData() {
  await initDatabase();
  await clearDemoData();

  const organizadorId = await insertUser({
    nome: 'Hugo Organizador',
    email: DEMO_ORG_EMAIL,
    senha: DEMO_PASSWORD,
    tipo: 'NOIVO',
    plano: 'premium',
  });

  const convidadoUsuarioId = await insertUser({
    nome: 'Pedro Convidado',
    email: DEMO_GUEST_EMAIL,
    senha: DEMO_PASSWORD,
    tipo: 'CONVIDADO',
    plano: 'free',
  });

  const eventoResult = await execute(
    'INSERT INTO Evento (nome, data, orcamentoTotal, usuario_id) VALUES (?, ?, ?, ?)',
    [DEMO_EVENT_NAME, '20/12/2026', 10000, organizadorId]
  );
  const eventoId = eventoResult.lastInsertRowId;

  const mesaFamilia = await execute(
    'INSERT INTO Mesa (evento_id, nome, capacidade, tipo) VALUES (?, ?, ?, ?)',
    [eventoId, 'Mesa Família', 4, 'familia']
  );
  const mesaAmigos = await execute(
    'INSERT INTO Mesa (evento_id, nome, capacidade, tipo) VALUES (?, ?, ?, ?)',
    [eventoId, 'Mesa Amigos', 2, 'amigos']
  );
  const mesaPadrinhos = await execute(
    'INSERT INTO Mesa (evento_id, nome, capacidade, tipo) VALUES (?, ?, ?, ?)',
    [eventoId, 'Mesa Padrinhos', 2, 'padrinhos']
  );
  const mesaLivre = await execute(
    'INSERT INTO Mesa (evento_id, nome, capacidade, tipo) VALUES (?, ?, ?, ?)',
    [eventoId, 'Mesa Livre', 1, 'livre']
  );

  const convidados = [
    ['Maria Família', null, 'familia', 'pendente', eventoId, null, 'DEMOF1', null],
    ['Carlos Família', null, 'familia', 'confirmado', eventoId, null, 'DEMOF2', mesaFamilia.lastInsertRowId],
    ['Pedro Amigo', null, 'amigos', 'confirmado', eventoId, convidadoUsuarioId, DEMO_INVITE_CODE, mesaAmigos.lastInsertRowId],
    ['Lucas Padrinho', null, 'padrinho', 'confirmado', eventoId, null, 'DEMOP1', mesaPadrinhos.lastInsertRowId],
    ['Julia Madrinha', null, 'madrinha', 'confirmado', eventoId, null, 'DEMOM1', mesaPadrinhos.lastInsertRowId],
    ['Convidado Livre', null, 'amigos', 'confirmado', eventoId, null, 'DEMOL1', mesaLivre.lastInsertRowId],
  ];

  for (const convidado of convidados) {
    await execute(
      `INSERT INTO Convidado
       (nome, telefone, categoria, statusRSVP, evento_id, usuario_id, codigoConvite, mesa_id)
       VALUES (?, ?, ?, ?, ?, ?, ?, ?)`,
      convidado
    );
  }

  await execute(
    'INSERT INTO Tarefa (titulo, concluida, prazo, evento_id) VALUES (?, ?, ?, ?)',
    ['Confirmar buffet', 0, null, eventoId]
  );
  await execute(
    'INSERT INTO Tarefa (titulo, concluida, prazo, evento_id) VALUES (?, ?, ?, ?)',
    ['Enviar convites', 0, null, eventoId]
  );
  await execute(
    'INSERT INTO Tarefa (titulo, concluida, prazo, evento_id) VALUES (?, ?, ?, ?)',
    ['Reservar salão', 1, null, eventoId]
  );

  await execute(
    'INSERT INTO Despesa (descricao, valorPrevisto, valorPago, categoria, data, evento_id) VALUES (?, ?, ?, ?, ?, ?)',
    ['Buffet', 5000, 5000, 'Alimentação', null, eventoId]
  );
  await execute(
    'INSERT INTO Despesa (descricao, valorPrevisto, valorPago, categoria, data, evento_id) VALUES (?, ?, ?, ?, ?, ?)',
    ['Decoração', 3000, 3000, 'Decoração', null, eventoId]
  );

  const cores = [
    ['#5B1E82', 'Roxo'],
    ['#FFFFFF', 'Branco'],
    ['#D4AF37', 'Dourado'],
  ];
  for (const cor of cores) {
    await execute(
      'INSERT INTO PaletaCores (corHex, corPantone, evento_id) VALUES (?, ?, ?)',
      [cor[0], cor[1], eventoId]
    );
  }

  await execute(
    'INSERT INTO GuiaTraje (descricao, referenciaVisual, evento_id) VALUES (?, ?, ?)',
    ['Esporte fino / social', null, eventoId]
  );

  const evento = await queryOne('SELECT * FROM Evento WHERE id = ?', [eventoId]);
  return {
    success: true,
    organizadorId,
    convidadoUsuarioId,
    eventoId,
    codigoConvite: DEMO_INVITE_CODE,
    evento,
  };
}

