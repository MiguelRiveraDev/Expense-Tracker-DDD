import { v4 as uuidv4 } from 'uuid'

export class ExpenseId {
    private constructor(public readonly _value: string) {}

    static create(): ExpenseId {
        return new ExpenseId(uuidv4())
    }

    equals(other: ExpenseId): boolean {
        return this._value === other._value
    }

    get value(): string {
        return this._value
    }
}