
// Aguarda o documento HTML ser totalmente carregado antes de executar o script
document.addEventListener("DOMContentLoaded", function() {
    
    // Seleciona o formulário pelo ID definido no HTML
    const form = document.getElementById("form-contato");

    // Adiciona o evento de 'submit' (envio) ao formulário
    form.addEventListener("submit", function(event) {
        
        // Impede o comportamento padrão de recarregar a página ao enviar
        event.preventDefault(); 

        // Captura e remove espaços extras (trim) dos valores digitados pelo usuário
        const nome = document.getElementById("nome").value.trim();
        const email = document.getElementById("email").value.trim();
        const mensagem = document.getElementById("mensagem").value.trim();

        // Validação de Campos Vazios
        // Verifica se algum dos campos obrigatórios não foi preenchido
        if (nome === "" || email === "" || mensagem === "") {
            alert("Erro: Por favor, preencha todos os campos do formulário.");
            return; // Interrompe a execução caso haja erro
        }

        // Validação de Formato de E-mail
        // Utiliza Expressão Regular (Regex) para garantir que o e-mail tem o formato correto (ex: nome@dominio.com)
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(email)) {
            alert("Erro: Por favor, insira um endereço de e-mail válido.");
            return;
        }

        // Envio Bem-sucedido
        // Exibe um alerta de confirmação com os dados do usuário, conforme solicitado no requisito da atividade
        alert(`Mensagem enviada com sucesso!\n\nObrigado pelo contato, ${nome}. Retornarei no e-mail: ${email} em breve.`);

        // Limpeza do Formulário
        // Reseta todos os campos para o estado inicial após o sucesso
        form.reset();
    });
});