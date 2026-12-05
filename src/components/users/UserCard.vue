
<template>
  <div class="col-12 col-md-6 col-lg-4">
    <div class="card border-0 shadow-sm rounded-4 h-100 user-card">
      <div class="card-body text-center p-4">

        <img :src="user.photo" :alt="user.nom"
          class="rounded-circle shadow-sm mb-3 user-photo"
          crossorigin="anonymous">

        <h5 class="fw-bold mb-1"> {{ user.prenom }} {{ user.nom }}</h5>

        <p class="text-muted small mb-3"><i class="bi bi-envelope me-2"></i>
          {{ user.email }}</p>

        <hr>

        <div class="text-start">

          <div class="d-flex justify-content-between mb-3">
            <span class="text-muted">
              <i class="bi bi-calendar me-2"></i>Naissance</span>
            <strong>{{ user.naissance }}</strong>
          </div>

          <div class="d-flex justify-content-between">
            <span class="text-muted">
              <i class="bi bi-car-front me-2"></i>
              Conduite
            </span>

            <span
              class="badge rounded-pill px-3 py-2"
              :class="user.conduite==='excellente' ? 'bg-success' :user.conduite==='bonne'?'bg-warning': 'bg-danger text-dark'"
            >
              {{ user.conduite }}
            </span>
          </div>

        </div>

        <hr>

        <!-- Boutons -->
        <div class="d-flex justify-content-center gap-2">

          <button
            class="btn btn-outline-primary btn-sm rounded-pill"
            @click="$emit('voir', user.id)"
          >
            <i class="bi bi-eye"></i> Voir </button>

          <button
            class="btn btn-outline-warning btn-sm rounded-pill"
            @click="$emit('modifier', user.id)"
          >
            <i class="bi bi-pencil"></i> Modifier
          </button>

          <button
            class="btn btn-outline-danger btn-sm rounded-pill"
            @click="$emit('supprimer', user.id)"
          >
            <i class="bi bi-trash"></i> Supprimer
          </button>

        </div>

      </div>
    </div>
  </div>
</template>

<script setup>
defineProps({
  user: {
    type: Object,
    required: true
  }
})

defineEmits(['voir', 'modifier', 'supprimer'])
</script>

<style scoped>
.user-card {
  transition: all 0.3s ease;
}

.user-card:hover {
  transform: translateY(-6px);
  box-shadow: 0 10px 25px rgba(0,0,0,0.10) !important;
}

.user-photo {
  width: 110px;
  height: 110px;
  object-fit: cover;
  border: 4px solid #f1f3f5;
}
</style>
