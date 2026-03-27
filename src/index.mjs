import "rootpath"; 
import express from "express"; 
import cors from "cors"; 
import morgan from "morgan"; 

import config from "./middlewares/config.mjs"; 
import errorHandler from "./middlewares/error-handler.mjs"; 
import ProductoController from "./controllers/producto.controllers.mjs"; 

const app = express(); 

app.use(morgan("dev")); 
app.use(cors()); 

// Middleware moderno
app.use(express.json());
app.use(express.urlencoded({ extended: false }));

app.use("/productos", ProductoController); 

app.use(errorHandler); 

app.listen(config.PORT, () => { 
    console.log("Server listening on port", config.PORT); 
}); 