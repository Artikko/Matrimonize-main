import * as Crypto from 'expo-crypto';
import { execute, queryOne } from './DbServices.js';
import { vincularPorCodigo } from './GuestService.js';

const SALT = 'matrimonize_salt';

export async function hashPassword(senha) {
  return Crypto.digestStringAsync(
    Crypto.CryptoDigestAlgorithm.SHA256,
    `${SALT}:${senha}`
  );
}

export async function cadastrar({
  nome,
  email,
  senha,
  tipo,
  plano = 'free',
  codigoConvite,
}) {
  if (!nome || !email || !senha || !tipo) {
    return { success: false, error: 'Preencha todos os campos.' };
  }

  const existente = await queryOne(
    'SELECT id FROM Usuario WHERE email = ?',
    [email.trim().toLowerCase()]
  );
  if (existente) {
    return { success: false, error: 'E-mail ja cadastrado.' };
  }

  // Se for CONVIDADO com codigo, validar antes de criar a conta
  let convidadoExistente = null;
  if (tipo === 'CONVIDADO' && codigoConvite && codigoConvite.trim()) {
    const codigoNorm = codigoConvite.trim().toUpperCase();
    convidadoExistente = await queryOne(
      'SELECT id, usuario_id FROM Convidado WHERE codigoConvite = ?',
      [codigoNorm]
    );
    if (!convidadoExistente) {
      return { success: false, error: 'Codigo de convite invalido.' };
    }
    if (convidadoExistente.usuario_id) {
      return {
        success: false,
        error: 'Esse convite ja foi vinculado a outra conta.',
      };
    }
  }

  const senhaHash = await hashPassword(senha);

  try {
    const result = await execute(
      'INSERT INTO Usuario (nome, email, senha, tipo, plano) VALUES (?, ?, ?, ?, ?)',
      [nome.trim(), email.trim().toLowerCase(), senhaHash, tipo, plano]
    );
    const userId = result.lastInsertRowId;

    if (convidadoExistente) {
      await vincularPorCodigo(codigoConvite.trim().toUpperCase(), userId);
    }

    return { success: true, userId, vinculado: !!convidadoExistente };
  } catch (e) {
    return { success: false, error: 'Nao foi possivel criar a conta.' };
  }
}

export async function login(email, senha) {
  if (!email || !senha) {
    return { success: false, error: 'Informe email e senha.' };
  }

  const senhaHash = await hashPassword(senha);
  const user = await queryOne(
    'SELECT id, nome, email, tipo, plano FROM Usuario WHERE email = ? AND senha = ?',
    [email.trim().toLowerCase(), senhaHash]
  );

  if (!user) {
    return { success: false, error: 'E-mail ou senha incorretos.' };
  }
  return { success: true, user };
}

const CODIGO_VALIDADE_MS = 15 * 60 * 1000;

function gerarCodigo() {
  return String(Math.floor(100000 + Math.random() * 900000));
}

export async function solicitarRecuperacao(email) {
  if (!email || !email.trim()) {
    return { success: false, error: 'Informe seu e-mail.' };
  }
  const emailNorm = email.trim().toLowerCase();
  const usuario = await queryOne(
    'SELECT id FROM Usuario WHERE email = ?',
    [emailNorm]
  );
  if (!usuario) {
    return { success: false, error: 'E-mail nao encontrado.' };
  }
  const codigo = gerarCodigo();
  const expira = new Date(Date.now() + CODIGO_VALIDADE_MS).toISOString();
  await execute(
    'UPDATE Usuario SET codigoRecuperacao = ?, codigoExpiraEm = ? WHERE id = ?',
    [codigo, expira, usuario.id]
  );
  // Sem backend: codigo e exposto pra UI mostrar (ver doc plans/RF-004).
  return { success: true, codigoMock: codigo };
}

export async function validarCodigo(email, codigo) {
  if (!email || !codigo) {
    return { success: false, error: 'Informe e-mail e codigo.' };
  }
  const usuario = await queryOne(
    'SELECT id, codigoRecuperacao, codigoExpiraEm FROM Usuario WHERE email = ?',
    [email.trim().toLowerCase()]
  );
  if (!usuario || !usuario.codigoRecuperacao) {
    return { success: false, error: 'Codigo invalido ou expirado.' };
  }
  if (usuario.codigoRecuperacao !== String(codigo).trim()) {
    return { success: false, error: 'Codigo invalido ou expirado.' };
  }
  const expira = Date.parse(usuario.codigoExpiraEm || '');
  if (!expira || expira < Date.now()) {
    return { success: false, error: 'Codigo invalido ou expirado.' };
  }
  return { success: true };
}

export async function updatePerfil(id, { nome, email }) {
  if (!nome || !email) return { success: false, error: 'Nome e email obrigatorios.' };
  const emailNorm = email.trim().toLowerCase();
  const existe = await queryOne('SELECT id FROM Usuario WHERE email = ? AND id != ?', [emailNorm, id]);
  if (existe) return { success: false, error: 'Este e-mail ja esta em uso.' };

  await execute('UPDATE Usuario SET nome = ?, email = ? WHERE id = ?', [nome.trim(), emailNorm, id]);
  return { success: true };
}

export async function updatePlano(id, plano) {
  const planosValidos = ['free', 'premium'];
  if (!planosValidos.includes(plano)) return { success: false, error: 'Plano inválido.' };
  try {
    await execute('UPDATE Usuario SET plano = ? WHERE id = ?', [plano, id]);
    const user = await queryOne('SELECT id, nome, email, tipo, plano FROM Usuario WHERE id = ?', [id]);
    return { success: true, user };
  } catch (e) {
    return { success: false, error: 'Não foi possível alterar o plano.' };
  }
}

export async function alterarSenha(id, senhaAtual, novaSenha) {
  if (!novaSenha || novaSenha.length < 6) return { success: false, error: 'Nova senha deve ter 6+ caracteres.' };
  const hashAtual = await hashPassword(senhaAtual);
  const user = await queryOne('SELECT id FROM Usuario WHERE id = ? AND senha = ?', [id, hashAtual]);
  if (!user) return { success: false, error: 'Senha atual incorreta.' };

  const novaHash = await hashPassword(novaSenha);
  await execute('UPDATE Usuario SET senha = ? WHERE id = ?', [novaHash, id]);
  return { success: true };
}

export async function excluirConta(id) {
  // SQLite handles cascade if foreign keys are ON, but we should be careful.
  // In our DbServices, we set PRAGMA foreign_keys = ON.
  await execute('DELETE FROM Usuario WHERE id = ?', [id]);
  return { success: true };
}
export async function redefinirSenha(email, codigo, novaSenha) {
  if (!email || !codigo || !novaSenha) {
    return { success: false, error: 'Preencha todos os campos.' };
  }

  if (novaSenha.length < 6) {
    return { success: false, error: 'A nova senha deve ter pelo menos 6 caracteres.' };
  }

  // 1. Validar o código e a expiração antes de permitir a troca
  const validacao = await validarCodigo(email, codigo);
  if (!validacao.success) {
    // Retorna o exato erro de "Código inválido ou expirado" que já tratamos
    return validacao; 
  }

  try {
    const emailNorm = email.trim().toLowerCase();
    
    // 2. Gerar o hash da nova senha usando o padrão do app
    const novaSenhaHash = await hashPassword(novaSenha);

    // 3. Atualizar a senha e LIMPAR os campos de recuperação por segurança
    await execute(
      `UPDATE Usuario 
       SET senha = ?, codigoRecuperacao = NULL, codigoExpiraEm = NULL 
       WHERE email = ?`,
      [novaSenhaHash, emailNorm]
    );

    return { success: true };
  } catch (e) {
    return { success: false, error: 'Não foi possível redefinir a senha. Tente novamente.' };
  }
}
