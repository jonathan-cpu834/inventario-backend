const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
require("dotenv").config();

const app = express();

app.use(cors());
app.use(express.json());

mongoose.connect(process.env.MONGO_URI)
.then(() => console.log("✅ Conectado a MongoDB Atlas"))
.catch(err => console.log("❌ Error:", err));

const ProductoSchema = new mongoose.Schema({
    nombre: String,
    precio: Number,
    existencia: Number
});

const Producto = mongoose.model("Producto", ProductoSchema);

// Obtener productos
app.get("/productos", async (req, res) => {
    const productos = await Producto.find();
    res.json(productos);
});

// Agregar producto
app.post("/productos", async (req, res) => {
    const nuevoProducto = new Producto(req.body);
    await nuevoProducto.save();
    res.json(nuevoProducto);
});

// Eliminar producto
app.delete("/productos/:id", async (req, res) => {
    await Producto.findByIdAndDelete(req.params.id);
    res.json({ mensaje: "Producto eliminado" });
});

app.delete('/productos/:id', async (req, res) => {

    await Producto.findByIdAndDelete(req.params.id);

    res.json({
        mensaje: "Producto eliminado"
    });

});

const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
    console.log(`🚀 Servidor activo en puerto ${PORT}`);
});