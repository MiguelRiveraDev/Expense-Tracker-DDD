import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
//import { Expense }  from './domain/expense/expense';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);
  await app.listen(process.env.PORT ?? 3000);
  //const expense = Expense.create('Test Expense', 100, new Date('2024-06-01'), 'Food')
  //console.log(expense)
}
bootstrap();
