import { BadRequestException, Body, Controller, Post } from "@nestjs/common";
import { ApiOperation, ApiResponse, ApiTags } from "@nestjs/swagger";
import { CreateExpenseHandler } from "src/application/expense/commands/create-expense.handler";
import { CreateExpenseDto } from "src/application/expense/dto/create-expense.dto";

@ApiTags('expenses')
@Controller('expenses')
export class ExpenseController {
    constructor(
        private readonly createExpenseHandler: CreateExpenseHandler
    ) {}

    @Post()
    @ApiOperation({ summary: 'Create a new expense' })
    @ApiResponse({ status: 201, description: 'The expense has been successfully created.' })
    async create(@Body() dto: CreateExpenseDto) {
        const command = {
            title: dto.title,
            amount: dto.amount,
            date: dto.date,
            category: dto.category
        }
        try {
        return await this.createExpenseHandler.execute(command)
        } catch (error) {
            throw new BadRequestException(error.message)
        }
    }

}
