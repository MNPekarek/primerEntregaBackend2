import mongoose from "mongoose";

export class Singleton{
    static #conexion=null

    constructor(url){
        mongoose.connect(url)
    }

    static conectarDB(url){
        if(this.#conexion){
            console.log(`Conexión previamente establecida...`)
            return this.#conexion
        }

        this.#conexion = new Singleton(url)
        console.log(`DB online`)
        return this.#conexion
    }
}
