export class ExpenseDate {
    private constructor(private readonly _value: Date) {}

    static create(value: Date): ExpenseDate {
        if (!value || isNaN(value.getTime())) {
            throw new Error('Date is required and must be valid')
        }
        return new ExpenseDate(value)
    }

    get value(): Date {
        return this._value
    }
}