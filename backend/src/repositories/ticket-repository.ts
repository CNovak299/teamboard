import { Ticket } from "../models/tickets";

export class TicketRepository {
  private tickets: Ticket[] = [];

  add(ticket: Ticket) {
    this.tickets.push(ticket);
  }

  findById(id: string): Ticket | undefined {
    return this.tickets.find((t) => t.id === id);
  }
}

const test = new TicketRepository();
test.add({
  id: "t1",
  title: "Ticket 1",
  description: "Erstes Ticket im System",
  assignee: "Max",
  status: "To Do",
});

const test2 = new TicketRepository();
test2.add({
  id: "t2",
  title: "Ticket 2",
  description: "Zweites Ticket im System",
  assignee: "Anna",
  status: "In Progress",
});
