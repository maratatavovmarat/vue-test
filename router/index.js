import { createRouter, createWebHistory } from 'vue-router';
import Incomes from '../views/Incomes.vue';
import Orders from '../views/Orders.vue';
import Sales from '../views/Sales.vue';
import Stocks from '../views/Stocks.vue';


const routes = [
  {
    path: '/incomes',
    name: 'Incomes',
    component: Incomes
  },
  {
    path: '/orders',
    name: 'Orders',
    component: Orders
  },
  {
    path: '/sales',
    name: 'Sales',
    component: Sales
  },
  {
    path: '/stocks',
    name: 'Stocks',
    component: Stocks
  }
];

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes
});

export default router;
