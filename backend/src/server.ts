import express, {Router} from 'express';
import cors from 'cors';
import mongoose from 'mongoose';
import userRouter from './routers/user.router';
import racuniRouter from './routers/racuni.router';

const app = express();
app.use(cors());
app.use(express.json());

mongoose.connect('mongodb://localhost:27017/projekatDB');
const connection = mongoose.connection;
connection.once('open', ()=>{
    console.log('db connected') //ovde smo otvorili konekciju
});

const router = express.Router();
router.use('/users', userRouter);
router.use('/racuni', racuniRouter);

app.use('/', router);
app.listen(4000, () => console.log(`Express server running on port 4000`));