import { Collection, MongoClient } from "mongodb";
import { Ticket } from "../models/tickets";
import { Repository } from "./repository";

export class TicketRepository {
  private collection: Collection<Ticket> | undefined;

  async connect(mongoUrl: string): Promise<void> {
    const client = new MongoClient(mongoUrl);
    await client.connect();
    this.collection = client.db().collection<Ticket>("tickets");
    console.log("Connected to MongoDB");
  }

  async add(ticket: Ticket): Promise<void> {
    await this.collection!.insertOne(ticket);
  }

  async findById(id: string): Promise<Ticket | null> {
    return this.collection!.findOne({ id }, { projection: { _id: 0 } });
  }

  async findAll(): Promise<Ticket[]> {
    return this.collection!.find({}, { projection: { _id: 0 } }).toArray();
  }

  async update(ticket: Ticket): Promise<void> {
    await this.collection!.updateOne({ id: ticket.id }, { $set: ticket });
  }

  async count(): Promise<number> {
    return this.collection!.countDocuments();
  }
}
