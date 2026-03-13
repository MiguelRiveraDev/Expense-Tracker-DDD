import { BadRequestException, Body, Controller, Post, Get, Patch, Param } from "@nestjs/common";
import { ApiOperation, ApiResponse, ApiTags } from "@nestjs/swagger";
import { CreateExpenseHandler } from "src/application/expense/commands/create-expense.handler";
import { CreateExpenseDto } from "src/application/expense/dto/create-expense.dto";
import { GetExpensesHandler } from "src/application/expense/queries/get-expenses.handler";
import { GetExpensesQuery } from "src/application/expense/queries/get-expenses.query";
import { ExpenseResponseDto } from "src/application/expense/dto/expense-response.dto";
import { UpdateExpenseDto } from "src/application/expense/dto/update-expense.dto";
import { UpdateExpenseHandler } from "src/application/expense/commands/update-expense.handler";

@ApiTags('expenses')
@Controller('expenses')
export class ExpenseController {
    constructor(
        private readonly createExpenseHandler: CreateExpenseHandler,
        private readonly getExpensesHandler: GetExpensesHandler,
        private readonly updateExpenseHandler: UpdateExpenseHandler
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

    @Get()
    @ApiOperation({ summary: 'Get all expenses' })
    @ApiResponse({ status: 200, description: 'List of expenses.', type: [ExpenseResponseDto] })
    async findAll(): Promise<ExpenseResponseDto[]> {
        const query = new GetExpensesQuery()
        return await this.getExpensesHandler.execute(query)
    }

    @Patch(':id')
    @ApiOperation({ summary: 'Update an existing expense' })
    @ApiResponse({ status: 200, description: 'The expense has been successfully updated.' })
    async update(@Param('id') id: string, @Body() dto: UpdateExpenseDto) {
        const command = { id, ...dto }
        try {
            return await this.updateExpenseHandler.execute(command)
        } catch (error) {
            throw new BadRequestException(error.message)
        }
    }
}
