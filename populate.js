require('dotenv').config() 

const connectDB= require('./db/connect.js');
const Product = require('./models/product.js'); // Cargamos Schema

const jsonProducts = require('./products.json'); // Cargamos Json con productos

const start = async () => {
    try {
         await connectDB(process.env.MONGO_URI)
         await Product.deleteMany(); // Borra lo que tenga previo la DB
         await Product.create(jsonProducts) // Inserta el JSON de productos en la DB
         console.log('Conexion correcta')
         process.exit(0)
    } catch (error) {
        console.log(error)
        process.exit(1)
        
    }
}
start()