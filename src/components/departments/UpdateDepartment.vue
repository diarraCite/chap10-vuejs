
<template>
  <main class="edit-page">
    <div class="page-container">
      <!-- En-tête -->
      <div class="page-header">
        <button class="back-button" type="button" @click="router.push('/departments')">
          <i class="bi bi-arrow-left"></i>
          Retour aux départements
        </button>

        <div class="header-content">
          <div class="header-icon">
            <i class="bi bi-pencil-square"></i>
          </div>
          <div>
            <h1>Modifier le département</h1>
            <p>Actualisez les informations de votre département.</p>
          </div>
        </div>
      </div>

      <!-- Formulaire -->
      <section class="form-card">
        <div class="card-heading">
          <div>
            <h2>Informations du département</h2>
            <p>Modifiez les champs ci-dessous puis enregistrez vos changements.</p>
          </div>
          <span class="edit-badge">
            <i class="bi bi-pencil"></i>
            Modification
          </span>
        </div>

        <form @submit.prevent="handleSubmit">
          <div class="form-grid">
            <!-- Nom -->
            <div class="form-group full-width">
              <label for="nom">
                <i class="bi bi-building"></i>
                Nom du département
                <span class="required">*</span>
              </label>
              <input
                id="nom"
                v-model="departement.nom"
                type="text"
                class="form-control"
                placeholder="Ex. Département informatique"
                required
              />
            </div>

            <!-- Domaine -->
            <div class="form-group">
              <label for="domaine">
                <i class="bi bi-bookmark"></i>
                Domaine
                <span class="required">*</span>
              </label>
              <select
                id="domaine"
                v-model="departement.domaine"
                class="form-select"
                required
              >
                <option value="" disabled>Choisir un domaine</option>
                <option value="sciences">Sciences</option>
                <option value="literature">Littérature</option>
                <option value="autre">Autre</option>
              </select>
            </div>

            <!-- Histoire -->
            <div class="form-group full-width">
              <label for="histoire">
                <i class="bi bi-clock-history"></i>
                Histoire
              </label>
              <textarea
                id="histoire"
                v-model="departement.histoire"
                class="form-control"
                rows="4"
                placeholder="Décrivez l'histoire du département..."
              ></textarea>
            </div>

            <!-- Image -->
            <div class="form-group full-width">
              <label for="image">
                <i class="bi bi-image"></i>
                Image du département
              </label>

              <div class="image-upload">
                <div class="image-preview" v-if="imagePreview">
                  <img :src="imagePreview" alt="Aperçu du département" />
                  <button
                    type="button"
                    class="remove-image"
                    @click="removeImage"
                    aria-label="Supprimer l'image sélectionnée"
                  >
                    <i class="bi bi-x-lg"></i>
                  </button>
                </div>

                <div v-else class="upload-placeholder">
                  <i class="bi bi-cloud-arrow-up"></i>
                  <span>Aucune image sélectionnée</span>
                </div>

                <div class="upload-details">
                  <strong>Changer l'image</strong>
                  <p>Choisissez une nouvelle image depuis votre appareil.</p>
                  <label for="image" class="upload-button">
                    <i class="bi bi-upload"></i>
                    Parcourir les fichiers
                  </label>
                  <input
                    id="image"
                    type="file"
                    accept="image/*"
                    @change="handleImage"
                    hidden
                  />
                  <small>Formats image acceptés : JPG, PNG, WEBP.</small>
                </div>
              </div>
            </div>
          </div>

          <!-- Actions -->
          <div class="form-actions">
            <button
              type="button"
              class="btn-cancel"
              @click="router.push('/departments')"
              :disabled="isSubmitting"
            >
              <i class="bi bi-x-circle"></i>
              Annuler
            </button>

            <button
              type="submit"
              class="btn-submit"
              :disabled="isSubmitting || isLoading"
            >
              <span v-if="isSubmitting">
                <span class="spinner"></span>
                Enregistrement...
              </span>
              <span v-else>
                <i class="bi bi-check-circle"></i>
                Enregistrer les modifications
              </span>
            </button>
          </div>

          <p v-if="errorMessage" class="error-message">
            <i class="bi bi-exclamation-circle"></i>
            {{ errorMessage }}
          </p>
        </form>
      </section>
    </div>
  </main>
</template>

<script setup>
import { onBeforeMount, onBeforeUnmount, ref } from 'vue'
import useDepartments from '@/services/DepartmentServices'
import { useRouter, useRoute } from 'vue-router'

const router = useRouter()
const route = useRoute()

const { updateDepartment, getDepartmentById } = useDepartments()
const id = route.params.id

const departement = ref({
  nom: '',
  domaine: '',
  histoire: '',
  image: null
})

const imagePreview = ref(null)
const isSubmitting = ref(false)
const isLoading = ref(true)
const errorMessage = ref('')
const originalImage = ref(null)

let previewUrl = null

const setPreview = (file) => {
  if (previewUrl) {
    URL.revokeObjectURL(previewUrl)
    previewUrl = null
  }

  if (file instanceof File) {
    previewUrl = URL.createObjectURL(file)
    imagePreview.value = previewUrl
  } else if (typeof file === 'string' && file) {
    imagePreview.value = file
  } else {
    imagePreview.value = null
  }
}

const handleImage = (event) => {
  const file = event.target.files?.[0]

  if (!file) return

  if (!file.type.startsWith('image/')) {
    errorMessage.value = 'Veuillez sélectionner un fichier image valide.'
    event.target.value = ''
    return
  }

  errorMessage.value = ''
  departement.value.image = file
  setPreview(file)
}

const removeImage = () => {
  departement.value.image = null
  imagePreview.value = null

  if (previewUrl) {
    URL.revokeObjectURL(previewUrl)
    previewUrl = null
  }
}

const handleSubmit = async () => {
  errorMessage.value = ''

  if (!departement.value.nom?.trim()) {
    errorMessage.value = 'Le nom du département est obligatoire.'
    return
  }

  if (!departement.value.domaine) {
    errorMessage.value = 'Veuillez choisir un domaine.'
    return
  }

  isSubmitting.value = true

  try {
    const formData = new FormData()

    formData.append('nom', departement.value.nom)
    formData.append('domaine', departement.value.domaine)
    formData.append('histoire', departement.value.histoire || '')

    // Envoyer l'image uniquement si une nouvelle image a été sélectionnée.
    if (departement.value.image instanceof File) {
      formData.append('image', departement.value.image)
    }

    await updateDepartment(id, formData)
    router.push('/departments')
  } catch (err) {
    console.error('Erreur lors de la modification du département :', err)
    errorMessage.value =
      'Une erreur est survenue lors de la modification. Veuillez réessayer.'
  } finally {
    isSubmitting.value = false
  }
}

onBeforeMount(async () => {
  try {
    isLoading.value = true

    const data = await getDepartmentById(id)
    departement.value = {
      ...departement.value,
      ...data,
      image: null
    }

    originalImage.value = data.image
    setPreview(data.image)
  } catch (err) {
    console.error('Erreur lecture du département :', err)
    errorMessage.value = 'Impossible de charger les informations du département.'
  } finally {
    isLoading.value = false
  }
})

onBeforeUnmount(() => {
  if (previewUrl) {
    URL.revokeObjectURL(previewUrl)
  }
})
</script>

<style scoped>
.edit-page {
  min-height: 100vh;
  padding: 40px 20px;
  background: #f4f6fb;
}

.page-container {
  max-width: 1000px;
  margin: 0 auto;
}

.page-header {
  margin-bottom: 30px;
}

.back-button {
  display: inline-flex;
  align-items: center;
  gap: 9px;
  padding: 10px 16px;
  margin-bottom: 25px;
  color: #667eea;
  background: white;
  border: 1px solid #e5e9f2;
  border-radius: 10px;
  font-weight: 600;
  cursor: pointer;
  transition: all 0.25s ease;
}

.back-button:hover {
  color: white;
  background: #667eea;
  transform: translateX(-3px);
}

.header-content {
  display: flex;
  align-items: center;
  gap: 18px;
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

.form-card {
  padding: 32px;
  background: white;
  border: 1px solid #edf0f6;
  border-radius: 20px;
  box-shadow: 0 8px 30px rgba(35, 48, 75, 0.06);
}

.card-heading {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 15px;
  padding-bottom: 24px;
  margin-bottom: 28px;
  border-bottom: 1px solid #edf0f6;
}

.card-heading h2 {
  margin: 0 0 7px;
  color: #303b55;
  font-size: 19px;
  font-weight: 700;
}

.card-heading p {
  margin: 0;
  color: #929bad;
  font-size: 13px;
}

.edit-badge {
  display: inline-flex;
  align-items: center;
  gap: 7px;
  padding: 8px 13px;
  color: #667eea;
  background: #f0f2ff;
  border-radius: 20px;
  font-size: 12px;
  font-weight: 700;
  white-space: nowrap;
}

.form-grid {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 24px;
}

.form-group {
  display: flex;
  flex-direction: column;
  gap: 9px;
}

.full-width {
  grid-column: 1 / -1;
}

.form-group label {
  color: #39445c;
  font-size: 14px;
  font-weight: 650;
}

.form-group label i {
  margin-right: 7px;
  color: #7887d9;
}

.required {
  color: #e05c69;
}

.form-control,
.form-select {
  width: 100%;
  padding: 12px 14px;
  color: #35415a;
  background-color: #fafbfe;
  border: 1px solid #e3e8f1;
  border-radius: 10px;
  font-size: 14px;
  transition: all 0.25s ease;
}

.form-control:focus,
.form-select:focus {
  background: white;
  border-color: #8292ed;
  box-shadow: 0 0 0 4px rgba(102, 126, 234, 0.12);
  outline: none;
}

textarea.form-control {
  resize: vertical;
  min-height: 110px;
}

.image-upload {
  display: flex;
  align-items: center;
  gap: 22px;
  padding: 20px;
  background: #fafbff;
  border: 1px dashed #cbd3e8;
  border-radius: 14px;
}

.image-preview {
  position: relative;
  flex-shrink: 0;
  width: 150px;
  height: 115px;
}

.image-preview img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  border-radius: 10px;
}

.remove-image {
  position: absolute;
  top: -9px;
  right: -9px;
  display: flex;
  align-items: center;
  justify-content: center;
  width: 27px;
  height: 27px;
  color: white;
  background: #e45b6b;
  border: 2px solid white;
  border-radius: 50%;
  cursor: pointer;
}

.upload-placeholder {
  display: flex;
  flex-shrink: 0;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 8px;
  width: 150px;
  height: 115px;
  color: #a1abc0;
  background: #f0f2fa;
  border-radius: 10px;
  font-size: 11px;
}

.upload-placeholder i {
  font-size: 32px;
  color: #8290d8;
}

.upload-details {
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: 7px;
}

.upload-details strong {
  color: #3b4660;
  font-size: 14px;
}

.upload-details p {
  margin: 0;
  color: #929bad;
  font-size: 12px;
}

.upload-button {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  padding: 9px 14px;
  margin-top: 3px;
  color: white !important;
  background: linear-gradient(135deg, #667eea, #764ba2);
  border-radius: 8px;
  cursor: pointer;
  transition: all 0.25s ease;
}

.upload-button:hover {
  opacity: 0.9;
  transform: translateY(-2px);
}

.upload-details small {
  color: #a0a8b8;
  font-size: 11px;
}

.form-actions {
  display: flex;
  justify-content: flex-end;
  gap: 12px;
  padding-top: 28px;
  margin-top: 30px;
  border-top: 1px solid #edf0f6;
}

.btn-cancel,
.btn-submit {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 9px;
  min-height: 45px;
  padding: 0 20px;
  border: none;
  border-radius: 10px;
  font-size: 13px;
  font-weight: 650;
  cursor: pointer;
  transition: all 0.25s ease;
}

.btn-cancel {
  color: #68738a;
  background: #f0f2f7;
}

.btn-cancel:hover {
  background: #e5e8ef;
}

.btn-submit {
  color: white;
  background: linear-gradient(135deg, #667eea, #764ba2);
  box-shadow: 0 5px 14px rgba(102, 126, 234, 0.22);
}

.btn-submit:hover:not(:disabled) {
  transform: translateY(-2px);
  box-shadow: 0 8px 18px rgba(102, 126, 234, 0.3);
}

.btn-submit:disabled,
.btn-cancel:disabled {
  opacity: 0.6;
  cursor: not-allowed;
}

.spinner {
  display: inline-block;
  width: 15px;
  height: 15px;
  margin-right: 5px;
  vertical-align: middle;
  border: 2px solid rgba(255, 255, 255, 0.4);
  border-top-color: white;
  border-radius: 50%;
  animation: spin 0.7s linear infinite;
}

.error-message {
  display: flex;
  align-items: center;
  gap: 8px;
  margin: 18px 0 0;
  padding: 12px 15px;
  color: #bd3f4c;
  background: #fff0f1;
  border-radius: 9px;
  font-size: 13px;
}

@keyframes spin {
  to {
    transform: rotate(360deg);
  }
}

@media (max-width: 650px) {
  .edit-page {
    padding: 25px 14px;
  }

  .form-card {
    padding: 22px 18px;
  }

  .header-content h1 {
    font-size: 22px;
  }

  .card-heading {
    align-items: flex-start;
    flex-direction: column;
  }

  .form-grid {
    grid-template-columns: 1fr;
  }

  .full-width {
    grid-column: auto;
  }

  .image-upload {
    align-items: flex-start;
    flex-direction: column;
  }

  .form-actions {
    flex-direction: column-reverse;
  }

  .form-actions button {
    width: 100%;
  }
}
</style>
