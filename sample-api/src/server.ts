import express from "express";

const app = express();
app.use(express.json());

interface Item {
  id: string;
  name: string;
}

const items: Item[] = [];

app.get("/items", (req, res) => {
  res.status(200).json(items);
});

app.post("/items", (req, res) => {
  const { name } = req.body;
  if (!name) {
    return res.status(400).json({ error: "Name is required" });
  }
  const item: Item = {
    id: String(items.length + 1),
    name,
  };
  items.push(item);
  res.status(201).json(item);
});

const port = Number(process.env.PORT || 3001);
app.listen(port, () => {
  console.log(`Server is running on port ${port}`);
});
