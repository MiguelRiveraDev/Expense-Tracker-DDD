import { ApiProperty } from "@nestjs/swagger";
import { IsNotEmpty, IsPositive, IsString, IsDate } from "class-validator";

export class CreateExpenseDto {
    @ApiProperty({ example: 'gym', description: 'The title of the expense' })
    @IsNotEmpty()
    @IsString()
    title: string;

    @ApiProperty({ example: 50, description: 'The amount of the expense' })
    @IsPositive()
    amount: number;
    
    @ApiProperty({ example: '2023-01-01', description: 'The date of the expense' })
    @IsDate()
    date: Date;

    @ApiProperty({ example: 'health', description: 'The category of the expense' })
    @IsString()
    category: string;
}