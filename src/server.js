import express from 'express'
import mongoose from "mongoose";
import config from "./config/config.js";
import postRoutes from "./routes/post.routes.js";
import { errorHandler, notFoundHandler } from "./middlewares/error.middleware.js";



const app = express();

app.use(express.json());
app.use('/forum', postRoutes);

// Handle 404 errors for routes that don't exist
app.use(notFoundHandler);

// Global error handler
app.use(errorHandler);


const connectDB = async () => {
    try{
await mongoose.connect(config.mongodb.uri, config.mongodb.db)
        console.log("Connected to MongoDB")
    }catch (error){
        console.log('connection error', error)
    }
}

const startServer = async () => {
    await connectDB()
    app.listen(config.port, () => console.log(`Server started on port ${config.port}. Press Ctrl-C to finish`));
}
startServer();
