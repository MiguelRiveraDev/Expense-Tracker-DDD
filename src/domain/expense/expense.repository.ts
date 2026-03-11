import { Expense } from './expense'
import { ExpenseId } from './expense.id'

export interface ExpenseRepository {
    save(expense: Expense): Promise<void>
    findById(id: ExpenseId): Promise<Expense | null>
    findAll(): Promise<Expense[]>
    update(expense: Expense): Promise<void>
}

export const EXPENSE_REPOSITORY = Symbol('ExpenseRepository');