import express from "express";
import conexao from "./db.js";

const app = express();
const PORTA = 3000;

// Permite ler JSON enviado pelo front-end
app.use(express.json());

// serve os arquivos HTML, CSS e JS da data pasta public
app.use(express.static("public"));

app.listen(PORTA, () =>{
    console.log(`Servidor rodando em http://localhost:${PORTA}`)
})

// Rota de cadastro (POST)
app.post("/api/cadastrar", async (req,res) =>{
    const nome = req.body.nome;
    const email = req.body.email;
    const senha = req.body.senha;

    // Verificar se algum campo esta vazio
    if(!nome || !email || !senha){
        return res.status(400).json({
            mensagem: "preencha todos campos"
        })
    }

    try {
        const sql = "INSERT INTO usuario (nome, email, senha) VALUES (?,?,?)";
        await conexao.query(sql, [nome, email, senha])
        res.status(201).json({
            mensagem:"Usuário cadastrado com sucesso"
        })
    } catch (erro) {
        // Verifica se o erro ocorreu porque já existe um
        // Registro com o mesmo valor em um campo único
        // (por exemplo, email)
        if(erro.code ==="ER_DUP_ENTRY"){
            return res.status(400).json({
                mensagem:"Este  email já esta cadastrado"
            })
        }

        // Mostra o erro completo no terminal do servidor
        console.log(erro)
        res.status(500).json({
            mensagem: "Erro ao cadastrar no banco de dados"
        })
    }
})

// ROTA DE LOGIN (POST)
app.post("/api/login", async (req,res) =>{
    const email = req.body.email;
    const senha = req.body.senha;

    if(!email || !senha){
        return res.status(400).json({
            mensagem: "Informe email e senha"
        });
    }
    
    try {
        const sql = "SELECT * FROM usuario WHERE email = ? AND senha = ?"
        const [linhas] = await conexao.query(sql, [email,senha]);

         if(linhas.length > 0){
            const usuario = linhas[0];
            res.status(200).json({
                mensagem:"Bem vindo, " + usuario.nome + " ! ",
                usuario:{id:usuario.id, nome:usuario.nome,
                email: usuario.email}
            });
        }else{
            res.status(401).json({mensagem:"Email ou senha incorretos"})
        }
    } catch (erro) {
       res.status(500).json({mensagem: "Erro no servidor ao tentar logar"})
    }
})

app.put("/api/redefinir", async (req, res) =>{
    const email = req.body.email;
    const novaSenha = req.body.novaSenha;

    if (!email || !novaSenha){
        return res.status(400).json({
            mensagem: "Informe o email e a nova senha"
        })
    }


try {
    const sql = "UPDATE usuario SET senha = ? WHERE email = ?";
    const [resultado] = await conexao.query(sql, [novaSenha, email]);

    if(resultado.affectedRows === 0){
        return res.status(404).json({mensagem: "email não encontrado"})
    }
    res.status(200).json({mensagem: "Senha atualizada com sucesso"})
} catch (erro) {
    res.status(500).json({mensagem:"Erro ao atualizar a senha"})
}

})