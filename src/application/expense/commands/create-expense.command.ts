export class CreateExpenseCommand {
    constructor(
        public readonly title: string,
        public readonly amount: number,
        public readonly date: Date,
        public readonly category: string
    ) {}   
}