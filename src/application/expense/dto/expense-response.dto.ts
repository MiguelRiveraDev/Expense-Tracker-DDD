import { ApiProperty } from "@nestjs/swagger"
import { Expense } from "src/domain/expense/expense"

export class ExpenseResponseDto {
    @ApiProperty({ example: '123e4567-e89b-12d3-a456-426614174000', description: 'The unique identifier of the expense' })
    id: string

    @ApiProperty({ example: 'gym', description: 'The title of the expense' })
    title: string

    @ApiProperty({ example: 50, description: 'The amount of the expense' })
    amount: number

    @ApiProperty({ example: 'health', description: 'The category of the expense' })
    category: string

    @ApiProperty({ example: '2023-01-01T00:00:00.000Z', description: 'The date of the expense' })
    date: Date

    constructor(expense: Expense) {
        this.id = expense.id.value
        this.title = expense.title
        this.amount = expense.amount.value
        this.category = expense.category.value
        this.date = expense.date.value
    }
}