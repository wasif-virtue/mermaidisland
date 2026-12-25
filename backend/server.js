import express from 'express'
import cors from 'cors'
import 'dotenv/config' 
import connectDB from './config/mongodb.js'
import connectCloudinary from './config/cloudinary.js'
import userRouter from './routes/userRoute.js'
import productRouter from './routes/productRoute.js'
import cartRouter from './routes/cartRoute.js'
import orderRouter from './routes/orderRoute.js'

//App Config
const app = express()
const port = process.env.PORT || 4000 
connectCloudinary()

//middleware
app.use(express.json())
app.use(cors())

// API endpoints 
app.use('/api/user', userRouter)
app.use('/api/product', productRouter)
app.use('/api/cart', cartRouter)
app.use('/api/order',orderRouter)

app.get('/',(req,res)=>{
    res.send('API Working')
})

const startServer = async () => {
    try {
        await connectDB();
        app.listen(port, () => {
            console.log('Server Started on PORT : ' + port);
        });
    } catch (error) {
        console.error(`Backend startup failed: ${error.message}`);
        process.exitCode = 1;
    }
};

startServer();