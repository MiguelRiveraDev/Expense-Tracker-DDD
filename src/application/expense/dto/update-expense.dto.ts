import { ApiProperty } from "@nestjs/swagger";  
import { IsOptional, IsPositive, IsString, Matches } from "class-validator";

export class UpdateExpenseDto {
    @ApiProperty({ description: 'Expense title', example: 'Groceries' })
    @IsOptional()
    @IsString()
    title?: string;

    @ApiProperty({ description: 'Expense amount', example: 100 })
    @IsOptional()
    @IsPositive()
    amount?: number;
    
    @ApiProperty({ description: 'Expense date', example: '2023-01-01' })
    @IsOptional()
    @Matches(/^\d{4}-\d{2}-\d{2}$/)
    date?: Date;

    @ApiProperty({ description: 'Expense category', example: 'Food' })
    @IsOptional()
    @IsString()
    category?: string;
}