import Income from '#models/income'
import Expense from '#models/expense'
import db from '@adonisjs/lucid/services/db'

export default class FinancialsController {
  public async summary() {
    const totalIncome = await db
      .from('incomes')
      .sum('amount as total')

    const totalExpense = await db
      .from('expenses')
      .sum('amount as total')

    const income = Number(totalIncome[0].total || 0)
    const expense = Number(totalExpense[0].total || 0)

    return {
      income,
      expense,
      balance: income - expense
    }
  }

  public async history() {
    const incomes = await Income.all()
    const expenses = await Expense.all()

    const history = [
      ...incomes.map(i => ({
        id: i.id,
        type: 'income',
        description: i.description,
        amount: i.amount,
        date: i.createdAt
      })),
      ...expenses.map(e => ({
        id: e.id,
        type: 'expense',
        description: e.description,
        amount: e.amount,
        date: e.createdAt
      }))
    ]

    return history.sort((a, b) =>
      new Date(b.date).getTime() - new Date(a.date).getTime()
    )
  }
}
