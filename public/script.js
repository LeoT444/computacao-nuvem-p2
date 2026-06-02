const form = document.getElementById('alunoForm');
const message = document.getElementById('message');

const showMessage = (text, isError = false) => {
  message.textContent = text;
  message.className = `message ${isError ? 'error' : 'success'}`;
};

form.addEventListener('submit', async (event) => {
  event.preventDefault();

  const formData = new FormData(form);
  const email = formData.get('email_aluno');
  const usuario = formData.get('usuario_acesso');
  const nome = formData.get('nome_completo');
  const senha = formData.get('senha');
  const observacao = formData.get('observacao');
  const foto = formData.get('foto');

  if (!nome || !usuario || !senha || !email) {
    showMessage('Preencha todos os campos obrigatórios.', true);
    return;
  }

  if (usuario.length > 20) {
    showMessage('O usuário deve ter no máximo 20 caracteres.', true);
    return;
  }

  if (nome.length > 100) {
    showMessage('O nome deve ter no máximo 100 caracteres.', true);
    return;
  }

  if (senha.length < 8) {
    showMessage('A senha deve ter no mínimo 8 caracteres.', true);
    return;
  }

  if (!email.match(/^[^\s@]+@[^\s@]+\.[^\s@]+$/)) {
    showMessage('Formato de email inválido.', true);
    return;
  }

  if (observacao && observacao.length > 500) {
    showMessage('A observação deve ter no máximo 500 caracteres.', true);
    return;
  }

  if (foto && foto.size > 5 * 1024 * 1024) {
    showMessage('A foto deve ter no máximo 5MB.', true);
    return;
  }

  try {
    const response = await fetch('/api/aluno', {
      method: 'POST',
      body: formData,
    });
    const result = await response.json();

    if (!response.ok) {
      showMessage(result.message || 'Erro ao enviar o formulário.', true);
      return;
    }

    showMessage(result.message || 'Aluno registrado com sucesso.');
    form.reset();
  } catch (error) {
    console.error(error);
    showMessage('Erro de comunicação com o servidor.', true);
  }
});
