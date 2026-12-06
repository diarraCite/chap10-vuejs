
<template>
    <main class="details-page">

        <div class="details-container">

            <!-- Bouton retour -->
            <button class="back-button" @click="router.push('/departments')">
                <i class="bi bi-arrow-left"></i>
                Retour aux départements
            </button>

            <!-- Chargement -->
            <div v-if="loading" class="loading-state">
                <div class="spinner"></div>
                <p>Chargement des informations...</p>
            </div>

            <!-- Détails -->
            <div v-else-if="departement.id" class="details-card">

                <!-- Image de couverture -->
                <div class="cover-container">
                    <img
                        v-if="departement.image"
                        :src="departement.image"
                        :alt="departement.nom"
                        crossorigin="anonymous"
                        class="cover-image"
                    >

                    <div v-else class="cover-placeholder">
                        <i class="bi bi-building"></i>
                    </div>

                    <div class="cover-overlay">
                        <span class="department-label">
                            <i class="bi bi-building"></i>
                            Département
                        </span>
                    </div>
                </div>

                <!-- Contenu -->
                <div class="details-content">

                    <div class="department-heading">
                        <div>
                            <span class="subtitle">INFORMATIONS DU DÉPARTEMENT</span>
                            <h1>{{ departement.nom }}</h1>
                        </div>

                        <span class="domain-badge">
                            <i class="bi bi-book"></i>
                            {{ departement.domaine || 'Non renseigné' }}
                        </span>
                    </div>

                    <div class="divider"></div>

                    <!-- Histoire -->
                    <div class="information-section">
                        <div class="section-icon">
                            <i class="bi bi-clock-history"></i>
                        </div>

                        <div class="section-content">
                            <h3>Histoire du département</h3>
                            <p>
                                {{ departement.histoire || 'Aucune histoire disponible pour ce département.' }}
                            </p>
                        </div>
                    </div>

                    <!-- Informations complémentaires -->
                    <div class="information-grid">

                        <div class="info-box">
                            <i class="bi bi-building"></i>
                            <div>
                                <span>Nom du département</span>
                                <strong>{{ departement.nom }}</strong>
                            </div>
                        </div>

                        <div class="info-box">
                            <i class="bi bi-bookmark"></i>
                            <div>
                                <span>Domaine d'activité</span>
                                <strong>{{ departement.domaine || 'Non renseigné' }}</strong>
                            </div>
                        </div>

                    </div>

                    <!-- Actions -->
                    <div class="actions-section">

                        <button
                            class="edit-button"
                            @click="goToUpdate"
                        >
                            <i class="bi bi-pencil-square"></i>
                            Modifier
                        </button>

                        <button
                            class="delete-button"
                            @click="removeDepartment"
                        >
                            <i class="bi bi-trash"></i>
                            Supprimer
                        </button>

                    </div>

                </div>
            </div>

            <!-- Département introuvable -->
            <div v-else class="empty-state">
                <i class="bi bi-exclamation-circle"></i>
                <h2>Département introuvable</h2>
                <p>Impossible de retrouver les informations de ce département.</p>

                <button @click="router.push('/departments')">
                    Retour à la liste
                </button>
            </div>

        </div>

    </main>
</template>

<script setup>
import { ref, onBeforeMount } from 'vue';
import useDepartments from '@/services/DepartmentServices';
import { useRoute, useRouter } from 'vue-router';

const route = useRoute();
const router = useRouter();

const { id } = route.params;

const {
    getDepartmentById,
    deleteDepartment
} = useDepartments();

const departement = ref({});
const loading = ref(true);

// Chargement du département
onBeforeMount(() => {
    getDepartmentById(id)
        .then(data => {
            departement.value = data;
        })
        .catch(err => {
            console.log("Erreur détails département", err);
        })
        .finally(() => {
            loading.value = false;
        });
});

// Modifier
function goToUpdate() {
    router.push(`/departments/${id}/edit`);
}

// Supprimer
function removeDepartment() {
    if (confirm("Voulez-vous vraiment supprimer ce département ?")) {

        deleteDepartment(id)
            .then(() => {
                router.push('/departments');
            })
            .catch(err => {
                console.log("Erreur de suppression", err);
            });
    }
}
</script>

<style scoped>
.details-page {
    min-height: 100vh;
    padding: 45px 20px;
    background: #f4f5fb;
    font-family: 'Segoe UI', sans-serif;
}

.details-container {
    max-width: 1000px;
    margin: auto;
}

/* Retour */
.back-button {
    display: flex;
    align-items: center;
    gap: 9px;
    border: none;
    background: transparent;
    color: #667eea;
    font-size: 14px;
    font-weight: 600;
    cursor: pointer;
    margin-bottom: 25px;
    transition: 0.3s;
}

.back-button:hover {
    color: #764ba2;
    transform: translateX(-4px);
}

/* Carte */
.details-card {
    background: white;
    border-radius: 20px;
    overflow: hidden;
    box-shadow: 0 10px 35px rgba(0, 0, 0, 0.07);
    animation: appear 0.6s ease;
}

/* Couverture */
.cover-container {
    height: 350px;
    position: relative;
    overflow: hidden;
    /* background: linear-gradient(135deg, #667eea, #764ba2); */
}

.cover-image {
    width: 100%;
    height: 100%;
    object-fit: cover;
}

.cover-placeholder {
    height: 100%;
    display: flex;
    align-items: center;
    justify-content: center;
    color: white;
    font-size: 80px;
}

.cover-overlay {
    position: absolute;
    inset: 0;
    display: flex;
    align-items: flex-start;
    padding: 25px;
    background: linear-gradient(
        to bottom,
        rgba(0, 0, 0, 0.35),
        transparent 50%
    );
}

.department-label {
    background: rgba(255, 255, 255, 0.95);
    color: #667eea;
    padding: 9px 15px;
    border-radius: 30px;
    font-size: 13px;
    font-weight: 700;
}

/* Contenu */
.details-content {
    padding: 35px 40px;
}

.department-heading {
    display: flex;
    justify-content: space-between;
    align-items: center;
    gap: 20px;
}

.subtitle {
    color: #999;
    font-size: 11px;
    font-weight: 700;
    letter-spacing: 1.5px;
}

.department-heading h1 {
    color: #252b42;
    font-size: 30px;
    font-weight: 700;
    margin: 8px 0 0;
}

.domain-badge {
    display: inline-flex;
    align-items: center;
    gap: 8px;
    padding: 10px 16px;
    border-radius: 30px;
    background: #eeeaff;
    color: #764ba2;
    font-size: 13px;
    font-weight: 700;
    white-space: nowrap;
}

.divider {
    height: 1px;
    background: #eee;
    margin: 30px 0;
}

/* Histoire */
.information-section {
    display: flex;
    gap: 18px;
    margin-bottom: 30px;
}

.section-icon {
    width: 48px;
    height: 48px;
    flex-shrink: 0;
    display: flex;
    align-items: center;
    justify-content: center;
    border-radius: 12px;
    background: #eceeff;
    color: #667eea;
    font-size: 22px;
}

.section-content h3 {
    color: #333;
    font-size: 17px;
    font-weight: 700;
    margin-bottom: 12px;
}

.section-content p {
    color: #777;
    font-size: 14px;
    line-height: 1.8;
    white-space: pre-line;
    margin: 0;
}

/* Informations complémentaires */
.information-grid {
    display: grid;
    grid-template-columns: repeat(2, 1fr);
    gap: 18px;
}

.info-box {
    display: flex;
    align-items: center;
    gap: 15px;
    padding: 20px;
    border: 1px solid #eee;
    border-radius: 12px;
    background: #fafaff;
}

.info-box > i {
    font-size: 25px;
    color: #667eea;
}

.info-box span {
    display: block;
    font-size: 12px;
    color: #999;
    margin-bottom: 5px;
}

.info-box strong {
    color: #333;
    font-size: 14px;
}

/* Actions */
.actions-section {
    display: flex;
    justify-content: flex-end;
    gap: 12px;
    margin-top: 35px;
    padding-top: 25px;
    border-top: 1px solid #eee;
}

.edit-button,
.delete-button {
    display: flex;
    align-items: center;
    gap: 9px;
    padding: 13px 22px;
    border: none;
    border-radius: 10px;
    font-size: 14px;
    font-weight: 600;
    cursor: pointer;
    transition: 0.3s ease;
}

.edit-button {
    background: linear-gradient(135deg, #667eea, #764ba2);
    color: white;
}

.delete-button {
    background: #ffe8e8;
    color: #e74c3c;
}

.edit-button:hover,
.delete-button:hover {
    transform: translateY(-3px);
}

.edit-button:hover {
    box-shadow: 0 8px 18px rgba(102, 126, 234, 0.3);
}

.delete-button:hover {
    background: #ffd5d5;
}

/* Chargement */
.loading-state {
    text-align: center;
    padding: 80px 20px;
    color: #888;
}

.spinner {
    width: 40px;
    height: 40px;
    border: 4px solid #e5e7f5;
    border-top-color: #667eea;
    border-radius: 50%;
    animation: spin 0.8s linear infinite;
    margin: 0 auto 15px;
}

/* Introuvable */
.empty-state {
    text-align: center;
    background: white;
    border-radius: 20px;
    padding: 70px 20px;
    box-shadow: 0 10px 35px rgba(0, 0, 0, 0.05);
}

.empty-state > i {
    font-size: 55px;
    color: #667eea;
}

.empty-state h2 {
    color: #252b42;
    font-size: 23px;
    margin: 15px 0 8px;
}

.empty-state p {
    color: #999;
    font-size: 14px;
}

.empty-state button {
    margin-top: 15px;
    padding: 12px 20px;
    border: none;
    border-radius: 9px;
    background: #667eea;
    color: white;
    cursor: pointer;
}

/* Animations */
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

@keyframes spin {
    to {
        transform: rotate(360deg);
    }
}

/* Responsive */
@media (max-width: 650px) {
    .details-page {
        padding: 25px 12px;
    }

    .cover-container {
        height: 230px;
    }

    .details-content {
        padding: 25px 20px;
    }

    .department-heading {
        align-items: flex-start;
        flex-direction: column;
    }

    .department-heading h1 {
        font-size: 24px;
    }

    .information-grid {
        grid-template-columns: 1fr;
    }

    .actions-section {
        flex-direction: column;
    }

    .edit-button,
    .delete-button {
        justify-content: center;
        width: 100%;
    }
}
</style>
