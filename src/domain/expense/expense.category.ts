export class ExpenseCategory {
    private constructor(private readonly _value: string) {}

    static create(value: string): ExpenseCategory {
        if (!value || value.trim() === '') {
            throw new Error('Category is required')
        }
        return new ExpenseCategory(value)
    }
    
    get value(): string {
        return this._value
    }   
}