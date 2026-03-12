import { createRouter, createWebHistory } from 'vue-router'
import HomeView from "@/views/public/HomeView.vue";
import InstrumentsView from "@/views/public/InstrumentsView.vue";
import InstrumentDetailsView from "@/views/public/InstrumentDetailsView.vue";
import LendingView from "@/components/lending/LendingView.vue";

const router = createRouter({
    history: createWebHistory(import.meta.env.BASE_URL),
    routes: [
        {
            path: '/',
            name: 'home',
            component: ()=> import('@/views/public/HomeView.vue'),
            meta: {
                title: 'Kezdőlap'
            }
        },
        {
            path: '/instruments',
            name: 'instruments',
            component: ()=> import('@/views/public/InstrumentsView.vue'),
            meta: {
                title: 'Hangszerek'
            }
        },
        {
            path: '/instruments/:id',
            name: 'instrument-details',
            props: true,
            component: ()=> import('@/views/public/InstrumentDetailsView.vue'),
            meta: {
                title: 'Részletek'
            }
        },
        {
            path: '/lendings',
            name: 'lendings',
            component: ()=> import('@/views/app/LendingDetailsView.vue'),
            meta: {
                title: 'Kölcsönzéseim'
            }
        }
    ],
})
router.beforeEach((to, from, next) => {
    document.title = to.meta.title + ' - Kölcsönző'
    next()
})
export default router