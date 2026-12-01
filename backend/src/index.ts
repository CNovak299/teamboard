import { countByStatus, Tickets } from "./data/sample-tickets";
import { TicketRepository } from "./repositories/ticket-repository";
import { Repository } from "./repositories/repository";
import { TicketService } from "./services/ticket-service";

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
console.log(repo.findById("t1"));

const repository = new TicketRepository();
Tickets.forEach((ticket) => repository.add(ticket));

const service = new TicketService(repository);
const ticketId = "1";

console.log("Start:", repository.findById(ticketId)?.status);
service.moveToNextStatus(ticketId);
console.log("1 Aufruf:", repository.findById(ticketId)?.status);
service.moveToNextStatus(ticketId);
console.log("2 Aufruf:", repository.findById(ticketId)?.status);
