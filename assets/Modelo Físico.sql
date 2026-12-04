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
      CREATE TABLE Usuario_v2 (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        nome TEXT NOT NULL,
        email TEXT NOT NULL UNIQUE,
        senha TEXT NOT NULL,
        tipo TEXT NOT NULL CHECK (tipo IN ('NOIVO', 'NOIVA', 'CONVIDADO')),
        plano TEXT NOT NULL DEFAULT 'free' CHECK (plano IN ('free', 'premium')),
        codigoRecuperacao TEXT,
        codigoExpiraEm TEXT
      );
      CREATE TABLE IF NOT EXISTS Mesa (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        evento_id INTEGER NOT NULL,
        nome TEXT NOT NULL,
        capacidade INTEGER NOT NULL,
        tipo TEXT NOT NULL DEFAULT 'livre' CHECK (tipo IN ('livre', 'familia', 'amigos', 'padrinhos')),
        FOREIGN KEY (evento_id) REFERENCES Evento(id)
      );
