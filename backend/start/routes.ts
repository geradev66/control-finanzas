/*
|--------------------------------------------------------------------------
| Routes file
|--------------------------------------------------------------------------
|
| The routes file is used for defining the HTTP routes.
|
*/

import router from '@adonisjs/core/services/router'
import AutoSwagger from 'adonis-autoswagger'
import swagger from '#config/swagger'

const IncomesController = () => import('#controllers/incomes_controller')
const ExpensesController = () => import('#controllers/expenses_controller')
const FinancialsController = () => import('#controllers/financials_controller')

router.get('/', async () => {
  return {
    hello: 'world',
  }
})

router.post('/incomes', [IncomesController, 'store'])
router.put('/incomes/:id', [IncomesController, 'update'])
router.delete('/incomes/:id', [IncomesController, 'destroy'])

router.post('/expenses', [ExpensesController, 'store'])
router.put('/expenses/:id', [ExpensesController, 'update'])
router.delete('/expenses/:id', [ExpensesController, 'destroy'])

router.get('/financials/summary', [FinancialsController, 'summary'])
router.get('/financials/history', [FinancialsController, 'history'])

// Swagger docs
router.get('/swagger', async () => {
  return AutoSwagger.default.docs(router.toJSON(), swagger)
})

router.get('/docs', async () => {
  return AutoSwagger.default.ui('/swagger', swagger)
})
