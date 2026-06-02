# Prova P2 - Cadastro de Alunos

Sistema em Node.js + HTML para cadastrar alunos usando SQL Server.

## Estrutura

- `server.js`: backend Express + SQL Server + hashing com bcrypt.
- `public/index.html`: formulário de cadastro.
- `public/script.js`: validação cliente e envio para backend.
- `public/styles.css`: estilo simples.
- `sql/create_table.sql`: script SQL Server para criar a tabela `aluno`.

## Como usar

1. Gere um arquivo `.env` com as variáveis de conexão SQL Server.
2. Ajuste `DB_HOST`, `DB_PORT` (padrão `1433`), `DB_USER`, `DB_PASSWORD` e `DB_NAME`.
3. Execute o script SQL em seu banco de dados SQL Server.

4. Instale dependências:

```bash
cd d:\Códigos\P2\provaP2Leonardo
npm install
```

5. Inicie o servidor:

```bash
npm start
```

6. Acesse:

```text
http://localhost:3000
```

## Observações

- A senha é recebida no front-end e gravada no banco apenas como hash.
- `usuario_acesso` e `email_aluno` têm restrição de unicidade.
- `data_cadastro` é preenchida automaticamente no banco.
- A foto do aluno é opcional e armazenada como BLOB (`VARBINARY(MAX)`).
- Se usar Azure SQL, configure `DB_TRUST_CERT=true` e `DB_ENCRYPT=true` se necessário.
