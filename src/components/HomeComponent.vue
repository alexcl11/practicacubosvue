<template>
  <div class="container">
    
        <div class="row" >                
           
            <div class="card col-2" style="width: 18rem;" v-for="cubo of cubos" :key="cubo">
                <img :src="cubo.imagen" class="card-img-top" alt="...">
                <div class="card-body">
                    <h5 class="card-title"><span class="badge text-bg-secondary">ID {{cubo.idCubo}} </span>{{cubo.nombre}}</h5>
                    <span class="badge text-bg-secondary">{{cubo.color}}</span>
                    <h6 class="card-subtitle my-2 text-body-secondary">Marca: {{cubo.marca}}</h6>
                    <h6 class="card-subtitle mb-2 text-body-secondary">Modelo: {{cubo.modelo}}</h6>
                    <h6 class="card-subtitle mb-2 text-body-secondary">Precio: {{cubo.precio}} €</h6>
                    <h6 class="card-subtitle mb-2 text-body-secondary">Valoración: {{cubo.valoracion}}/5</h6>
                </div>
            </div>
       
        </div>
       
</div>
</template>

<script>
import ServiciosCubos from './../services/ServiciosCubo'
const servicio = new ServiciosCubos()
export default {
    name: "HomeComponent",
    data(){
        return{
            cubos: []
        }
    },
    mounted(){
        servicio.getCubos().then(response => {
            this.cubos = response.data
        })
    }
}
</script>

<style>

</style>