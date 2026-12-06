<template>
  <article class="user-card">

    <!-- En-tête : photo et identité -->
    <div class="user-header">
      <div class="photo-wrapper">
        <img v-if="user.photo" :src="user.photo" :alt="`${user.prenom} ${user.nom}`" class="user-photo"
          crossorigin="anonymous" />

        <div v-else class="photo-placeholder">
          <i class="bi bi-person-fill"></i>
        </div>
      </div>

      <h3 class="user-name">
        {{ user.prenom }} {{ user.nom }}
      </h3>

      <p class="user-email">
        <i class="bi bi-envelope"></i>
        {{ user.email }}
      </p>
    </div>

    <div class="separator"></div>

    <!-- Informations -->
    <div class="user-infos">

      <div class="info-item">
        <div class="info-icon">
          <i class="bi bi-calendar-event"></i>
        </div>

        <div class="info-content">
          <span class="info-label">Date de naissance</span>
          <strong>{{ user.naissance || 'Non renseignée' }}</strong>
        </div>
      </div>

      <div class="info-item">
        <div class="info-icon behavior-icon">
          <i class="bi bi-emoji-smile"></i>
        </div>

        <div class="info-content">
          <span class="info-label">Comportement</span>

          <span class="status-badge" :class="conduiteClass">
            {{ user.conduite || 'Non renseigné' }}
          </span>
        </div>
      </div>
    </div>

    <div class="separator"></div>

    <!-- Actions -->
    <div class="user-actions">

      <button type="button" class="action-btn view-btn" @click="$emit('voir', user.id)">
        <i class="bi bi-eye"></i>
        <span>Voir</span>
      </button>

      <button type="button" class="action-btn edit-btn" @click="$emit('modifier', user.id)">
        <i class="bi bi-pencil-square"></i>
        <span>Modifier</span>
      </button>

      <button type="button" class="action-btn delete-btn" @click="$emit('supprimer', user.id)">
        <i class="bi bi-trash3"></i>
        <span>Supprimer</span>
      </button>

    </div>

  </article>
</template>

<script setup>
import { computed } from 'vue'

const props = defineProps({
  user: {
    type: Object,
    required: true
  }
})

defineEmits(['voir', 'modifier', 'supprimer'])

const conduiteClass = computed(() => {
  const value = props.user.conduite?.toLowerCase()

  if (value === 'excellente') return 'status-excellent'
  if (value === 'bonne') return 'status-good'
  if (value === 'passable') return 'status-average'

  return 'status-unknown'
})
</script>

<style scoped>
/* Carte principale */
.user-card {
  display: flex;
  flex-direction: column;
  width: 100%;
  min-width: 0;
  height: 100%;
  padding: 25px;
  background: #ffffff;
  border: 1px solid #edf0f6;
  border-radius: 18px;
  box-shadow: 0 5px 20px rgba(35, 48, 75, 0.06);
  transition: transform 0.3s ease, box-shadow 0.3s ease;
}

.user-card:hover {
  transform: translateY(-6px);
  box-shadow: 0 12px 28px rgba(35, 48, 75, 0.12);
}

/* Identité */
.user-header {
  display: flex;
  align-items: center;
  flex-direction: column;
  text-align: center;
}

.photo-wrapper {
  display: flex;
  align-items: center;
  justify-content: center;
  width: 105px;
  height: 105px;
  margin-bottom: 15px;
  padding: 4px;
  background: linear-gradient(135deg, #667eea, #764ba2);
  border-radius: 50%;
}

.user-photo,
.photo-placeholder {
  width: 100%;
  height: 100%;
  border: 4px solid white;
  border-radius: 50%;
}

.user-photo {
  object-fit: cover;
}

.photo-placeholder {
  display: flex;
  align-items: center;
  justify-content: center;
  color: #667eea;
  background: #f0f2ff;
  font-size: 40px;
}

.user-name {
  margin: 0 0 9px;
  color: #29344d;
  font-size: 19px;
  font-weight: 750;
  line-height: 1.35;
  overflow-wrap: anywhere;
}

.user-email {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
  max-width: 100%;
  margin: 0;
  color: #8992a5;
  font-size: 13px;
  overflow-wrap: anywhere;
}

.user-email i {
  color: #8290d8;
  flex-shrink: 0;
}

/* Séparateurs */
.separator {
  width: 100%;
  height: 1px;
  margin: 22px 0;
  background: #edf0f6;
}

/* Informations */
.user-infos {
  display: flex;
  flex-direction: column;
  gap: 20px;
}

.info-item {
  display: flex;
  align-items: center;
  gap: 13px;
  min-width: 0;
}

.info-icon {
  display: flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
  width: 42px;
  height: 42px;
  color: #667eea;
  background: #f0f2ff;
  border-radius: 12px;
  font-size: 19px;
}

.info-content {
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: 5px;
  min-width: 0;
}

.info-label {
  color: #929bad;
  font-size: 12px;
}

.info-content strong {
  color: #35415a;
  font-size: 14px;
  font-weight: 700;
  overflow-wrap: anywhere;
}

/* Statuts */
.status-badge {
  display: inline-flex;
  align-items: center;
  padding: 5px 12px;
  border-radius: 20px;
  font-size: 11px;
  font-weight: 700;
  text-transform: capitalize;
}

.status-excellent {
  color: #168653;
  background: #e5f7ee;
}

.status-good {
  color: #a56b00;
  background: #fff4d6;
}

.status-average {
  color: #bd4653;
  background: #ffebed;
}

.status-unknown {
  color: #68738a;
  background: #edf0f5;
}

/* Boutons */
.user-actions {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 8px;
  margin-top: auto;
}

.action-btn {
  display: flex;
  align-items: center;
  justify-content: center;
  flex-direction: column;
  gap: 5px;
  min-width: 0;
  padding: 10px 5px;
  background: white;
  border: 1px solid;
  border-radius: 10px;
  font-size: 11px;
  font-weight: 650;
  cursor: pointer;
  transition: all 0.25s ease;
}

.action-btn i {
  font-size: 16px;
}

.view-btn {
  color: #667eea;
  border-color: #dce2ff;
}

.view-btn:hover {
  color: white;
  background: #667eea;
  border-color: #667eea;
}

.edit-btn {
  color: #d99422;
  border-color: #f8dfb1;
}

.edit-btn:hover {
  color: white;
  background: #e5a333;
  border-color: #e5a333;
}

.delete-btn {
  color: #df5967;
  border-color: #f5d0d4;
}

.delete-btn:hover {
  color: white;
  background: #df5967;
  border-color: #df5967;
}

@media (max-width: 400px) {
  .user-card {
    padding: 20px 15px;
  }

  .action-btn {
    font-size: 10px;
  }
}
</style>
