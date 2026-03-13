import { Inject, NotFoundException, BadRequestException } from "@nestjs/common";
import { EXPENSE_REPOSITORY } from "src/domain/expense/expense.repository";
import { ExpenseRepository } from "src/domain/expense/expense.repository";
import { UpdateExpenseCommand } from "./update-expense.command";
import { ExpenseResponseDto } from "../dto/expense-response.dto";
import { ExpenseId } from "src/domain/expense/expense.id";

export class UpdateExpenseHandler {
    constructor(
        @Inject(EXPENSE_REPOSITORY)
        private readonly expenseRepository: ExpenseRepository
    ) {}

    async execute(command: UpdateExpenseCommand): Promise<ExpenseResponseDto> {
        const expenseId = ExpenseId.from(command.id);
        const expense = await this.expenseRepository.findById(expenseId)
        if (!expense) {
            throw new NotFoundException('Expense not found')
        }

        try {
            expense.update({
                title: command.title,
                amount: command.amount,
                date: command.date,
                category: command.category
            })
            await this.expenseRepository.update(expense)
            return new ExpenseResponseDto(expense)
        } catch (error) {
            throw new BadRequestException(error.message);
        }
    }    
}