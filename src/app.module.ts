import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { ExpenseController } from './api/controllers/expense.controller';
import { CreateExpenseHandler } from './application/expense/commands/create-expense.handler';
import { ExpenseInMemoryRepository } from './infrastructure/in-memory-expense.repository';
import { EXPENSE_REPOSITORY } from './domain/expense/expense.repository';

@Module({
  imports: [
    ConfigModule.forRoot({
      isGlobal: true,
    }),
  ],
  controllers: [
    ExpenseController],
  providers: [
    CreateExpenseHandler,
    {
      provide: EXPENSE_REPOSITORY,
      useClass: ExpenseInMemoryRepository,
    },
  ],
})
export class AppModule {}
