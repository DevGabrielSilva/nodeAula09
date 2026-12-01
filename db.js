import msql from "mysql2/promise";

const conexao = msql.createPool({
    host: "localhost",
    user: "root",
    database: "cadastrodeusuarios"
});

export default conexao;
