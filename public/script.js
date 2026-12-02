const formCadastro = document.getElementById("form-cadastro");
const formLogin = document.getElementById("form-login");
const textoMensagem = document.getElementById("mensagem");
const formEsqueceu = document.getElementById("form-esqueceu")

// Lógica da tela de cadastro
if(formCadastro){
    formCadastro.addEventListener("submit", async function(evento) {
        evento.preventDefault(); // Evita que a pagina recarregue

        const nome = document.getElementById("nome").value;
        const email = document.getElementById("email").value;
        const senha = document.getElementById("senha").value;

        // servidor fará a requisição para a rota /api/cadastrar
        const resposta = await fetch("/api/cadastrar", {
            method: "POST",
            // os dados que estou enviado estao no formato JSON
            headers: {"Content-Type": "application/json"},
            // aqui é onde os dados sao colocados dentro da requisição
            body: JSON.stringify({nome:nome, email:email, senha:senha})
        });

        // espera a resposta chegar do backend e converte o json recebido
        const dados = await resposta.json();
        // pega a propriedade "mensagem" do objeto recebido
        // exibe o texto na pagina para o usuário
        textoMensagem.textContent = dados.mensagem;
        if(resposta.ok){
            textoMensagem.style.color = "green";
            formCadastro.reset();
        }else{
            textoMensagem.style.color = "red";
        }
    })
}

// Lógica da tela login
if(formLogin){
    formLogin.addEventListener("submit", async function (evento) {
        evento.preventDefault()

        const email = document.getElementById("email").value;
        const senha = document.getElementById("senha").value;

        const resposta = await fetch("/api/login", {
            method: "POST",
            headers: {"Content-Type":"application/json"},
            body: JSON.stringify({email:email, senha:senha})
        });


    const dados = await resposta.json();
    textoMensagem.textContent = dados.mensagem;

    if(resposta.ok){
        textoMensagem.style.color = "green"
    }else{
        textoMensagem.style.color = "red";
    } 
   })
}

if(formEsqueceu){
    formEsqueceu.addEventListener("submit", async function (e) {
        e.preventDefault();

        const email = document.getElementById("e-mail-recuperacao").value;
        const novaSenha = document.getElementById("nova-senha").value;

        const resposta = await fetch("/api/redefinir", {
            method: "PUT",
            headers:{"Content-type": "application/json"},
            body: JSON.stringify({email: email, novaSenha: novaSenha})
        })

        const dados = await resposta.json();
        textoMensagem.textContent = dados.mensagem;

        if(resposta.ok){
            textoMensagem.style.color = "green";
            formEsqueceu.reset();
        }
        else{
            textoMensagem.style.color = "red";
        }
    })
}