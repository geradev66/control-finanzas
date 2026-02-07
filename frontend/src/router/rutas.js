import { createWebHistory, createRouter } from "vue-router";
import Transacciones from "../pages/Transacciones.vue";
import General from "../pages/General.vue";

const routes = [
    
    {
        path: "/",
        component: General
    },
    {
        path: "/transacciones",
        component: Transacciones
    }
]

const router = createRouter({
    history: createWebHistory(),
    routes
})

export default router;