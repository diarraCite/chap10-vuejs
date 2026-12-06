
<template>
  <main class="users-page">
    <div class="page-container">

      <!-- En-tête -->
      <header class="page-header">
        <div class="header-content">
          <div class="header-icon">
            <i class="bi bi-people-fill"></i>
          </div>
          <div>
            <h1>Nos utilisateurs</h1>
            <p>Consultez et gérez les utilisateurs de votre application.</p>
          </div>
        </div>

        <button class="btn-add" @click="goToAdd">
          <i class="bi bi-person-plus-fill"></i>
          Ajouter un utilisateur
        </button>
      </header>

      <!-- Statistiques -->
      <section class="stats-grid">
        <div class="stat-card">
          <div class="stat-icon">
            <i class="bi bi-people"></i>
          </div>
          <div>
            <span class="stat-label">Total utilisateurs</span>
            <h2>{{ users.length }}</h2>
          </div>
        </div>

        <div class="stat-card">
          <div class="stat-icon search-stat-icon">
            <i class="bi bi-search"></i>
          </div>
          <div>
            <span class="stat-label">Résultats affichés</span>
            <h2>{{ filteredUsers.length }}</h2>
          </div>
        </div>
      </section>

      <!-- Liste -->
      <section class="users-section">
        <div class="section-header">
          <div>
            <h2>Liste des utilisateurs</h2>
            <p>Retrouvez rapidement un utilisateur.</p>
          </div>

          <span class="users-count">
            {{ filteredUsers.length }} résultat(s)
          </span>
        </div>

        <!-- Recherche -->
        <div class="search-wrapper">
          <i class="bi bi-search"></i>
          <input
            v-model="searchQuery"
            type="text"
            placeholder="Rechercher par nom, email..."
            aria-label="Rechercher un utilisateur"
          />
          <button
            v-if="searchQuery"
            type="button"
            class="clear-search"
            @click="searchQuery = ''"
            aria-label="Effacer la recherche"
          >
            <i class="bi bi-x-circle-fill"></i>
          </button>
        </div>

        <!-- Chargement -->
        <div v-if="isLoading" class="loading-state">
          <div class="loader"></div>
          <p>Chargement des utilisateurs...</p>
        </div>

        <!-- Erreur -->
        <div v-else-if="errorMessage" class="empty-state">
          <i class="bi bi-exclamation-circle"></i>
          <h3>Impossible de charger les utilisateurs</h3>
          <p>{{ errorMessage }}</p>
          <button class="btn-retry" @click="loadUsers">
            <i class="bi bi-arrow-clockwise"></i>
            Réessayer
          </button>
        </div>

        <!-- Liste vide -->
        <div v-else-if="users.length === 0" class="empty-state">
          <i class="bi bi-people"></i>
          <h3>Aucun utilisateur</h3>
          <p>Commencez par ajouter votre premier utilisateur.</p>
          <button class="btn-add empty-add" @click="goToAdd">
            <i class="bi bi-person-plus"></i>
            Ajouter un utilisateur
          </button>
        </div>

        <!-- Aucun résultat -->
        <div v-else-if="filteredUsers.length === 0" class="empty-state">
          <i class="bi bi-search"></i>
          <h3>Aucun résultat trouvé</h3>
          <p>Essayez avec un autre nom ou une autre adresse email.</p>
          <button class="btn-retry" @click="searchQuery = ''">
            Effacer la recherche
          </button>
        </div>

        <!-- Cartes utilisateurs -->
        <div v-else class="users-grid">
          <UserCard
            v-for="user in filteredUsers"
            :key="user.id"
            :user="user"
            @voir="goToDetails"
            @modifier="goToUpdate"
            @supprimer="removeUser"
          />
        </div>
      </section>

    </div>
  </main>
</template>

<script setup>
import { ref, computed, onBeforeMount } from 'vue'
import { useRouter } from 'vue-router'
import UserCard from './UserCard.vue'
import useUsers from '@/services/UserServices'

const { getAllUsers, deleteUser } = useUsers()
const router = useRouter()

const users = ref([])
const searchQuery = ref('')
const isLoading = ref(false)
const errorMessage = ref('')

const filteredUsers = computed(() => {
  const query = searchQuery.value.trim().toLowerCase()

  if (!query) return users.value

  return users.value.filter(user => {
    const searchableFields = [
      user.nom,
      user.prenom,
      user.name,
      user.email,
      user.telephone
    ]

    return searchableFields.some(field =>
      String(field ?? '').toLowerCase().includes(query)
    )
  })
})

async function loadUsers() {
  isLoading.value = true
  errorMessage.value = ''

  try {
    const data = await getAllUsers()
    users.value = data.users || []
  } catch (error) {
    console.error('Erreur lors du chargement des utilisateurs :', error)
    errorMessage.value = 'Une erreur est survenue. Veuillez réessayer.'
  } finally {
    isLoading.value = false
  }
}

function goToUpdate(id) {
  router.push(`/users/${id}/add-or-update`)
}

function goToAdd() {
  router.push('/users/add-or-update')
}

async function removeUser(id) {
  const confirmed = confirm(
    'Voulez-vous vraiment supprimer cet utilisateur ?'
  )

  if (!confirmed) return

  try {
    await deleteUser(id)
    users.value = users.value.filter(user => user.id !== id)
  } catch (error) {
    console.error('Erreur lors de la suppression :', error)
    alert('Impossible de supprimer cet utilisateur. Veuillez réessayer.')
  }
}

function goToDetails(id) {
  router.push(`/users/${id}/details`)
}

onBeforeMount(loadUsers)
</script>

<style scoped>
.users-page {
  min-height: 100vh;
  padding: 40px 20px;
  background: #f4f6fb;
}

.page-container {
  max-width: 1250px;
  margin: 0 auto;
}

/* En-tête */
.page-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 20px;
  margin-bottom: 30px;
}

.header-content {
  display: flex;
  align-items: center;
  gap: 17px;
}

.header-icon {
  display: flex;
  align-items: center;
  justify-content: center;
  width: 62px;
  height: 62px;
  color: white;
  font-size: 27px;
  background: linear-gradient(135deg, #667eea, #764ba2);
  border-radius: 18px;
  box-shadow: 0 8px 20px rgba(102, 126, 234, 0.25);
}

.header-content h1 {
  margin: 0 0 7px;
  color: #26324b;
  font-size: 28px;
  font-weight: 750;
}

.header-content p {
  margin: 0;
  color: #8992a5;
  font-size: 14px;
}

.btn-add {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 9px;
  padding: 12px 20px;
  color: white;
  background: linear-gradient(135deg, #667eea, #764ba2);
  border: none;
  border-radius: 11px;
  font-size: 13px;
  font-weight: 650;
  cursor: pointer;
  box-shadow: 0 5px 14px rgba(102, 126, 234, 0.2);
  transition: all 0.25s ease;
}

.btn-add:hover {
  transform: translateY(-3px);
  box-shadow: 0 8px 20px rgba(102, 126, 234, 0.3);
}

/* Statistiques */
.stats-grid {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 220px));
  gap: 18px;
  margin-bottom: 30px;
}

.stat-card {
  display: flex;
  align-items: center;
  gap: 15px;
  padding: 20px;
  background: white;
  border: 1px solid #edf0f6;
  border-radius: 15px;
  box-shadow: 0 5px 20px rgba(35, 48, 75, 0.04);
}

.stat-icon {
  display: flex;
  align-items: center;
  justify-content: center;
  width: 48px;
  height: 48px;
  color: #667eea;
  background: #f0f2ff;
  border-radius: 13px;
  font-size: 21px;
}

.search-stat-icon {
  color: #764ba2;
  background: #f5effb;
}

.stat-label {
  color: #929bad;
  font-size: 12px;
}

.stat-card h2 {
  margin: 4px 0 0;
  color: #303b55;
  font-size: 25px;
  font-weight: 750;
}

/* Section utilisateurs */
.users-section {
  padding: 28px;
  background: white;
  border: 1px solid #edf0f6;
  border-radius: 19px;
  box-shadow: 0 8px 30px rgba(35, 48, 75, 0.05);
}

.section-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 15px;
  margin-bottom: 22px;
}

.section-header h2 {
  margin: 0 0 6px;
  color: #303b55;
  font-size: 19px;
  font-weight: 700;
}

.section-header p {
  margin: 0;
  color: #929bad;
  font-size: 13px;
}

.users-count {
  padding: 7px 12px;
  color: #667eea;
  background: #f0f2ff;
  border-radius: 20px;
  font-size: 12px;
  font-weight: 700;
  white-space: nowrap;
}

/* Recherche */
.search-wrapper {
  position: relative;
  display: flex;
  align-items: center;
  max-width: 450px;
  margin-bottom: 28px;
}

.search-wrapper > i {
  position: absolute;
  left: 15px;
  color: #929bad;
  font-size: 16px;
}

.search-wrapper input {
  width: 100%;
  padding: 12px 42px;
  color: #35415a;
  background: #fafbfe;
  border: 1px solid #e5e9f2;
  border-radius: 10px;
  outline: none;
  font-size: 13px;
  transition: all 0.25s ease;
}

.search-wrapper input:focus {
  background: white;
  border-color: #8292ed;
  box-shadow: 0 0 0 4px rgba(102, 126, 234, 0.1);
}

.search-wrapper input::placeholder {
  color: #a6adbc;
}

.clear-search {
  position: absolute;
  right: 13px;
  color: #929bad;
  background: none;
  border: none;
  cursor: pointer;
}

/* Grille */
.users-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(270px, 1fr));
  gap: 22px;
}

/* États vides et chargement */
.loading-state,
.empty-state {
  display: flex;
  align-items: center;
  justify-content: center;
  flex-direction: column;
  padding: 55px 20px;
  text-align: center;
}

.loading-state p,
.empty-state p {
  margin: 12px 0 0;
  color: #929bad;
  font-size: 13px;
}

.loader {
  width: 38px;
  height: 38px;
  border: 4px solid #e9ecf8;
  border-top-color: #667eea;
  border-radius: 50%;
  animation: spin 0.8s linear infinite;
}

.empty-state > i {
  color: #aab3d5;
  font-size: 43px;
}

.empty-state h3 {
  margin: 15px 0 0;
  color: #39445c;
  font-size: 18px;
  font-weight: 700;
}

.empty-add {
  margin-top: 20px;
}

.btn-retry {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  padding: 10px 16px;
  margin-top: 18px;
  color: #667eea;
  background: #f0f2ff;
  border: none;
  border-radius: 9px;
  font-size: 13px;
  font-weight: 650;
  cursor: pointer;
}

.btn-retry:hover {
  background: #e6eaff;
}

@keyframes spin {
  to {
    transform: rotate(360deg);
  }
}

/* Responsive */
@media (max-width: 700px) {
  .users-page {
    padding: 25px 14px;
  }

  .page-header {
    align-items: flex-start;
    flex-direction: column;
  }

  .header-content h1 {
    font-size: 23px;
  }

  .btn-add {
    width: 100%;
  }

  .stats-grid {
    grid-template-columns: 1fr 1fr;
    gap: 10px;
  }

  .stat-card {
    padding: 14px 10px;
    gap: 10px;
  }

  .stat-icon {
    width: 40px;
    height: 40px;
    font-size: 18px;
  }

  .stat-card h2 {
    font-size: 21px;
  }

  .users-section {
    padding: 20px 15px;
  }

  .section-header {
    align-items: flex-start;
    flex-direction: column;
  }

  .users-grid {
    grid-template-columns: 1fr;
  }
}
</style>
