CREATE TABLE [dbo].[aluno] (
    [id_aluno]       INT             IDENTITY (1, 1) NOT NULL,
    [nome_completo]  VARCHAR (100)   NOT NULL,
    [usuario_acesso] VARCHAR (20)    NOT NULL,
    [senha_hash]     VARCHAR (150)   NOT NULL,
    [email_aluno]    VARCHAR (255)   NOT NULL,
    [observacao]     VARCHAR (400)   NULL,
    [data_cadastro]  DATETIME2 (7)   DEFAULT (sysdatetime()) NOT NULL,
    [foto]           VARBINARY (MAX) NULL,
    CONSTRAINT [PK_aluno] PRIMARY KEY CLUSTERED ([id_aluno] ASC),
    CONSTRAINT [CK_aluno_email_format] CHECK ([email_aluno] like '%_@_%._%'),
    CONSTRAINT [UQ_aluno_email] UNIQUE NONCLUSTERED ([email_aluno] ASC),
    CONSTRAINT [UQ_aluno_usuario] UNIQUE NONCLUSTERED ([usuario_acesso] ASC)
);


GO

