import { Expense } from 'src/domain/expense/expense'
import { ExpenseId } from 'src/domain/expense/expense.id'
import { ExpenseRepository } from 'src/domain/expense/expense.repository'

export class ExpenseInMemoryRepository implements ExpenseRepository {
    private expenses: Expense[] = []

    async save(expense: Expense): Promise<void> {
        this.expenses.push(expense)
    }

    async findById(id: ExpenseId): Promise<Expense | null> {
        return this.expenses.find(expense => expense.id.equals(id)) || null
    }

    async findAll(): Promise<Expense[]> {
        return this.expenses
    }

    async update(expense: Expense): Promise<void> {
        const index = this.expenses.findIndex(e => e.id.equals(expense.id))
        if (index !== -1) {
            this.expenses[index] = expense
        }
    }
}