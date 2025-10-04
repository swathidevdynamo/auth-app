import express from 'express';
import dotenv from 'dotenv';
import sequelize from './config/database.js';
import authRoutes from './routes/auth.js';
import helmet from 'helmet';
import rateLimit from 'express-rate-limit';
import cors from 'cors';

dotenv.config();

const app = express();
const PORT = process.env.PORT || 3000;

//security middlewares
app.use(helmet());
app.use(cors({origin: 'http://localhost:5000'})); //only allow your frontend domain
//middleware
app.use(express.json());

// Rate Limiter (per IP)
const limiter = rateLimit({
    windowMs: 15 * 60 * 1000, //15 minutes
    max: 100, // Max 100 requests per IP
    message: 'Too many requests from this IP, try again later.'
});
app.use(limiter);

//routes
app.use('/api/auth', authRoutes);


// Optinal protected route (example)
// app.get('/api/protected', authenticate, (req,res) => {
//     console.error(err.stack);
//     res.status(500).json({error: 'Something went wrong'});
// })

sequelize.sync().then(() => {
    console.log('Database synched')
    app.listen(PORT , () => {
        console.log(`Server running at http://localhost:${PORT}`)
    })
}).catch(err => {
    console.error('Failed to sync database', err)
})