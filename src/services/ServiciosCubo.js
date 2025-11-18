import { Global } from "@/Global";
import axios from "axios";

export default class ServiciosCubo{
    urlCubos = Global.urlCubos
    getCubos(){
        let request = "api/cubos"
        return axios.get(this.urlCubos+request)
    }
    getMarcas(){
        let request = "api/cubos/marcas"
        return axios.get(this.urlCubos+request)
    }
    getCubosMarca(marca){
        let request = "api/cubos/cubosmarca/"+marca;
        return axios.get(this.urlCubos+request)
    }
    getToken(user){
        let request = "api/manage/login";            
        axios.post(this.urlCubos+request, user).then(response => {
            sessionStorage.setItem("token", response.data.response)
        })
    }
    getPerfilUsuario(){
        let request = "api/manage/perfilusuario"
        let header = {"Authorization": "bearer "+sessionStorage.getItem("token")}
        return axios.get(this.urlCubos+request, {headers: header})
    }
    getCompras(){
        let request = "api/compra/comprasusuario"
        let header = {"Authorization": "bearer "+sessionStorage.getItem("token")}
        return axios.get(this.urlCubos+request, {headers: header})
    }
    comprarCubo(idCubo){
        let request = "api/compra/insertarpedido/"+idCubo
        console.log(idCubo)
        let header = {"Authorization": "bearer "+sessionStorage.getItem("token")}
        console.log("TOKEN:"+sessionStorage.getItem("token"))
        console.log("header: "+JSON.stringify(header))        
        return axios.post(this.urlCubos+request,null,{headers: header})
    }
}