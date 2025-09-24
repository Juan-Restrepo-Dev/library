import { Sequelize } from '@sequelize/core';
import { PostgresDialect } from '@sequelize/postgres';

const sequelize = new Sequelize({
  dialect: PostgresDialect,
  database: 'book_store',
  user: 'postgres',
  password: '123456',
  host: 'localhost',
  port: 5432,
  ssl: true,
  clientMinMessages: 'notice',
});