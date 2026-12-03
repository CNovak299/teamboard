// backend/src/index.ts
import express from "express";
import { requireAuth } from "./auth/required-auth";
import { ApolloServer } from "@apollo/server";
import { expressMiddleware } from "@as-integrations/express4";
import { TicketRepository } from "./repositories/ticket-repository";
import { TicketService } from "./services/ticket-service";
import { sampleTickets } from "./data/sample-tickets";
import { typeDefs, createResolvers } from "./graphql/schema";
import authRoutes from "./auth/auth-routes";

const repository = new TicketRepository();
const service = new TicketService(repository);

const app = express();
app.use(express.json());
app.use("/auth", authRoutes);
app.use("/tickets", requireAuth);

app.get("/tickets", async (req, res) => {
  res.status(200).json(await repository.findAll());
});

app.get("/tickets/:id", async (req, res) => {
  const ticket = await repository.findById(req.params.id);
  if (!ticket) return res.status(404).json({ error: "ticket not found" });
  res.status(200).json(ticket);
});

app.post("/tickets", async (req, res) => {
  const { title, description, assignee } = req.body;
  if (!title) return res.status(400).json({ error: "title is required" });
  const ticket = {
    id: `t-${Date.now()}`,
    title,
    description: description ?? "",
    assignee: assignee ?? "",
    status: "To Do" as const,
  };
  await repository.add(ticket);
  res.status(201).json(ticket);
});

app.patch("/tickets/:id/assign", async (req, res) => {
  const { assignee } = req.body;
  if (!assignee) return res.status(400).json({ error: "assignee is required" });
  const ticket = await service.assign(req.params.id, assignee);
  if (!ticket) return res.status(404).json({ error: "ticket not found" });
  res.status(200).json(ticket);
});

app.patch("/tickets/:id/status", async (req, res) => {
  const ticket = await service.moveToNextStatus(req.params.id);
  if (!ticket) return res.status(404).json({ error: "ticket not found" });
  res.status(200).json(ticket);
});

const port = process.env.PORT ?? 3000;

async function start() {
  await repository.connect(
    process.env.MONGO_URL ?? "mongodb://mongo:27017/teamboard",
  );

  // Beispieltickets nur beim allerersten Start anlegen
  if ((await repository.count()) === 0) {
    for (const ticket of sampleTickets) {
      await repository.add(ticket);
    }
    console.log("Seeded sample tickets");
  }

  const apolloServer = new ApolloServer({
    typeDefs,
    resolvers: createResolvers(repository),
  });
  await apolloServer.start();
  app.use("/graphql", expressMiddleware(apolloServer));

  app.listen(port, () =>
    console.log(
      `TeamBoard backend listening on port ${port} (REST + /graphql)`,
    ),
  );
}

start().catch((err) => {
  console.error("Startup failed:", err);
  process.exit(1);
});
