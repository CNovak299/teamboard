import { countByStatus, Tickets } from "./data/sample-tickets";
import { TicketRepository } from "./repositories/ticket-repository";

console.log("TeamBoard backend starting...");
console.log(countByStatus(Tickets));

const repo = new TicketRepository();
repo.add({
  id: "t1",
  title: "Ticket 1",
  description: "Erstes Ticket im System",
  assignee: "Max",
  status: "To Do",
});

console.log(repo.findById("t1"));
