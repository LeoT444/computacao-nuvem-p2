/*CREATE TABLE dbo.aluno (
    id_aluno INT IDENTITY(1,1) NOT NULL,
    nome_completo VARCHAR(100) NOT NULL,
    usuario_acesso VARCHAR(20) NOT NULL,
    senha_hash VARCHAR(150) NOT NULL,
    email_aluno VARCHAR(255) NOT NULL,
    observacao VARCHAR(400) NULL,
    data_cadastro DATETIME2 NOT NULL DEFAULT SYSDATETIME(),
    foto VARBINARY(MAX) NULL,
    CONSTRAINT PK_aluno PRIMARY KEY CLUSTERED (id_aluno),
    CONSTRAINT UQ_aluno_usuario UNIQUE (usuario_acesso),
    CONSTRAINT UQ_aluno_email UNIQUE (email_aluno),
    CONSTRAINT CK_aluno_email_format CHECK (email_aluno LIKE '%_@_%._%')
);
*/

select * from aluno;