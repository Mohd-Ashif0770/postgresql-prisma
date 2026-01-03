import express from 'express';
import dotenv from 'dotenv';
import connectDB from './config/db';
import userRoute from './routes/userRoute';

dotenv.config();

const app = express();
const PORT = process.env.PORT || 5000;

app.use(express.json());

app.get('/', (req, res) => {
  res.send('Hello, World!');
});

app.use('/api', userRoute);

// page not found
app.use((req, res) => {
  res.status(404).send('Page not found');
});

app.listen(PORT, async () => {
  await connectDB();
  console.log(`Server is running on port ${PORT}`);
});
