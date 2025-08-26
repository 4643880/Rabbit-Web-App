import bcrypt from 'bcryptjs';

export const users = [
  {
    name: 'Aizaz (Admin User)',
    email: 'admin@example.com',
    password: bcrypt.hashSync('123456', 10),
    role: 'admin'
  },
  {
    name: 'Aizaz (Customer User)',
    email: 'customer@example.com',
    password: bcrypt.hashSync('123456', 10),
    role: 'customer'
  }
];
