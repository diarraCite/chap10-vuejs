<template>
  <main>
    <div class="card" style="width: 18rem;">
      <img :src="departement.image" :alt="departement.nom" crossorigin="anonymous" class="card-img-top" />
      <div class="card-body">
        <h1 class="card-title">{{ departement.nom }}</h1>
        <p class="card-text">{{ departement.histoire }}</p>
        <div class="d-flex justify-content-around">
          <button class="btn btn-success">Edit</button>
          <button class="btn btn-danger">Supprimer</button>
        </div>
        
      </div>
    </div>
  </main>
</template>

<script setup>
import { ref, onBeforeMount } from 'vue';
import useDepartments from '@/services/DepartmentServices';
import { useRoute } from 'vue-router';

const route = useRoute()

const { id } = route.params
const { getDepartmentById } = useDepartments()

const departement = ref({});

onBeforeMount(() => {
  getDepartmentById(id)
    .then(data => departement.value = data)
    .catch(err => console.log("erreur details departement", err))
})

</script>

<style lang="css" scoped></style>