import { EXPENSE_REPOSITORY } from "src/domain/expense/expense.repository"
import { Inject } from "@nestjs/common"
import { ExpenseRepository } from "src/domain/expense/expense.repository"
import { Expense } from "src/domain/expense/expense"
import { GetExpensesQuery } from "./get-expenses.query"
import { ExpenseResponseDto } from "../dto/expense-response.dto"

export class GetExpensesHandler {
    constructor(
        @Inject(EXPENSE_REPOSITORY) 
        private readonly expenseRepository: ExpenseRepository
    ) {}

    async execute(query: GetExpensesQuery ): Promise<ExpenseResponseDto[]> {
        const expenses = await this.expenseRepository.findAll()
        return expenses.map(expense => new ExpenseResponseDto(expense))

    }
}   