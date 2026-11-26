import express from 'express';
import router from './routes/room.routes.ts';
import errorMiddleware from './middlewares/error.middleware.ts';
import cookieParser from 'cookie-parser';
import routerUser from "./routes/user.routes.ts";
import {requireAuth} from "./middlewares/auth.ts";
const app = express();

app.use(express.json());
app.use(cookieParser());

app.get('/', (req, res) => {
    res.send('Hello, world!');
});

app.get('/testauth',requireAuth, (req, res) => {
    res.status(200).json({
        message: 'You are authenticated!',
        userId: res.locals.userId,
    })
});


app.use('/api', router);

app.use('/api/users', routerUser);

// test auth


app.use(errorMiddleware);





export default app;