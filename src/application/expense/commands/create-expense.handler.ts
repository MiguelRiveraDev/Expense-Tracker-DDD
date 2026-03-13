import { ExpenseRepository } from "src/domain/expense/expense.repository"
import { CreateExpenseCommand } from "./create-expense.command"
import { Expense } from "src/domain/expense/expense"
import { EXPENSE_REPOSITORY } from 'src/domain/expense/expense.repository';
import { Inject } from '@nestjs/common';
import { ExpenseResponseDto } from "../dto/expense-response.dto";

export class CreateExpenseHandler {
    constructor(
        @Inject(EXPENSE_REPOSITORY)
        private readonly expenseRepository: ExpenseRepository
    ) {}

    async execute(command: CreateExpenseCommand): Promise<ExpenseResponseDto> {
        const expense = Expense.create(
            command.title,
            command.amount,
            new Date(command.date),
            command.category
        )
        await this.expenseRepository.save(expense)
        return new ExpenseResponseDto(expense);
    }
}
