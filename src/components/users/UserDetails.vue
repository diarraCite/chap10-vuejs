<template>
  <main class="container py-5">

    <button class="btn btn-light rounded-pill mb-4" @click="router.push('/users')">
      <i class="bi bi-arrow-left me-2"></i>Retour</button>

    <div v-if="loading" class="text-center py-5">
      <div class="spinner-border text-primary"></div>
    </div>

    <div v-else-if="user" class="card border-0 shadow-sm rounded-4">

      <div class="card-header bg-primary text-white p-4">
        <h1 class="fw-bold mb-0">Détails de l'utilisateur</h1>
      </div>

      <div class="card-body p-4">

        <div class="text-center mb-4">
          <img :src="user.photo" :alt="user.nom" class="rounded-circle user-photo mb-3" crossorigin="anonymous">

          <h1 class="fw-bold">{{ user.prenom }} {{ user.nom }}</h1>

          <p class="text-muted"><i class="bi bi-envelope me-2"></i>{{ user.email }}</p>

          <span class="badge bg-primary rounded-pill"> Utilisateur #{{ user.id }}</span>
        </div>

        <hr>

        <h5 class="fw-bold mb-4">Informations personnelles</h5>

        <div class="row g-4">
          <div class="col-md-6">
            <label>Nom</label> <p>{{ user.nom }}</p>
          </div>

          <div class="col-md-6">
            <label>Prénom</label><p>{{ user.prenom }}</p>
          </div>

          <div class="col-md-6">
            <label>Email</label><p>{{ user.email }}</p>
          </div>

          <div class="col-md-6">
            <label>Date de naissance</label><p>{{ user.naissance }}</p>
          </div>

          <div class="col-md-6">
            <label>Conduite</label>
            <span class="badge" :class="user.conduite==='excellente' ? 'bg-success' :user.conduite==='bonne'?'bg-warning': 'bg-danger text-dark'">
              {{ user.conduite}}
            </span>
          </div>
        </div>

        <hr class="my-4">

        <h5 class="fw-bold mb-4">
          <i class="bi bi-gear text-primary me-2"></i>
          Gestion des rôles et matières
        </h5>

        <div class="row g-3">

          <!-- Ajouter un rôle -->
          <div class="col-md-6">
            <button class="btn btn-outline-primary w-100 p-3 rounded-4" @click="ajouterRole">
              <i class="bi bi-person-plus fs-3 d-block mb-2"></i>
              <strong>Ajouter un rôle</strong>
              <small class="d-block text-muted mt-1">
                Attribuer un rôle à cet utilisateur
              </small>
            </button>
          </div>

          <!-- Ajouter une matière -->
          <div class="col-md-6">
            <button class="btn btn-outline-success w-100 p-3 rounded-4" @click="ajouterMatiere">
              <i class="bi bi-book fs-3 d-block mb-2"></i>
              <strong>Ajouter une matière</strong>
              <small class="d-block text-muted mt-1">
                Associer une matière à cet utilisateur
              </small>
            </button>
          </div>

        </div>

        <hr class="my-4">

        <div class="d-flex justify-content-end gap-2">

          <button class="btn btn-outline-warning rounded-pill" @click="modifierUser">
            <i class="bi bi-pencil me-2"></i>Modifier</button>

          <button class="btn btn-outline-danger rounded-pill" @click="supprimerUser">
            <i class="bi bi-trash me-2"></i>Supprimer </button>

        </div>

      </div>
    </div>

    <div v-else class="alert alert-warning">Utilisateur introuvable.</div>

  </main>
</template>

<script setup>
import useUsers from '@/services/UserServices';
import { ref, onBeforeMount } from 'vue';
import { useRoute, useRouter } from 'vue-router';
const { getUserById } = useUsers()
const user = ref({})
const route = useRoute()
const router= useRouter()

const { id } = route.params

onBeforeMount(() => {
  getUserById(id)
    .then(data => user.value = data)
    .catch(err => console.log("Erreur de lecture", err))

})

function ajouterRole(){
  router.push(`/users/${id}/roles`)
}
</script>

<style scoped>
.user-photo {
  width: 130px;
  height: 130px;
  object-fit: cover;
  border: 5px solid #f1f3f5;
}

label {
  display: block;
  color: #888;
  font-size: 14px;
  margin-bottom: 5px;
}

button {
  transition: all 0.3s ease;
}

button:hover {
  transform: translateY(-3px);
}
</style>
