const express = require('express');
const mongoose = require('mongoose');
const dotenv = require('dotenv');


dotenv.config();
const app = express();

// midleware


app.use(express.json());


// routes
const authROutes = require('./routes/auth.routes');
const productRoutes = require('./routes/product.routes');
const categoryRoutes = require('./routes/category.routes');
const orderRoutes = require('./routes/order.routes');

app.use('/auth', authROutes);
app.use('/products', productRoutes);
app.use('/categories', categoryRoutes);
app.use('/order', orderRoutes);



//rota padrao de envio 
app.get('/', (req,res) =>{
    res.send ('API market esta funcionando');
});




// mongoDB connection

mongoose.connect(process.env.MONGO_URI)
    .then(() => {
        console.log('MongoDB Conenctado');
        app.listen(process.env.PORT, () =>
        console.log(`Servidor rodando na porta ${process.env.PORT}`));

    })
.catch(err => console.error ('Erro ao conectar com MongoDB'));
