import express from 'express';
import dotenv from 'dotenv';
import connectDB from './config/db';
import userRoute from './routes/userRoute';
import trialRoute from './routes/trial'
import cookieParser from 'cookie-parser';

dotenv.config();

const app = express();
const PORT = process.env.PORT || 5000;

app.use(express.json());
app.use(cookieParser());

app.get('/', (req, res) => {
  res.send('Hello, World 2026!');
});

app.use('/api', userRoute);
app.use('/api/trial', trialRoute);


// 404-Page not found
app.use((req, res) => {
  res.status(404).send('404-Page not found');
});

app.listen(PORT, async () => {
  await connectDB();
  console.log(`✅ Server is running on port ${PORT}`);
});
