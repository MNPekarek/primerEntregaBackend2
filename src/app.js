import express from "express";
import viewsRouter from "./routes/views.router.js";
// import handlebars from "express-handlebars";
import { engine } from "express-handlebars";
import { Server } from "socket.io";
import http from "http";
import productRouter from "./routes/products.router.js";
import cartRouter from "./routes/cart.router.js";
import __dirname from "../utils.js";
import Product from "./DAO/models/product.model.js";
import userRouter from "./routes/user.router.js"
import cookieParser from "cookie-parser";
import passport from "passport";
import { iniciarPassport } from "./config/passport.config.js";
import authRouter from "./routes/auth.router.js";
import usuarioRouter from "./routes/usuario.router.js";
import passwordRouter from "./routes/password.router.js";

import { config } from "./config/config.js";
import compraRouter from "./routes/compra.router.js";
import { Singleton } from "./config/db.js";
import { auth } from "./config/middleware/auth.js";


const PORT = config.PORT;

const app = express();
const server = http.createServer(app);
const io = new Server(server);

// connectMongoDB();
Singleton.conectarDB(config.MONGO_URL);

// handlebars
app.engine("handlebars", engine({
  helpers: {
    multiply: (a, b) => a * b
  }
}));

app.set("view engine", "handlebars");
app.set("views", __dirname + "/src/views");

// puerto de nuestro servidor
app.use(cookieParser());
// habilitamos poder recibir json
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
// habilitamos la carpeta public
app.use(express.static( __dirname + "/public"));

app.use("/", auth)

iniciarPassport();
app.use(passport.initialize());

app.use("/api/password", passwordRouter);

// endpoints
app.use("/api/products", productRouter);
app.use("/api/carts", cartRouter);

app.use("/api/compra", compraRouter);

app.use("/api/users", usuarioRouter);
app.use("/api/auth", authRouter);
app.use("/auth", userRouter);
app.use("/", viewsRouter);


// websocket

io.on("connection", (socket) => {
    console.log("Nuevo usuario conectado");

    socket.on("newProduct", async(productData) => {
        try {
           const newProduct = new Product(productData);  
           await newProduct.save();

           console.log("Producto agregado a MongoDb:", newProduct); 
           
           io.emit("productAdded", newProduct);
        } catch (error) {
            console.error("Error al añadir el producto", error.message);            
        }
    });
});

// iniciamos el servidor y escuchamos en el puerto definido
server.listen(PORT, () => console.log(`Servidor iniciado en: http://localhost:${PORT}`) );











