import type { HttpContext } from '@adonisjs/core/http'
import Expense from '#models/expense'

export default class ExpensesController {
    public async store({request}: HttpContext){
        const data =  request.only(['description', 'amount'])
        return await Expense.create(data)
    }

    public async update({params, request}: HttpContext){
        const expense = await Expense.findOrFail(params.id)
        expense.merge(request.only(['description', 'amount']))
        await expense.save()
        return expense
    }

    public async destroy({params}: HttpContext){
        const expense = await Expense.findOrFail(params.id)
        await expense.delete()
        return expense
    }
}
