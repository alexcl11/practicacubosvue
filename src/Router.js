import { createRouter, createWebHistory } from "vue-router"
import HomeComponent from './components/HomeComponent.vue'
import LoginComponent from './components/LoginComponent.vue'
import PerfilComponent from './components/PerfilComponent.vue'
import MarcaComponent from './components/MarcaComponent.vue'
import CerrarSesionComponent from './components/CerrarSesionComponent.vue'
const myRoutes = [
    {path:"/", component: HomeComponent},
    {path:"/login", component: LoginComponent},
    {path:"/perfil", component: PerfilComponent},
    {path:"/marca/:marca", component: MarcaComponent},
    {path:"/cerrarsesion", component: CerrarSesionComponent},
    
]

const router = createRouter({
    history: createWebHistory(),
    routes: myRoutes
})
export default router