import { ExpenseRepository } from "src/domain/expense/expense.repository"
import { CreateExpenseCommand } from "./create-expense.command"
import { Expense } from "src/domain/expense/expense"


export class CreateExpenseHandler {
    constructor(
        private readonly expenseRepository: ExpenseRepository
    ) {}

    async execute(command: CreateExpenseCommand): Promise<Expense> {
        const expense = Expense.create(
            command.title,
            command.amount,
            new Date(command.date),
            command.category
        )
        await this.expenseRepository.save(expense)
        return expense
    }
}
