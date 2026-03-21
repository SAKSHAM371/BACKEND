import express from 'express';

const app = express();

const jokes = [
  {
    id: 1,
    title: "Dark Mode Love",
    content: "Why do programmers prefer dark mode? Because light attracts bugs 🐛",
    type: "programming"
  },
  {
    id: 2,
    title: "Broke Developer",
    content: "Why did the developer go broke? Because he used up all his cache 💸",
    type: "programming"
  }
];

app.get('/api/jokes', (req, res) => {
  res.json(jokes);
});

const port = 3000;

app.listen(port, () => {
  console.log(`Server running at http://localhost:${port}`);
});