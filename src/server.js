import express from 'express'
import mongoose from "mongoose";
import config from "./config/config.js";
import postRoutes from "./routes/post.routes.js";

const app = express();

app.use(express.json());
app.use('/forum', postRoutes);

app.use((err, req, res, next) => {
    console.error('ERROR:', err.message);

    const status = err.statusCode || 500;

    res.status(status).json({
        status: 'Error',
        code: status,
        message: err.message || 'Server error',
        path: req.path,
        timestamp: new Date().toISOString()
    });
});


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
