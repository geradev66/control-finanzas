import type { HttpContext } from '@adonisjs/core/http'
import Income from '#models/income'

export default class IncomesController {
    public async store({request}: HttpContext){
        const data =  request.only(['description', 'amount'])
        return await Income.create(data)
    }

    public async update({params, request}: HttpContext){
        const income = await Income.findOrFail(params.id)
        income.merge(request.only(['description', 'amount']))
        await income.save()
        return income
    }

    public async destroy({params}: HttpContext){
        const income = await Income.findOrFail(params.id)
        await income.delete()
        return income
    }
}
