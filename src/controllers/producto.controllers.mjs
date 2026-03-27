import express from "express"; 
import ProductoService from "../services/producto.service.mjs";  

const router = express.Router(); 

function obtenerRegistros(req, res, next) { 
    ProductoService.obtenerRegistros() 
        .then((registros) => res.json(registros)) 
        .catch((err) => next(err)); 
} 

function crearRegistros(req, res, next) { 
    console.log("BODY RECIBIDO:", req.body); // 👈 DEBUG

    const { nombre } = req.body; 

    if (!nombre) {
        return res.status(400).json({ 
            mensaje: "El campo 'nombre' es obligatorio" 
        });
    }

    ProductoService.crearRegistro(nombre) 
        .then(() => { 
            res.status(201).json({ mensaje: "Producto registrado correctamente." }); 
        }) 
        .catch((err) => next(err)); 
}
function editarRegistros(req, res, next) { 
    const { id, nombre } = req.body; 

    ProductoService.editarRegistro(id, nombre) 
        .then(() => { 
            res.status(200).json({ mensaje: "Producto editado correctamente." }); 
        }) 
        .catch((err) => next(err)); 
} 

function eliminarRegistros(req, res, next) { 
    const { id } = req.params; 

    ProductoService.eliminarRegistro(id) 
        .then(() => { 
            res.status(200).json({ mensaje: "Producto eliminado correctamente." }); 
        }) 
        .catch((err) => next(err)); 
} 

// 🔥 IMPORTANTE: rutas correctas (SIN "productos")
router.get("/", obtenerRegistros); 
router.post("/", crearRegistros); 
router.put("/:id", editarRegistros); 
router.delete("/:id", eliminarRegistros); 

export default router;