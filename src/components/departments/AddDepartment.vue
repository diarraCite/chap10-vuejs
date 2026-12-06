
<template>
    <main class="department-page">

        <div class="department-card">

            <!-- En-tête -->
            <div class="department-header">
                <div class="header-icon">
                    <i class="bi bi-building-add"></i>
                </div>

                <h2>Ajouter un département</h2>
                <p>
                    Renseignez les informations nécessaires
                    pour créer un nouveau département.
                </p>
            </div>

            <form @submit.prevent="handleSubmit">

                <!-- Nom -->
                <div class="form-group">
                    <label for="nom">Nom du département</label>

                    <div class="input-wrapper">
                        <i class="bi bi-building"></i>
                        <input
                            type="text"
                            id="nom"
                            name="nom"
                            v-model="departement.nom"
                            placeholder="Ex : Informatique"
                            required
                        >
                    </div>
                </div>

                <!-- Histoire -->
                <div class="form-group">
                    <label for="histoire">Histoire du département</label>

                    <div class="textarea-wrapper">
                        <textarea
                            id="histoire"
                            name="histoire"
                            v-model="departement.histoire"
                            placeholder="Décrivez l'histoire du département..."
                            rows="4"
                            required
                        ></textarea>
                    </div>
                </div>

                <!-- Domaine -->
                <div class="form-group">
                    <label for="domaine">Domaine d'activité</label>

                    <div class="input-wrapper">
                        <i class="bi bi-book"></i>

                        <select
                            id="domaine"
                            name="domaine"
                            v-model="departement.domaine"
                            required
                        >
                            <option value="">Choisir le domaine</option>
                            <option value="sciences">Sciences</option>
                            <option value="literature">Littérature</option>
                            <option value="autre">Autre</option>
                        </select>
                    </div>
                </div>

                <!-- Image -->
                <div class="form-group">
                    <label>Image du département</label>

                    <div class="upload-area">

                        <div v-if="!imagePreview" class="upload-content">
                            <div class="upload-icon">
                                <i class="bi bi-cloud-arrow-up"></i>
                            </div>

                            <h4>Ajouter une image</h4>
                            <p>
                                Cliquez pour sélectionner une image
                                depuis votre appareil.
                            </p>
                            <span>PNG, JPG ou JPEG</span>
                        </div>

                        <div v-else class="preview-container">
                            <img :src="imagePreview" alt="Aperçu du département">
                            <p>Image sélectionnée</p>
                        </div>

                        <input
                            type="file"
                            id="image"
                            name="image"
                            accept="image/png,image/jpeg,image/jpg"
                            @change="handleImage"
                            required
                        >
                    </div>

                    <button
                        v-if="imagePreview"
                        type="button"
                        class="remove-image"
                        @click="removeImage"
                    >
                        <i class="bi bi-trash"></i>
                        Supprimer l'image
                    </button>
                </div>

                <!-- Actions -->
                <div class="form-actions">

                    <button
                        type="button"
                        class="cancel-button"
                        @click="router.push('/departments')"
                    >
                        <i class="bi bi-x-circle"></i>
                        Annuler
                    </button>

                    <button type="submit" class="submit-button">
                        <i class="bi bi-check-circle"></i>
                        Ajouter le département
                    </button>

                </div>

            </form>

        </div>

    </main>
</template>

<script setup>
import { ref, onBeforeUnmount } from 'vue';
import useDepartments from '@/services/DepartmentServices';
import { useRouter } from 'vue-router';

const router = useRouter();
const { addDepartment } = useDepartments();

const departement = ref({
    nom: null,
    domaine: "",
    histoire: null,
    image: null
});

const imagePreview = ref(null);

const handleImage = (e) => {
    const file = e.target.files[0];

    if (!file) return;

    if (!file.type.startsWith('image/')) {
        alert("Veuillez sélectionner une image valide.");
        e.target.value = '';
        return;
    }

    departement.value.image = file;

    if (imagePreview.value) {
        URL.revokeObjectURL(imagePreview.value);
    }

    imagePreview.value = URL.createObjectURL(file);
};

const removeImage = () => {
    departement.value.image = null;

    if (imagePreview.value) {
        URL.revokeObjectURL(imagePreview.value);
        imagePreview.value = null;
    }

    const input = document.getElementById('image');
    if (input) input.value = '';
};

const handleSubmit = () => {
    const formData = new FormData();

    for (let key in departement.value) {
        if (departement.value[key] !== null) {
            formData.append(key, departement.value[key]);
        }
    }

    addDepartment(formData)
        .then(data => {
            console.log(data);
            router.push("/departments");
        })
        .catch(err => console.log(err));
};

onBeforeUnmount(() => {
    if (imagePreview.value) {
        URL.revokeObjectURL(imagePreview.value);
    }
});
</script>

<style scoped>
.department-page {
    min-height: 100vh;
    padding: 45px 20px;
    display: flex;
    justify-content: center;
    align-items: center;
    /* background: linear-gradient(135deg, #667eea, #764ba2); */
    font-family: 'Segoe UI', sans-serif;
}

.department-card {
    width: 100%;
    max-width: 650px;
    background: white;
    padding: 40px;
    border-radius: 20px;
    box-shadow: 0 20px 60px rgba(0, 0, 0, 0.2);
    animation: appear 0.6s ease;
}

/* En-tête */
.department-header {
    text-align: center;
    margin-bottom: 35px;
}

.header-icon {
    width: 75px;
    height: 75px;
    display: flex;
    align-items: center;
    justify-content: center;
    margin: 0 auto 18px;
    border-radius: 50%;
    background: linear-gradient(135deg, #667eea, #764ba2);
    color: white;
    font-size: 32px;
}

.department-header h2 {
    font-size: 26px;
    font-weight: 700;
    color: #252b42;
    margin-bottom: 8px;
}

.department-header p {
    color: #888;
    font-size: 14px;
    line-height: 1.6;
}

/* Champs */
.form-group {
    margin-bottom: 23px;
}

.form-group label {
    display: block;
    color: #333;
    font-size: 14px;
    font-weight: 600;
    margin-bottom: 9px;
}

.input-wrapper {
    display: flex;
    align-items: center;
    padding: 0 14px;
    border: 1px solid #e0e0e0;
    border-radius: 10px;
    background: #fafafa;
    transition: 0.3s ease;
}

.input-wrapper:focus-within,
.textarea-wrapper:focus-within {
    border-color: #667eea;
    background: white;
    box-shadow: 0 0 0 4px rgba(102, 126, 234, 0.12);
}

.input-wrapper i {
    color: #999;
    font-size: 18px;
}

.input-wrapper input,
.input-wrapper select {
    width: 100%;
    padding: 15px 12px;
    border: none;
    outline: none;
    background: transparent;
    color: #333;
    font-size: 14px;
    min-width: 0;
}

.input-wrapper select {
    cursor: pointer;
}

.input-wrapper input::placeholder,
.textarea-wrapper textarea::placeholder {
    color: #aaa;
}

/* Textarea */
.textarea-wrapper {
    border: 1px solid #e0e0e0;
    border-radius: 10px;
    background: #fafafa;
    transition: 0.3s ease;
}

.textarea-wrapper textarea {
    width: 100%;
    padding: 15px;
    border: none;
    outline: none;
    resize: vertical;
    background: transparent;
    font-family: inherit;
    font-size: 14px;
    color: #333;
}

/* Image */
.upload-area {
    position: relative;
    min-height: 200px;
    display: flex;
    align-items: center;
    justify-content: center;
    border: 2px dashed #c9cffa;
    border-radius: 13px;
    background: #fafaff;
    text-align: center;
    overflow: hidden;
    transition: 0.3s ease;
}

.upload-area:hover {
    border-color: #667eea;
    background: #f4f5ff;
}

.upload-area input {
    position: absolute;
    inset: 0;
    width: 100%;
    height: 100%;
    opacity: 0;
    cursor: pointer;
    z-index: 2;
}

.upload-content {
    padding: 25px;
}

.upload-icon {
    font-size: 40px;
    color: #667eea;
    margin-bottom: 10px;
}

.upload-content h4 {
    font-size: 16px;
    font-weight: 700;
    color: #333;
}

.upload-content p {
    color: #999;
    font-size: 13px;
    margin-bottom: 10px;
}

.upload-content span {
    color: #667eea;
    font-size: 12px;
    font-weight: 600;
}

/* Aperçu */
.preview-container {
    padding: 15px;
    width: 100%;
}

.preview-container img {
    max-width: 100%;
    max-height: 220px;
    object-fit: contain;
    border-radius: 10px;
}

.preview-container p {
    color: #667eea;
    font-size: 13px;
    font-weight: 600;
    margin: 10px 0 0;
}

.remove-image {
    display: flex;
    align-items: center;
    gap: 7px;
    border: none;
    background: transparent;
    color: #e74c3c;
    font-size: 13px;
    font-weight: 600;
    cursor: pointer;
    margin-top: 12px;
}

.remove-image:hover {
    text-decoration: underline;
}

/* Boutons */
.form-actions {
    display: flex;
    justify-content: flex-end;
    gap: 12px;
    margin-top: 35px;
}

.cancel-button,
.submit-button {
    display: flex;
    align-items: center;
    justify-content: center;
    gap: 9px;
    padding: 14px 20px;
    border: none;
    border-radius: 10px;
    font-size: 14px;
    font-weight: 600;
    cursor: pointer;
    transition: 0.3s ease;
}

.cancel-button {
    color: #666;
    background: #f0f0f0;
}

.cancel-button:hover {
    background: #e2e2e2;
}

.submit-button {
    color: white;
    background: linear-gradient(135deg, #667eea, #764ba2);
}

.submit-button:hover {
    transform: translateY(-3px);
    box-shadow: 0 8px 20px rgba(102, 126, 234, 0.3);
}

/* Pied de page */
.department-footer {
    text-align: center;
    border-top: 1px solid #eee;
    margin-top: 30px;
    padding-top: 20px;
    color: #999;
    font-size: 12px;
}

.department-footer i {
    color: #28a745;
    margin-right: 5px;
}

/* Animation */
@keyframes appear {
    from {
        opacity: 0;
        transform: translateY(20px);
    }

    to {
        opacity: 1;
        transform: translateY(0);
    }
}

/* Responsive */
@media (max-width: 600px) {
    .department-page {
        padding: 20px 12px;
    }

    .department-card {
        padding: 30px 20px;
    }

    .department-header h2 {
        font-size: 22px;
    }

    .form-actions {
        flex-direction: column-reverse;
    }

    .cancel-button,
    .submit-button {
        width: 100%;
    }
}
</style>
