<template>
  <nav class="navbar navbar-expand-lg bg-body-tertiary">
  <div class="container-fluid">
    <router-link class="navbar-brand" to="/">PrácticaCubos</router-link>
    <button class="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarSupportedContent" aria-controls="navbarSupportedContent" aria-expanded="false" aria-label="Toggle navigation">
      <span class="navbar-toggler-icon"></span>
    </button>
    <div class="collapse navbar-collapse" id="navbarSupportedContent">
      <ul class="navbar-nav me-auto mb-2 mb-lg-0">
        <li class="nav-item">
          <router-link class="nav-link active" aria-current="page" to="/">Home</router-link>
        </li>
        <li class="nav-item dropdown">
          <router-link class="nav-link dropdown-toggle" role="button" data-bs-toggle="dropdown" aria-expanded="false">
            Marcas
          </router-link>
          <ul class="dropdown-menu" >           
            <li v-for="marca of marcas" :key="marca"><router-link class="dropdown-item" :to="`/marca/${marca}`">{{marca}}</router-link></li>
          </ul>
        </li>
        <li class="nav-item">
          <router-link class="nav-link" to='/login'>Login</router-link>
        </li>        
        <li class="nav-item">
          <router-link class="nav-link" to='/perfil'>Perfil</router-link>
        </li>   
        <li class="nav-item dropdown">
          <router-link class="nav-link dropdown-toggle" role="button" data-bs-toggle="dropdown" aria-expanded="false">
            Seguridad
          </router-link>
          <ul class="dropdown-menu">
            <li><router-link class="dropdown-item" to="/cerrarsesion">Cerrar sesión</router-link></li>            
          </ul>
        </li>
      </ul>
    </div>
  </div>
</nav>
</template>

<script>
import ServiciosCubo from '@/services/ServiciosCubo'
const servicio = new ServiciosCubo
export default {
    name: "MenuComponent",
    data(){
        return{
            marcas: []
        }
    },
    mounted(){
        servicio.getMarcas().then(response => {
            this.marcas=response.data
        })
    }
}
</script>

<style>

</style>