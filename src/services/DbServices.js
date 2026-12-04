import * as SQLite from 'expo-sqlite';

let dbInstance = null;

export async function getDatabase() {
  if (dbInstance) return dbInstance;
  dbInstance = await SQLite.openDatabaseAsync('matrimonize.db');
  await dbInstance.execAsync('PRAGMA foreign_keys = ON;');
  return dbInstance;
}

async function ensureColumn(db, tabela, coluna, ddl) {
  try {
    await db.execAsync(`ALTER TABLE ${tabela} ADD COLUMN ${coluna} ${ddl};`);
  } catch (e) {
    // Coluna ja existe — ignorar
  }
}

export async function initDatabase() {
  const db = await getDatabase();

  await db.execAsync(`
    CREATE TABLE IF NOT EXISTS Usuario (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      nome TEXT NOT NULL,
      email TEXT NOT NULL UNIQUE,
      senha TEXT NOT NULL,
      tipo TEXT NOT NULL CHECK (tipo IN ('NOIVO', 'NOIVA', 'CONVIDADO')),
      plano TEXT NOT NULL DEFAULT 'free' CHECK (plano IN ('free', 'premium'))
    );

    CREATE TABLE IF NOT EXISTS Evento (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      nome TEXT NOT NULL,
      data TEXT,
      orcamentoTotal REAL DEFAULT 0,
      usuario_id INTEGER NOT NULL,
      FOREIGN KEY (usuario_id) REFERENCES Usuario(id)
    );

    CREATE TABLE IF NOT EXISTS Convidado (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      usuario_id INTEGER,
      nome TEXT NOT NULL,
      telefone TEXT,
      categoria TEXT NOT NULL DEFAULT 'familia' CHECK (categoria IN ('familia', 'padrinho', 'madrinha', 'amigos')),
      statusRSVP TEXT NOT NULL DEFAULT 'pendente' CHECK (statusRSVP IN ('confirmado', 'pendente', 'recusado')),
      evento_id INTEGER NOT NULL,
      mesa_id INTEGER,
      FOREIGN KEY (usuario_id) REFERENCES Usuario(id),
      FOREIGN KEY (evento_id) REFERENCES Evento(id),
      FOREIGN KEY (mesa_id) REFERENCES Mesa(id)
    );

    CREATE TABLE IF NOT EXISTS Mesa (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      evento_id INTEGER NOT NULL,
      nome TEXT NOT NULL,
      capacidade INTEGER NOT NULL,
      tipo TEXT NOT NULL DEFAULT 'livre' CHECK (tipo IN ('livre', 'familia', 'amigos', 'padrinhos')),
      FOREIGN KEY (evento_id) REFERENCES Evento(id)
    );

    CREATE TABLE IF NOT EXISTS Despesa (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      descricao TEXT NOT NULL,
      valorPrevisto REAL DEFAULT 0,
      valorPago REAL DEFAULT 0,
      categoria TEXT,
      data TEXT,
      evento_id INTEGER NOT NULL,
      FOREIGN KEY (evento_id) REFERENCES Evento(id)
    );

    CREATE TABLE IF NOT EXISTS GuiaTraje (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      descricao TEXT,
      referenciaVisual TEXT,
      evento_id INTEGER NOT NULL,
      FOREIGN KEY (evento_id) REFERENCES Evento(id)
    );

    CREATE TABLE IF NOT EXISTS PaletaCores (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      corHex TEXT,
      corPantone TEXT,
      evento_id INTEGER NOT NULL,
      FOREIGN KEY (evento_id) REFERENCES Evento(id)
    );

    CREATE TABLE IF NOT EXISTS Notificacao (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      mensagem TEXT,
      dataEnvio TEXT,
      tipo TEXT,
      usuario_id INTEGER,
      FOREIGN KEY (usuario_id) REFERENCES Usuario(id)
    );

    CREATE TABLE IF NOT EXISTS MetodoPagamento (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      usuario_id INTEGER NOT NULL,
      bandeira TEXT,
      numero TEXT,
      validade TEXT,
      cvv TEXT,
      cpfTitular TEXT,
      criadoEm TEXT DEFAULT (datetime('now')),
      FOREIGN KEY (usuario_id) REFERENCES Usuario(id)
    );

    CREATE TABLE IF NOT EXISTS Tarefa (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      titulo TEXT NOT NULL,
      concluida INTEGER NOT NULL DEFAULT 0 CHECK (concluida IN (0, 1)),
      prazo TEXT,
      evento_id INTEGER NOT NULL,
      FOREIGN KEY (evento_id) REFERENCES Evento(id)
    );

    CREATE TABLE IF NOT EXISTS Noivos (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      usuario_id INTEGER NOT NULL,
      parceiro_id INTEGER NOT NULL,
      FOREIGN KEY (usuario_id) REFERENCES Usuario(id),
      FOREIGN KEY (parceiro_id) REFERENCES Usuario(id),
      UNIQUE (usuario_id, parceiro_id)
    );
  `);

  // Migracoes incrementais (idempotentes)
  await ensureColumn(db, 'Usuario', 'codigoRecuperacao', 'TEXT');
  await ensureColumn(db, 'Usuario', 'codigoExpiraEm', 'TEXT');
  await ensureColumn(db, 'Notificacao', 'lida', 'INTEGER NOT NULL DEFAULT 0');
  await ensureColumn(db, 'Convidado', 'codigoConvite', 'TEXT');
  await ensureColumn(db, 'Convidado', 'mesa_id', 'INTEGER REFERENCES Mesa(id)');
  await migrateSchema(db);
  await ensureColumn(db, 'Convidado', 'codigoConvite', 'TEXT');
  await ensureColumn(db, 'Convidado', 'mesa_id', 'INTEGER REFERENCES Mesa(id)');
  await ensureColumn(db, 'Mesa', 'tipo', "TEXT NOT NULL DEFAULT 'livre'");
  await db.execAsync(`
    UPDATE Mesa
       SET tipo = 'livre'
     WHERE tipo IS NULL
        OR tipo NOT IN ('livre', 'familia', 'amigos', 'padrinhos');
  `);
}

async function migrateSchema(db) {
  const versionRow = await db.getFirstAsync('PRAGMA user_version');
  const current = versionRow?.user_version || 0;

  if (current < 1) {
    // v1: Convidado.categoria passa a aceitar padrinho/madrinha (substitui o legacy 'padrinhos').
    // SQLite nao suporta alterar CHECK in-place, entao rebuild + copia com mapeamento.
    const convidadoCols = await db.getAllAsync('PRAGMA table_info(Convidado)');
    const convidadoColNames = convidadoCols.map((col) => col.name);
    const temCodigoConvite = convidadoColNames.includes('codigoConvite');
    const temMesaId = convidadoColNames.includes('mesa_id');
    await db.execAsync(`
      CREATE TABLE Convidado_v1 (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        usuario_id INTEGER,
        nome TEXT NOT NULL,
        telefone TEXT,
        categoria TEXT NOT NULL DEFAULT 'familia' CHECK (categoria IN ('familia', 'padrinho', 'madrinha', 'amigos')),
        statusRSVP TEXT NOT NULL DEFAULT 'pendente' CHECK (statusRSVP IN ('confirmado', 'pendente', 'recusado')),
        evento_id INTEGER NOT NULL,
        codigoConvite TEXT,
        mesa_id INTEGER,
        FOREIGN KEY (usuario_id) REFERENCES Usuario(id),
        FOREIGN KEY (evento_id) REFERENCES Evento(id),
        FOREIGN KEY (mesa_id) REFERENCES Mesa(id)
      );
      INSERT INTO Convidado_v1 (id, usuario_id, nome, telefone, categoria, statusRSVP, evento_id, codigoConvite, mesa_id)
        SELECT id, usuario_id, nome, telefone,
               CASE WHEN categoria = 'padrinhos' THEN 'padrinho' ELSE categoria END,
               statusRSVP, evento_id,
               ${temCodigoConvite ? 'codigoConvite' : 'NULL'},
               ${temMesaId ? 'mesa_id' : 'NULL'}
        FROM Convidado;
      DROP TABLE Convidado;
      ALTER TABLE Convidado_v1 RENAME TO Convidado;
      PRAGMA user_version = 1;
    `);
  }

  if (current < 2) {
    await ensureColumn(db, 'Usuario', 'codigoRecuperacao', 'TEXT');
    await ensureColumn(db, 'Usuario', 'codigoExpiraEm', 'TEXT');
    await db.execAsync('PRAGMA user_version = 2;');
  }

  if (current < 3) {
    await db.execAsync(`
      CREATE TABLE IF NOT EXISTS Mesa (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        evento_id INTEGER NOT NULL,
        nome TEXT NOT NULL,
        capacidade INTEGER NOT NULL,
        tipo TEXT NOT NULL DEFAULT 'livre' CHECK (tipo IN ('livre', 'familia', 'amigos', 'padrinhos')),
        FOREIGN KEY (evento_id) REFERENCES Evento(id)
      );
      PRAGMA user_version = 3;
    `);
  }
}

export async function query(sql, params = []) {
  const db = await getDatabase();
  return db.getAllAsync(sql, params);
}

export async function queryOne(sql, params = []) {
  const db = await getDatabase();
  return db.getFirstAsync(sql, params);
}

export async function execute(sql, params = []) {
  const db = await getDatabase();
  return db.runAsync(sql, params);
}
