import { User } from "./user";

export abstract class UserRepository {
  public abstract save(user: User): Promise<User>;
  public abstract findById(id: number): Promise<User | null>;
}