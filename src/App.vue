<script setup>
import { RouterLink, RouterView } from 'vue-router'
import Navigation from "@/components/Navigation.vue";
import Header from "@/components/Header.vue";
import MainView from "@/views/MainView.vue";

</script>

<template>
  <div class="lg:flex">
    <Navigation/>
    <div class="w-full">
      <Header/>
      <MainView/>
    </div>
  </div>

<!--  <RouterView />-->
</template>

<style scoped>

</style>
