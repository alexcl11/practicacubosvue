<template>
  <h1></h1>
</template>

<script>
export default {    
    name: "CerrarSesionComponent",
    mounted(){
        sessionStorage.removeItem("token")
        this.$router.push("/login")
    }
}
</script>

<style>

</style>