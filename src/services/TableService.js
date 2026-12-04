import { execute, query, queryOne } from './DbServices.js';

function normalizarCapacidade(capacidade) {
  const valor = Number(capacidade);
  if (!Number.isInteger(valor) || valor <= 0) return null;
  return valor;
}

const TIPOS_MESA = ['livre', 'familia', 'amigos', 'padrinhos'];

function normalizarTipo(tipo) {
  return TIPOS_MESA.includes(tipo) ? tipo : 'livre';
}

export function mesaCompativelComCategoria(tipoMesa, categoriaConvidado) {
  const tipo = normalizarTipo(tipoMesa);
  if (tipo === 'livre') return true;
  if (tipo === 'familia') return categoriaConvidado === 'familia';
  if (tipo === 'amigos') return categoriaConvidado === 'amigos';
  if (tipo === 'padrinhos') {
    return categoriaConvidado === 'padrinho' || categoriaConvidado === 'madrinha';
  }
  return false;
}

export async function calcularOcupacaoMesa(mesaId) {
  const row = await queryOne(
    'SELECT COUNT(*) as ocupacao FROM Convidado WHERE mesa_id = ?',
    [mesaId]
  );
  return row?.ocupacao || 0;
}

export async function listarMesas(eventoId) {
  return query(
    `SELECT
       m.id,
       m.evento_id,
       m.nome,
       m.capacidade,
       COALESCE(m.tipo, 'livre') AS tipo,
       COUNT(c.id) AS ocupacao
     FROM Mesa m
     LEFT JOIN Convidado c ON c.mesa_id = m.id
     WHERE m.evento_id = ?
     GROUP BY m.id, m.evento_id, m.nome, m.capacidade, m.tipo
     ORDER BY m.nome COLLATE NOCASE`,
    [eventoId]
  );
}

export async function getMesaById(id) {
  return queryOne(
    `SELECT
       m.id,
       m.evento_id,
       m.nome,
       m.capacidade,
       COALESCE(m.tipo, 'livre') AS tipo,
       COUNT(c.id) AS ocupacao
     FROM Mesa m
     LEFT JOIN Convidado c ON c.mesa_id = m.id
     WHERE m.id = ?
     GROUP BY m.id, m.evento_id, m.nome, m.capacidade, m.tipo`,
    [id]
  );
}

export async function criarMesa({ eventoId, nome, capacidade, tipo = 'livre' }) {
  const capacidadeNum = normalizarCapacidade(capacidade);
  const tipoMesa = normalizarTipo(tipo);
  if (!eventoId) {
    return { success: false, error: 'Evento obrigatorio.' };
  }
  if (!nome || !nome.trim()) {
    return { success: false, error: 'Informe o nome da mesa.' };
  }
  if (!capacidadeNum) {
    return { success: false, error: 'Informe uma capacidade valida.' };
  }

  const result = await execute(
    'INSERT INTO Mesa (evento_id, nome, capacidade, tipo) VALUES (?, ?, ?, ?)',
    [eventoId, nome.trim(), capacidadeNum, tipoMesa]
  );
  return { success: true, mesaId: result.lastInsertRowId };
}

export async function atualizarMesa(id, { nome, capacidade, tipo = 'livre' }) {
  const capacidadeNum = normalizarCapacidade(capacidade);
  const tipoMesa = normalizarTipo(tipo);
  if (!id) {
    return { success: false, error: 'Mesa obrigatoria.' };
  }
  if (!nome || !nome.trim()) {
    return { success: false, error: 'Informe o nome da mesa.' };
  }
  if (!capacidadeNum) {
    return { success: false, error: 'Informe uma capacidade valida.' };
  }

  const ocupacao = await calcularOcupacaoMesa(id);
  if (capacidadeNum < ocupacao) {
    return {
      success: false,
      error: `A mesa ja possui ${ocupacao} convidado(s) vinculado(s).`,
    };
  }
  if (ocupacao > 0) {
    const convidados = await listarConvidadosPorMesa(id);
    const incompatavel = convidados.find(
      (convidado) => !mesaCompativelComCategoria(tipoMesa, convidado.categoria)
    );
    if (incompatavel) {
      return {
        success: false,
        error: 'A mesa possui convidado(s) incompativeis com este publico.',
      };
    }
  }

  await execute('UPDATE Mesa SET nome = ?, capacidade = ?, tipo = ? WHERE id = ?', [
    nome.trim(),
    capacidadeNum,
    tipoMesa,
    id,
  ]);
  return { success: true };
}

export async function removerMesa(id) {
  const ocupacao = await calcularOcupacaoMesa(id);
  if (ocupacao > 0) {
    return {
      success: false,
      error: 'Remova os convidados desta mesa antes de exclui-la.',
    };
  }
  await execute('DELETE FROM Mesa WHERE id = ?', [id]);
  return { success: true };
}

export async function vincularConvidadoAMesa(convidadoId, mesaId) {
  if (!convidadoId) {
    return { success: false, error: 'Convidado obrigatorio.' };
  }
  if (!mesaId) {
    return removerConvidadoDaMesa(convidadoId);
  }

  const mesa = await getMesaById(mesaId);
  if (!mesa) {
    return { success: false, error: 'Mesa nao encontrada.' };
  }

  const convidado = await queryOne(
    'SELECT id, evento_id, mesa_id, categoria FROM Convidado WHERE id = ?',
    [convidadoId]
  );
  if (!convidado) {
    return { success: false, error: 'Convidado nao encontrado.' };
  }
  if (convidado.evento_id !== mesa.evento_id) {
    return { success: false, error: 'Mesa nao pertence ao evento deste convidado.' };
  }
  if (convidado.mesa_id === mesaId) {
    return { success: true };
  }
  if ((mesa.ocupacao || 0) >= mesa.capacidade) {
    return { success: false, error: 'A mesa selecionada ja esta cheia.' };
  }
  if (!mesaCompativelComCategoria(mesa.tipo, convidado.categoria)) {
    return { success: false, error: 'Esta mesa nao esta disponivel para a categoria do convidado.' };
  }

  await execute('UPDATE Convidado SET mesa_id = ? WHERE id = ?', [
    mesaId,
    convidadoId,
  ]);
  return { success: true };
}

export async function removerConvidadoDaMesa(convidadoId) {
  if (!convidadoId) {
    return { success: false, error: 'Convidado obrigatorio.' };
  }
  await execute('UPDATE Convidado SET mesa_id = NULL WHERE id = ?', [
    convidadoId,
  ]);
  return { success: true };
}

export async function listarConvidadosPorMesa(mesaId) {
  return query(
    `SELECT id, nome, telefone, categoria, statusRSVP, evento_id, usuario_id, codigoConvite, mesa_id
     FROM Convidado
     WHERE mesa_id = ?
     ORDER BY nome COLLATE NOCASE`,
    [mesaId]
  );
}

export async function listarMesasDisponiveisParaConvidado(convidadoId) {
  const convidado = await queryOne(
    'SELECT id, evento_id, categoria, mesa_id FROM Convidado WHERE id = ?',
    [convidadoId]
  );
  if (!convidado) return [];

  const mesas = await listarMesas(convidado.evento_id);
  return mesas.filter((mesa) => {
    const ehMesaAtual = mesa.id === convidado.mesa_id;
    const temVaga = (mesa.ocupacao || 0) < mesa.capacidade || ehMesaAtual;
    return temVaga && mesaCompativelComCategoria(mesa.tipo, convidado.categoria);
  });
}

export async function contarMesasComConvidados(eventoId) {
  const row = await queryOne(
    `SELECT COUNT(*) AS count
     FROM (
       SELECT m.id
       FROM Mesa m
       INNER JOIN Convidado c ON c.mesa_id = m.id
       WHERE m.evento_id = ?
       GROUP BY m.id
     )`,
    [eventoId]
  );
  return row?.count || 0;
}
