
<template>
  <main class="container py-5 user-page">

    <button class="btn btn-back rounded-pill mb-4" @click="router.push('/users')">
      <i class="bi bi-arrow-left me-2"></i>Retour
    </button>

    <div v-if="loading" class="text-center py-5">
      <div class="spinner-border text-primary"></div>
    </div>

    <div v-else-if="user" class="card profile-card border-0">

      <!-- En-tête -->
      <div class="profile-header">
        <div>
          <span class="header-label">
            <i class="bi bi-person-badge me-2"></i>ESPACE ADMINISTRATION
          </span>
          <h1>Détails de l'utilisateur</h1>
          <p>Consultez et gérez les informations de votre utilisateur.</p>
        </div>
        <i class="bi bi-person-circle header-icon"></i>
      </div>

      <div class="card-body p-4 p-md-5">

        <!-- Profil -->
        <div class="text-center profile-section">

          <div class="avatar-wrapper">
            <img :src="user.photo" :alt="user.nom"
              class="rounded-circle user-photo" crossorigin="anonymous">
          </div>

          <h2 class="user-name">{{ user.prenom }} {{ user.nom }}</h2>

          <p class="user-email">
            <i class="bi bi-envelope me-2"></i>{{ user.email }}
          </p>

          <span class="user-id">
            <i class="bi bi-hash"></i>
            Utilisateur #{{ user.id }}
          </span>
        </div>

        <hr class="custom-divider">

        <!-- Informations personnelles -->
        <div class="section-title">
          <div class="section-icon">
            <i class="bi bi-person-vcard"></i>
          </div>
          <div>
            <h5>Informations personnelles</h5>
            <p>Informations générales de l'utilisateur</p>
          </div>
        </div>

        <div class="row g-3 mt-2">

          <div class="col-md-6">
            <div class="info-card">
              <i class="bi bi-person info-icon"></i>
              <div>
                <label>Nom</label>
                <p>{{ user.nom }}</p>
              </div>
            </div>
          </div>

          <div class="col-md-6">
            <div class="info-card">
              <i class="bi bi-person-fill info-icon"></i>
              <div>
                <label>Prénom</label>
                <p>{{ user.prenom }}</p>
              </div>
            </div>
          </div>

          <div class="col-md-6">
            <div class="info-card">
              <i class="bi bi-envelope info-icon"></i>
              <div>
                <label>Email</label>
                <p>{{ user.email }}</p>
              </div>
            </div>
          </div>

          <div class="col-md-6">
            <div class="info-card">
              <i class="bi bi-calendar-event info-icon"></i>
              <div>
                <label>Date de naissance</label>
                <p>{{ user.naissance }}</p>
              </div>
            </div>
          </div>

          <div class="col-md-6">
            <div class="info-card">
              <i class="bi bi-star info-icon"></i>
              <div>
                <label>Conduite</label>
                <span class="badge conduct-badge"
                  :class="user.conduite==='excellente' ? 'bg-success' :user.conduite==='bonne'?'bg-warning text-dark': 'bg-danger'">
                  {{ user.conduite }}
                </span>
              </div>
            </div>
          </div>

        </div>

        <hr class="custom-divider">

        <!-- Gestion -->
        <div class="section-title">
          <div class="section-icon purple-icon">
            <i class="bi bi-gear"></i>
          </div>
          <div>
            <h5>Gestion des rôles et matières</h5>
            <p>Gérez les attributions de cet utilisateur</p>
          </div>
        </div>

        <div class="row g-3 mt-2">

          <div class="col-md-6">
            <button class="management-card role-card"
              @click="ajouterRole">
              <div class="management-icon">
                <i class="bi bi-person-plus"></i>
              </div>
              <div class="management-content">
                <strong>Ajouter un rôle</strong>
                <small>Attribuer un rôle à cet utilisateur</small>
              </div>
              <i class="bi bi-arrow-right-circle arrow-icon"></i>
            </button>
          </div>

          <div class="col-md-6">
            <button class="management-card subject-card"
              @click="ajouterMatiere">
              <div class="management-icon">
                <i class="bi bi-book"></i>
              </div>
              <div class="management-content">
                <strong>Ajouter une matière</strong>
                <small>Associer une matière à cet utilisateur</small>
              </div>
              <i class="bi bi-arrow-right-circle arrow-icon"></i>
            </button>
          </div>

        </div>

        <hr class="custom-divider">

        <!-- Actions -->
        <div class="actions-section">
          <div>
            <h5>Actions du compte</h5>
            <p>Gérer les informations de cet utilisateur</p>
          </div>

          <div class="d-flex gap-2 action-buttons">

            <button class="btn btn-edit rounded-pill"
              @click="modifierUser">
              <i class="bi bi-pencil-square me-2"></i>Modifier
            </button>

            <button class="btn btn-delete rounded-pill"
              @click="supprimerUser">
              <i class="bi bi-trash3 me-2"></i>Supprimer
            </button>

          </div>
        </div>

      </div>
    </div>

    <div v-else class="alert alert-warning rounded-4 p-4">
      <i class="bi bi-exclamation-triangle me-2"></i>
      Utilisateur introuvable.
    </div>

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
.user-page {
  max-width: 1100px;
}

/* Retour */
.btn-back {
  background: white;
  border: 1px solid #e2e8f0;
  color: #475569;
  padding: 11px 22px;
  font-weight: 600;
  transition: .3s;
}

.btn-back:hover {
  background: #eff6ff;
  color: #2563eb;
  transform: translateX(-3px);
}

/* Carte principale */
.profile-card {
  border-radius: 22px;
  overflow: hidden;
  background: white;
  box-shadow: 0 10px 40px rgba(15, 23, 42, .07);
}

/* Header */
.profile-header {
  background: linear-gradient(120deg, #1e40af, #2563eb, #4f46e5);
  padding: 35px 42px;
  color: white;
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.header-label {
  font-size: 11px;
  letter-spacing: 2px;
  font-weight: 700;
  opacity: .8;
}

.profile-header h1 {
  font-size: 28px;
  font-weight: 800;
  margin: 12px 0 7px;
}

.profile-header p {
  margin: 0;
  opacity: .8;
  font-size: 14px;
}

.header-icon {
  font-size: 75px;
  opacity: .2;
}

/* Profil */
.profile-section {
  padding: 5px 0 15px;
}

.avatar-wrapper {
  display: inline-block;
  padding: 5px;
  border-radius: 50%;
  background: linear-gradient(135deg, #3b82f6, #a78bfa);
  margin-bottom: 15px;
}

.user-photo {
  width: 135px;
  height: 135px;
  object-fit: cover;
  border: 5px solid white;
}

.user-name {
  color: #1e293b;
  font-weight: 800;
  font-size: 26px;
}

.user-email {
  color: #64748b;
  font-size: 14px;
}

.user-id {
  display: inline-block;
  background: #eff6ff;
  color: #2563eb;
  padding: 7px 16px;
  border-radius: 30px;
  font-size: 12px;
  font-weight: 700;
}

/* Séparateurs */
.custom-divider {
  border-color: #e9edf3;
  margin: 30px 0;
}

/* Titres */
.section-title {
  display: flex;
  align-items: center;
  gap: 14px;
  margin-bottom: 10px;
}

.section-title h5 {
  color: #1e293b;
  font-weight: 800;
  margin-bottom: 4px;
}

.section-title p {
  color: #94a3b8;
  font-size: 13px;
  margin: 0;
}

.section-icon {
  width: 45px;
  height: 45px;
  background: #eff6ff;
  color: #2563eb;
  display: flex;
  align-items: center;
  justify-content: center;
  border-radius: 13px;
  font-size: 20px;
}

.purple-icon {
  background: #f3e8ff;
  color: #9333ea;
}

/* Informations */
.info-card {
  min-height: 85px;
  display: flex;
  align-items: center;
  gap: 15px;
  padding: 17px;
  border: 1px solid #edf0f5;
  border-radius: 15px;
  background: #fafbfc;
  transition: .3s;
}

.info-card:hover {
  background: #f5f8ff;
  border-color: #bfdbfe;
  transform: translateY(-3px);
}

.info-icon {
  width: 42px;
  height: 42px;
  flex-shrink: 0;
  display: flex;
  align-items: center;
  justify-content: center;
  border-radius: 12px;
  background: white;
  color: #3b82f6;
  font-size: 19px;
}

.info-card label {
  display: block;
  color: #94a3b8;
  font-size: 12px;
  margin-bottom: 5px;
}

.info-card p {
  color: #334155;
  font-size: 14px;
  font-weight: 700;
  margin: 0;
  overflow-wrap: anywhere;
}

.conduct-badge {
  padding: 6px 13px;
  border-radius: 20px;
  font-size: 12px;
}

/* Gestion */
.management-card {
  width: 100%;
  min-height: 105px;
  display: flex;
  align-items: center;
  gap: 15px;
  padding: 18px;
  border: 1px solid #e2e8f0;
  border-radius: 16px;
  background: white;
  text-align: left;
  transition: .3s;
}

.management-card:hover {
  transform: translateY(-5px);
  box-shadow: 0 10px 25px rgba(15, 23, 42, .07);
}

.role-card:hover {
  border-color: #93c5fd;
  background: #f8fbff;
}

.subject-card:hover {
  border-color: #86efac;
  background: #f5fff8;
}

.management-icon {
  width: 48px;
  height: 48px;
  flex-shrink: 0;
  display: flex;
  align-items: center;
  justify-content: center;
  background: #eff6ff;
  color: #2563eb;
  border-radius: 13px;
  font-size: 22px;
}

.subject-card .management-icon {
  background: #dcfce7;
  color: #16a34a;
}

.management-content {
  flex: 1;
}

.management-content strong {
  display: block;
  color: #1e293b;
  font-size: 14px;
}

.management-content small {
  display: block;
  color: #94a3b8;
  font-size: 12px;
  margin-top: 5px;
}

.arrow-icon {
  color: #94a3b8;
  font-size: 20px;
}

/* Actions */
.actions-section {
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 15px;
}

.actions-section h5 {
  color: #1e293b;
  font-weight: 800;
  font-size: 15px;
  margin-bottom: 5px;
}

.actions-section p {
  color: #94a3b8;
  font-size: 13px;
  margin: 0;
}

.action-buttons .btn {
  padding: 10px 20px;
  font-size: 13px;
  font-weight: 700;
  transition: .3s;
}

.btn-edit {
  background: #fff7ed;
  border: 1px solid #fed7aa;
  color: #ea580c;
}

.btn-edit:hover {
  background: #ea580c;
  color: white;
}

.btn-delete {
  background: #fef2f2;
  border: 1px solid #fecaca;
  color: #dc2626;
}

.btn-delete:hover {
  background: #dc2626;
  color: white;
}

/* Responsive */
@media (max-width: 768px) {
  .profile-header {
    padding: 28px 22px;
  }

  .profile-header h1 {
    font-size: 23px;
  }

  .header-icon {
    font-size: 45px;
  }

  .actions-section {
    flex-direction: column;
    align-items: flex-start;
  }

  .action-buttons {
    width: 100%;
  }

  .action-buttons .btn {
    flex: 1;
  }
}

@media (max-width: 400px) {
  .header-icon {
    display: none;
  }

  .action-buttons {
    flex-direction: column;
  }
}
</style>
