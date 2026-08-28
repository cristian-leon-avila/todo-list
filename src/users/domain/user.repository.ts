import { User } from './user';
export const USER_REPOSITORY = Symbol('USER_REPOSITORY');
export interface UserRepository {
  create(user: User): Promise<User>;
  findById(id: number): Promise<User | null>;
  update(user: User): Promise<User>;
  delete(id: number): Promise<void>;
}
