export interface Ticket {
  id: string;
  title: string;
  description: string;
  assignee: string;
  status: "To Do" | "In Progress" | "Done";
}

const t1: Ticket = {
  id: "1",
  title: "Fix login bug",
  description: "Users are unable to log in with correct credentials",
  assignee: "Alice",
  status: "To Do",
};

const t2: Ticket = {
  id: "2",
  title: "Update user profile",
  description: "Allow users to update their profile information",
  assignee: "Bob",
  status: "In Progress",
};
