require('dotenv').config();
const express = require('express');
const bcrypt = require('bcrypt');
const sql = require('mssql');
const multer = require('multer');
const path = require('path');

const app = express();
const upload = multer({
  storage: multer.memoryStorage(),
  limits: { fileSize: 5 * 1024 * 1024 },
});

const dbConfig = {
  user: process.env.DB_USER || 'sa',
  password: process.env.DB_PASSWORD || '',
  server: process.env.DB_HOST || 'localhost',
  port: process.env.DB_PORT ? Number(process.env.DB_PORT) : 1433,
  database: process.env.DB_NAME || 'db_xxxx',
  options: {
    encrypt: process.env.DB_ENCRYPT === 'true',
    trustServerCertificate: process.env.DB_TRUST_CERT === 'true' || true,
  },
  pool: {
    max: 10,
    min: 0,
    idleTimeoutMillis: 30000,
  },
};

const pool = new sql.ConnectionPool(dbConfig);
const poolConnect = pool.connect();

app.use(express.static(path.join(__dirname, 'public')));
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

const validateEmail = (email) => {
  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return emailPattern.test(email);
};

app.post('/api/aluno', upload.single('foto'), async (req, res) => {
  try {
    const { nome_completo, usuario_acesso, senha, email_aluno, observacao } = req.body;
    const foto = req.file ? req.file.buffer : null;

    if (!nome_completo || !usuario_acesso || !senha || !email_aluno) {
      return res.status(400).json({ success: false, message: 'Campos obrigatórios faltando.' });
    }

    if (nome_completo.length > 100) {
      return res.status(400).json({ success: false, message: 'Nome completo deve ter no máximo 100 caracteres.' });
    }

    if (usuario_acesso.length > 20) {
      return res.status(400).json({ success: false, message: 'Usuário deve ter no máximo 20 caracteres.' });
    }

    if (senha.length < 8) {
      return res.status(400).json({ success: false, message: 'A senha deve ter pelo menos 8 caracteres.' });
    }

    if (!validateEmail(email_aluno) || email_aluno.length > 255) {
      return res.status(400).json({ success: false, message: 'Email inválido ou muito longo.' });
    }

    if (observacao && observacao.length > 500) {
      return res.status(400).json({ success: false, message: 'Observação deve ter no máximo 500 caracteres.' });
    }

    const senha_hash = await bcrypt.hash(senha, 12);

    await poolConnect;
    const request = pool.request();
    request.input('nome_completo', sql.NVarChar(100), nome_completo);
    request.input('usuario_acesso', sql.NVarChar(20), usuario_acesso);
    request.input('senha_hash', sql.NVarChar(255), senha_hash);
    request.input('email_aluno', sql.NVarChar(255), email_aluno);
    request.input('observacao', sql.NVarChar(500), observacao || null);
    request.input('foto', sql.VarBinary(sql.MAX), foto);

    const query = `INSERT INTO dbo.aluno
      (nome_completo, usuario_acesso, senha_hash, email_aluno, observacao, foto)
      VALUES (@nome_completo, @usuario_acesso, @senha_hash, @email_aluno, @observacao, @foto);`;

    await request.query(query);

    return res.json({ success: true, message: 'Aluno registrado com sucesso.' });
  } catch (error) {
    if (error && error.message && error.message.includes('UNIQUE KEY')) {
      const field = error.message.includes('usuario_acesso') ? 'usuario_acesso' : 'email_aluno';
      return res.status(409).json({ success: false, message: `Valor duplicado para ${field}.` });
    }
    console.error(error);
    return res.status(500).json({ success: false, message: 'Erro interno no servidor.' });
  }
});

const port = process.env.PORT || 3000;
app.listen(port, () => {
  console.log(`Servidor rodando em http://localhost:${port}`);
});
