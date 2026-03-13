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
        const expenseDate = ExpenseDate.create(new Date(date))
        const expenseCategory = ExpenseCategory.create(category)
        const createdAt = new Date()
        const updatedAt = new Date()
        return new Expense(id, title, expenseAmount, expenseCategory, expenseDate, createdAt, updatedAt)
    }

    update(fields: {
        title?: string, 
        amount?: number, 
        date?: Date, 
        category?: string
    }): void{
        if (fields.title !== undefined) {
            this.title = fields.title
        }
        if (fields.amount !== undefined) {
            this.amount = ExpenseAmount.create(fields.amount)
        }
        if (fields.date !== undefined) {
            this.date = ExpenseDate.create(new Date(fields.date))
        }
        if (fields.category !== undefined) {
            this.category = ExpenseCategory.create(fields.category)
        }
        this.updatedAt = new Date()
    }
}