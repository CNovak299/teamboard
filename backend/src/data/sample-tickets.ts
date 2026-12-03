import { Ticket } from "../models/tickets";

export const sampleTickets: Ticket[] = [
  {
    id: "1",
    title: "Fix login bug",
    description: "Users are unable to log in with correct credentials",
    assignee: "Alice",
    status: "To Do",
  },
  {
    id: "2",
    title: "Update user profile",
    description: "Allow users to update their profile information",
    assignee: "Bob",
    status: "In Progress",
  },
  {
    id: "3",
    title: "Deploy to production",
    description: "Deploy the latest version to the production server",
    assignee: "Charlie",
    status: "Done",
  },
];

export function countByStatus(
  tickets: Ticket[],
): Record<Ticket["status"], number> {
  const counts: Record<Ticket["status"], number> = {
    "To Do": 0,
    "In Progress": 0,
    Done: 0,
  };

  for (const ticket of tickets) {
    counts[ticket.status]++;
  }

  return counts;
}
