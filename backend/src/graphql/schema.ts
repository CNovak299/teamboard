// backend/src/graphql/schema.ts
import gql from "graphql-tag";
import { TicketRepository } from "../repositories/ticket-repository";

export const typeDefs = gql`
  type Ticket {
    id: ID!
    title: String!
    description: String
    assignee: String
    status: String!
  }

  type Query {
    tickets: [Ticket!]!
  }

  type Mutation {
    createTicket(title: String!, description: String, assignee: String): Ticket!
  }
`;

export const createResolvers = (repository: TicketRepository) => ({
  Query: {
    tickets: () => repository.findAll(),
  },
  Mutation: {
    createTicket: async (
      _: unknown,
      args: { title: string; description?: string; assignee?: string },
    ) => {
      const ticket = {
        id: `t-${Date.now()}`,
        title: args.title,
        description: args.description ?? "",
        assignee: args.assignee ?? "",
        status: "To Do" as const,
      };
      await repository.add(ticket);
      return ticket;
    },
  },
});
