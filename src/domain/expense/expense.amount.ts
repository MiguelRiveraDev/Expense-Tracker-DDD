export class ExpenseAmount {
    private constructor(public readonly _value: number) {}

    static create(value: number): ExpenseAmount {
        if (value <= 0) {
            throw new Error('Amount must be greater than 0')
        }
        return new ExpenseAmount(value)
    }

    get value(): number {
        return this._value
    }
}