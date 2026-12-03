import { TicketRepository } from "../repositories/ticket-repository";
import { Ticket } from "../models/tickets";

export class TicketService {
  constructor(private repository: TicketRepository) {}

  async moveToNextStatus(id: string): Promise<Ticket | undefined> {
    const ticket = await this.repository.findById(id);
    if (!ticket) return undefined;

    const order: Ticket["status"][] = ["To Do", "In Progress", "Done"];
    const nextIndex = Math.min(
      order.indexOf(ticket.status) + 1,
      order.length - 1,
    );
    ticket.status = order[nextIndex];
    await this.repository.update(ticket);
    return ticket;
  }

  async assign(id: string, assignee: string): Promise<Ticket | undefined> {
    const ticket = await this.repository.findById(id);
    if (!ticket) return undefined;
    ticket.assignee = assignee;
    await this.repository.update(ticket);
    return ticket;
  }
}
