import express from 'express';

const app = express();
const PORT = process.env.PORT || 8080;
app.get('/', (req, res) => {
  res.json('Hello from the shop!');
});
app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});