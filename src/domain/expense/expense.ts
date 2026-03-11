import { ExpenseId } from './expense.id';
import { ExpenseAmount } from './expense.amount';
import { ExpenseDate } from './expense.date';
import { ExpenseCategory } from './expense.category';

export class Expense {
    constructor(
        public readonly id: ExpenseId,
        public title: string = '',
        public amount: ExpenseAmount,
        public category: ExpenseCategory,
        public date: ExpenseDate,
        public readonly createdAt: Date,
        public updatedAt: Date
    ) {}

    static create(title: string, amount: number, date: Date, category: string): Expense {
        const id = ExpenseId.create()
        const expenseAmount = ExpenseAmount.create(amount)
        const expenseDate = ExpenseDate.create(date)
        const expenseCategory = ExpenseCategory.create(category)
        const createdAt = new Date()
        const updatedAt = new Date()
        return new Expense(id, title, expenseAmount, expenseCategory, expenseDate, createdAt, updatedAt)
    }
}