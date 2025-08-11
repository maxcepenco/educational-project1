import express from 'express';
import { sequelize } from "./db.js";
import dotenv from 'dotenv';
dotenv.config();
import  cors from 'cors';
import {router} from './routes/index.js'
import fileUpload from 'express-fileupload'
import path from 'path';
import { fileURLToPath } from 'url';
import {errorHandler} from './middleware/errorHandleMiddleware.js'

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const port = process.env.PORT || 5000;

const app = express();
app.use(cors());
app.use(express.json());
app.use(express.static(path.resolve(__dirname, 'static')));
app.use(fileUpload({}));
app.use('/api',router);

app.use(errorHandler);

// Асинхронный запуск сервера
const start = async () => {
    try {
        console.log('🔄 Starting server...');
        console.log(`📊 Environment: ${process.env.NODE_ENV || 'development'}`);
        console.log(`🗄️  Database: ${process.env.DB_NAME}`);
        console.log(`👤 User: ${process.env.DB_USER}`);
        console.log(`🔑 Password: ${process.env.DB_PASSWORD ? '***' : 'NOT SET'}`);

        // Тестируем подключение

        // Синхронизируем модели
        await sequelize.sync({ force: false });
        console.log('📋 Models synchronized successfully.');

        // Запускаем сервер
        app.listen(port, () => {
            console.log(`🚀 Server started on port ${port}`);
            console.log(`📍 http://localhost:${port}`);
        });

    } catch (error) {
        console.error('💥 Failed to start server:', error.message);
        console.error('🔍 Full error:', error);
        process.exit(1);
    }
};

start();

