import { randomUUID } from "crypto";

export class ExpenseId {
    private constructor(public readonly _value: string) {}

    static create(): ExpenseId {
        return new ExpenseId(randomUUID())
    }

    static from(value: string): ExpenseId {
        return new ExpenseId(value);
    }

    equals(other: ExpenseId): boolean {
        return this._value === other._value
    }

    get value(): string {
        return this._value
    }
}