import bcrypt from 'bcryptjs';

export const users = [
  {
    name: 'Aizaz (Admin User)',
    email: 'dev@example.com',
    password: bcrypt.hashSync('P@ssw0rd123', 10),
    role: 'admin'
  },
  {
    name: 'Aizaz (Customer User)',
    email: 'customer@example.com',
    password: bcrypt.hashSync('P@ssw0rd123', 10),
    role: 'customer'
  }
];
