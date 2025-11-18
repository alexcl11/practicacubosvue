<template>
    <form @submit.prevent="getToken()">
        <div class="mb-3">
            <label class="form-label">Email</label>
            <input type="email" class="form-control" v-model="email">
        </div>
        <div class="mb-3">
            <label class="form-label">Password</label>
            <input type="password" class="form-control" v-model="password">
        </div>
        <button type="submit" class="btn btn-primary">Iniciar sesión</button>
    </form>
</template>

<script>
import ServiciosCubo from '@/services/ServiciosCubo'
const servicio = new ServiciosCubo
export default {
    name: "LoginComponent",
    data(){
        return{
            email: "",
            password: ""
        }
    },
    methods: {
        getToken(){
            let user = {
                email: this.email,
                password: this.password
            }   
            servicio.getToken(user)
            this.$router.push("/perfil")
        }
    }
}
</script>

<style>

</style>