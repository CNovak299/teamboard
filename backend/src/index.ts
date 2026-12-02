import express from "express";
import { TicketService } from "./services/ticket-service";
import { TicketRepository } from "./repositories/ticket-repository";

const app = express();
app.use(express.json());

interface Ticket {
  id: string;
  title: string;
  description: string;
  assignee: string;
  status: "To Do" | "In Progress" | "Done";
}

const repository = new TicketRepository();
const service = new TicketService(repository);

app.get("/tickets", (req, res) => {
  res.status(200).json(repository.getAll());
});

app.get("/tickets/:id", (req, res) => {
  const ticket = repository.findById(req.params.id);
  if (!ticket) {
    return res.status(404).json({ error: "Ticket not found" });
  }
  res.status(200).json(ticket);
});

app.post("/tickets", (req, res) => {
  const { title, description, assignee } = req.body;
  if (!title) {
    return res.status(400).json({ error: "Title is required" });
  }
  const ticket = {
    id: `t-${Date.now()}`,
    title,
    description: description ?? "",
    assignee: assignee ?? "",
    status: "To Do" as const,
  };
  repository.add(ticket);
  res.status(201).json(ticket);
});

app.patch("/tickets/:id/assignee", (req, res) => {
  const { assignee } = req.body;
  if (!assignee) {
    return res.status(400).json({ error: "Assignee is required" });
  }
  const ticket = service.assign(req.params.id, assignee);
  if (!ticket) {
    return res.status(404).json({ error: "Ticket not found" });
  }
  res.status(200).json(ticket);
});

const port = Number(process.env.PORT || 3001);
app.listen(port, () => {
  console.log(`Server is running on port ${port}`);
});
