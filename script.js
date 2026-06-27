document.addEventListener("DOMContentLoaded", function() {

    // Lógica de alternação do tema (modo claro/modo escuro)
    const btnTema = document.getElementById("btn-tema"); //Captura o elemento do botão de troca de tema pelo ID correspondente no HTML
    btnTema.addEventListener("click", function() { //Adiciona um evento para monitorar quando o usuário clicar no botão
        document.body.classList.toggle("light-mode"); //Liga/desliga a classe "light-mode" na tag <body> a cada clique
    });

    //Validação e tratamento do formulário de contato
    const form = document.getElementById("form-contato"); //Captura o formulário de contato através do ID

    form.addEventListener("submit", function(evento) { //Monitora o momento em que o usuário tenta enviar o formulário
        evento.preventDefault(); //Impede o comportamento padrão de recarregar a página ou enviar o formulário sem validação
        // Captura os valores digitados nos campos
        const nome = document.getElementById("nome").value.trim();
        const email = document.getElementById("email").value.trim();
        const mensagem = document.getElementById("mensagem").value.trim();

        //Validar se os campos estão em branco
        if (nome === "" || email === "" || mensagem === "") {
            alert("Por favor, preencha todos os campos antes de enviar."); //Exibe um alerta de erro caso falte alguma informação
            return; //Interrompe a execução da função imediatamente
        }

       //Validação estrutural do formato do e-mail usando Expressão Regular
        const emailFiltro = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailFiltro.test(email)) { 
            alert("Insira um endereço de e-mail com formato válido (exemplo: nome@dominio.com)."); //Exibe um alerta orientando o usuário sobre o formato correto
            return;
        }

        //Mensagem executada quando o formulário passar por todas as validações anteriores
        alert("Mensagem enviada com sucesso! Entrarei em contato em breve.");
        form.reset(); //Reseta todos os campos, limpando a tela
    });
});