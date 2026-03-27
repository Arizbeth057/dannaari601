// aqui se realiza la conexion 
// libreria 
import mysql from "mysql2/promise"; 
 
async function connect() { 
    try { 
        const connection = await mysql.createConnection({ 
            host: "localhost", 
            user: "root", 
            password: "123456788",
            database: "inventario_papeleria", //nombre de la base de datos a la cual te estas conectando 
            port:3307,
            charset: "utf8mb4" 
        }); 
 
        return connection; 
    } catch (error) { 
    console.log("Error completo:", error); // 👈 IMPORTANTE
    return Promise.reject(error); 
}
} 
 
export default connect; 