import bcrypt from 'bcryptjs';
import { Role, User } from '@models/user.model';

/**
 * Contrato que debe cumplir cualquier fuente de datos de usuarios.
 * Hoy lo implementa InMemoryUserRepository. En el siguiente sprint,
 * PostgresUserRepository implementará esta misma interfaz usando
 * `pool` o `prisma` (ver config/database.ts) sin tocar el AuthService.
 */
export interface IUserRepository {
  findByUsername(username: string): Promise<User | undefined>;
  findById(id: string): Promise<User | undefined>;
}

/**
 * Implementación temporal en memoria.
 * Credenciales de prueba:
 *   admin / Admin123!
 *   user  / User123!
 */
class InMemoryUserRepository implements IUserRepository {
  private users: User[] = [
    {
      id: '1',
      username: 'admin',
      email: 'admin@kmanager.com',
      passwordHash: bcrypt.hashSync('Admin123!', 10),
      role: Role.ADMIN,
    },
    {
      id: '2',
      username: 'user',
      email: 'user@kmanager.com',
      passwordHash: bcrypt.hashSync('User123!', 10),
      role: Role.USER,
    },
  ];

  async findByUsername(username: string): Promise<User | undefined> {
    return this.users.find(
      (u) => u.username.toLowerCase() === username.toLowerCase()
    );
  }

  async findById(id: string): Promise<User | undefined> {
    return this.users.find((u) => u.id === id);
  }
}

// Exportamos una única instancia (singleton). El día que se conecte
// PostgreSQL, este export es el único punto que cambia:
// export const userRepository: IUserRepository = new PostgresUserRepository(pool);
export const userRepository: IUserRepository = new InMemoryUserRepository();
