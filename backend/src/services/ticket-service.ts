import { TicketRepository } from "../repositories/ticket-repository";
import { Ticket } from "../models/tickets";

export class TicketService {
  constructor(private repository: TicketRepository) {}
  moveToNextStatus(id: string): Ticket | undefined {
    const ticket = this.repository.findById(id);
    if (!ticket) return undefined;
    const order: Ticket["status"][] = ["To Do", "In Progress", "Done"];
    const nextIndex = Math.min(
      order.indexOf(ticket.status) + 1,
      order.length - 1,
    );
    ticket.status = order[nextIndex];

    return ticket;
  }
  assign(id: string, assignee: string): Ticket | undefined {
    const ticket = this.repository.findById(id);
    if (!ticket) return undefined;
    ticket.assignee = assignee;
    return ticket;
  }
}
