export class UpdateExpenseCommand {
    constructor(
        public readonly id: string,
        public readonly title?: string,
        public readonly amount?: number,
        public readonly date?: Date,
        public readonly category?: string
    ) {}
}