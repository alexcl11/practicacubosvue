<template>
<div class="container">
    <h1>Perfil Usuario</h1>
    <div class="container">    
        <div class="row">                
            <div class="card col-2" style="width: 18rem;">
                <div class="card-body">
                    <h5 class="card-title"><span class="badge text-bg-secondary">ID {{usuario.idUsuario}}</span></h5>
                    <span class="badge text-bg-secondary">Nombre: {{usuario.nombre}}</span>
                    <h6 class="card-subtitle my-2 text-body-secondary">email: {{usuario.email}}</h6>
                </div>
            </div>
            <div class="col-5">
                <form @submit.prevent="comprarCubo()">
                    <label>Comprar cubo: </label>
                    <select class="form-select" v-model="idCuboCompra">
                        <option v-for="cubo of cubos" :key="cubo" :value=cubo.idCubo>{{cubo.idCubo}} - {{cubo.nombre}}</option>
                        
                    </select>
                    <button class="my-2 btn btn-primary">Comprar</button>
                </form>
            </div>
        </div>       
    </div>
    <h3 class="my-3">Compras realizadas: </h3>
    
    <div class="container" v-if="compras">
            <ul class="list-group my-2" v-for="compra of compras" :key="compra">
                <li class="list-group-item"><span class="badge text-bg-secondary">ID Cubo </span> {{compra.idCubo}}</li>
                <li class="list-group-item"><span class="badge text-bg-secondary">Nº Pedido </span>{{compra.idPedido}}</li>
                <li class="list-group-item"><span class="badge text-bg-secondary">ID Usuario</span> {{compra.idUsuario}}</li>
                <li class="list-group-item"><span class="badge text-bg-secondary">Fecha </span> {{compra.fechaPedido}}</li>
            </ul>            
    </div>
    

</div>
</template>

<script>
import ServiciosCubo from '@/services/ServiciosCubo'
const servicio = new ServiciosCubo 
export default {
    name: "PerfilComponent",
    data(){
        return{
            usuario: {},
            compras: [],       
            cubos: [],
            idCuboCompra: ""   
        }
    },
    mounted(){
        if(!sessionStorage.getItem("token")){
            this.$router.push("/login")
            return
        }
        servicio.getCompras().then(response => {
            this.compras = response.data
        })
        servicio.getPerfilUsuario().then(response => {
            this.usuario = response.data
        })
        servicio.getCubos().then(response => {
            this.cubos = response.data
        })
    },
    methods: {
        comprarCubo(){
            let idCubo = parseInt(this.idCuboCompra)
            console.log("IDCubocompra: "+this.idCuboCompra)
            servicio.comprarCubo(idCubo).then(response => {
                console.log(response)
                alert("Compra realizada con éxito!")
                servicio.getCompras().then(response => {
                    this.compras = response.data
                })
            })
        }
    }
}
</script>

<style>

</style>