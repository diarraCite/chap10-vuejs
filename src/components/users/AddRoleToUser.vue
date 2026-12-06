
<template>
  <main class="roles-page">

    <!-- En-tête -->
    <div class="page-header">
      <div class="header-icon">
        <i class="bi bi-person-fill-gear"></i>
      </div>

      <div>
        <span class="page-subtitle">GESTION DES UTILISATEURS</span>
        <h1>Attribuer des rôles</h1>
        <p>Gérez les rôles et les permissions de cet utilisateur.</p>
      </div>
    </div>

    <!-- Carte principale -->
    <div class="role-card">

      <div class="card-heading">
        <div class="heading-icon">
          <i class="bi bi-shield-lock-fill"></i>
        </div>

        <div>
          <h2>Ajouter des rôles</h2>
          <p>Sélectionnez un ou plusieurs rôles à attribuer.</p>
        </div>
      </div>

      <div class="card-divider"></div>

      <form @submit.prevent="handleSubmit">

        <div class="mb-4">
          <label for="roles" class="form-label">
            <i class="bi bi-list-check me-2"></i>
            Choisir les rôles
          </label>

          <select
            id="roles"
            multiple
            class="form-select role-select"
            name="roles"
            v-model="ids"
            required
          >
            <option
              :value="role.id"
              v-for="role in roles"
              :key="role.id"
            >
              {{ role.titre }}
            </option>
          </select>

          <div class="form-help">
            <i class="bi bi-info-circle me-1"></i>
            Maintenez la touche Ctrl (ou Cmd sur Mac) pour sélectionner
            plusieurs rôles.
          </div>
        </div>

        <!-- Rôles sélectionnés -->
        <div class="selected-section" v-if="ids.length > 0">
          <span class="selected-label">
            Rôles sélectionnés
            <span class="selected-count">{{ ids.length }}</span>
          </span>

          <div class="selected-list">
            <span
              v-for="selectedId in ids"
              :key="selectedId"
              class="selected-badge"
            >
              <i class="bi bi-shield-check me-1"></i>
              {{ roles.find(role => role.id === selectedId)?.titre }}
            </span>
          </div>
        </div>

        <!-- Boutons -->
        <div class="form-actions">
          <button
            type="button"
            class="btn btn-cancel"
            @click="router.push('/users')"
          >
            <i class="bi bi-arrow-left me-2"></i>
            Annuler
          </button>

          <button
            type="submit"
            class="btn btn-submit"
            :disabled="ids.length === 0"
          >
            <i class="bi bi-check-circle me-2"></i>
            Soumettre
          </button>
        </div>

      </form>
    </div>

    <!-- Information -->
    <div class="information-card">
      <div class="information-icon">
        <i class="bi bi-lightbulb-fill"></i>
      </div>

      <div>
        <h3>Information</h3>
        <p>
          Les rôles attribués déterminent les accès et les permissions
          dont dispose cet utilisateur dans la plateforme.
        </p>
      </div>
    </div>

  </main>
</template>

<script setup>
import { ref, onBeforeMount } from 'vue';
import useRole from '@/services/RoleService';
import useUsers from '@/services/UserServices';
import { useRouter, useRoute } from 'vue-router';

const router = useRouter()
const route = useRoute()
const { id } = route.params

const { getAllRoles } = useRole()
const { addRoleToUser } = useUsers()

const roles = ref([]);
const ids = ref([])

const handleSubmit = () => {
    addRoleToUser(id, { ids: ids.value })
        .then(data => {
            console.log(data)
            router.push("/users")
        })
        .catch(err => console.log(err))

}
onBeforeMount(() => {
    getAllRoles()
        .then((data) => roles.value = data)
        .catch(err => console.log("erreur de lecture des roles", err))
})

</script>

<style scoped>

/* Page */
.roles-page {
  max-width: 1050px;
  margin: 0 auto;
  padding: 35px 25px;
  min-height: calc(100vh - 62px);
  color: #1e293b;
}

/* En-tête */
.page-header {
  display: flex;
  align-items: center;
  gap: 18px;
  margin-bottom: 30px;
}

.header-icon {
  width: 58px;
  height: 58px;
  display: flex;
  align-items: center;
  justify-content: center;
  background: #eff6ff;
  color: #2563eb;
  border-radius: 15px;
  font-size: 27px;
}

.page-subtitle {
  color: #2563eb;
  font-size: 10px;
  font-weight: 800;
  letter-spacing: 1.5px;
}

.page-header h1 {
  font-size: 25px;
  font-weight: 800;
  margin: 5px 0;
}

.page-header p {
  font-size: 13px;
  color: #94a3b8;
  margin: 0;
}

/* Carte */
.role-card {
  background: #ffffff;
  border: 1px solid #e8edf5;
  border-radius: 16px;
  padding: 30px;
  box-shadow: 0 5px 20px rgba(15, 23, 42, 0.04);
}

.card-heading {
  display: flex;
  align-items: center;
  gap: 14px;
}

.heading-icon {
  width: 45px;
  height: 45px;
  display: flex;
  align-items: center;
  justify-content: center;
  border-radius: 12px;
  background: #eff6ff;
  color: #2563eb;
  font-size: 21px;
}

.card-heading h2 {
  font-size: 17px;
  font-weight: 800;
  margin: 0 0 5px;
}

.card-heading p {
  color: #94a3b8;
  font-size: 12px;
  margin: 0;
}

.card-divider {
  height: 1px;
  background: #e8edf5;
  margin: 25px 0;
}

/* Formulaire */
.form-label {
  display: block;
  color: #334155;
  font-size: 13px;
  font-weight: 700;
  margin-bottom: 12px;
}

.form-label i {
  color: #2563eb;
}

.role-select {
  min-height: 180px;
  padding: 10px;
  border: 1px solid #dbe3ef;
  border-radius: 11px;
  color: #334155;
  font-size: 13px;
  outline: none;
  box-shadow: none;
}

.role-select:focus {
  border-color: #3b82f6;
  box-shadow: 0 0 0 3px rgba(59, 130, 246, 0.1);
}

.role-select option {
  padding: 10px;
  border-radius: 5px;
}

.role-select option:checked {
  background: #2563eb linear-gradient(0deg, #2563eb 0%, #2563eb 100%);
  color: white;
}

.form-help {
  color: #94a3b8;
  font-size: 11px;
  margin-top: 10px;
}

/* Sélection */
.selected-section {
  background: #f8fafc;
  border: 1px solid #e8edf5;
  border-radius: 11px;
  padding: 15px;
  margin-bottom: 25px;
}

.selected-label {
  font-size: 12px;
  font-weight: 700;
  color: #475569;
}

.selected-count {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 21px;
  height: 21px;
  margin-left: 5px;
  background: #dbeafe;
  color: #2563eb;
  border-radius: 50%;
  font-size: 10px;
}

.selected-list {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
  margin-top: 12px;
}

.selected-badge {
  padding: 7px 11px;
  border-radius: 7px;
  background: #eff6ff;
  color: #2563eb;
  font-size: 11px;
  font-weight: 700;
}

/* Actions */
.form-actions {
  display: flex;
  justify-content: flex-end;
  gap: 12px;
  padding-top: 20px;
  border-top: 1px solid #e8edf5;
}

.btn {
  padding: 10px 19px;
  border-radius: 9px;
  font-size: 12px;
  font-weight: 700;
  transition: .3s;
}

.btn-cancel {
  background: #f1f5f9;
  color: #475569;
  border: 1px solid #e2e8f0;
}

.btn-cancel:hover {
  background: #e2e8f0;
}

.btn-submit {
  background: #2563eb;
  color: white;
  border: 1px solid #2563eb;
}

.btn-submit:hover:not(:disabled) {
  background: #1d4ed8;
}

.btn-submit:disabled {
  opacity: .5;
  cursor: not-allowed;
}

/* Information */
.information-card {
  display: flex;
  gap: 14px;
  align-items: flex-start;
  background: #eff6ff;
  border: 1px solid #dbeafe;
  border-radius: 12px;
  padding: 18px;
  margin-top: 20px;
}

.information-icon {
  color: #2563eb;
  font-size: 20px;
}

.information-card h3 {
  font-size: 13px;
  font-weight: 800;
  margin: 0 0 6px;
}

.information-card p {
  font-size: 12px;
  color: #64748b;
  line-height: 1.6;
  margin: 0;
}

/* Responsive */
@media (max-width: 600px) {
  .roles-page {
    padding: 22px 15px;
  }

  .role-card {
    padding: 20px;
  }

  .page-header h1 {
    font-size: 21px;
  }

  .form-actions {
    flex-direction: column-reverse;
  }

  .form-actions .btn {
    width: 100%;
  }
}

</style>
