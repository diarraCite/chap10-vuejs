
<template>
    <main class="department-page">

        <div class="department-container">

            <!-- En-tête -->
            <div class="page-header">
                <div>
                    <h1>Gestion des départements</h1>
                    <p>Consultez et gérez les différents départements.</p>
                </div>

                <button class="add-button" @click="goToAdd">
                    <i class="bi bi-plus-circle"></i>
                    Ajouter un département
                </button>
            </div>

            <!-- Statistiques -->
            <div class="stats-card">
                <div class="stats-icon">
                    <i class="bi bi-building"></i>
                </div>
                <div>
                    <span>Nombre total de départements</span>
                    <h2>{{ departments.length }}</h2>
                </div>
            </div>

            <!-- Tableau -->
            <div class="table-card">

                <div class="table-header">
                    <div>
                        <h3>Liste des départements</h3>
                        <p>Retrouvez ici tous les départements enregistrés.</p>
                    </div>

                    <div class="search-box">
                        <i class="bi bi-search"></i>
                        <input
                            type="text"
                            v-model="search"
                            placeholder="Rechercher un département..."
                        >
                    </div>
                </div>

                <div class="table-responsive">
                    <table class="department-table">

                        <thead>
                            <tr>
                                <th>Département</th>
                                <th>Histoire</th>
                                <th>Domaine</th>
                                <th>Image</th>
                                <th>Actions</th>
                            </tr>
                        </thead>

                        <tbody>
                            <tr
                                v-for="department in filteredDepartments"
                                :key="department.id"
                            >
                                <td>
                                    <div class="department-name">
                                        <div class="name-icon">
                                            <i class="bi bi-building"></i>
                                        </div>
                                        <strong>{{ department.nom }}</strong>
                                    </div>
                                </td>

                                <td>
                                    <span class="history-text">
                                        {{ department.histoire || 'Aucune description' }}
                                    </span>
                                </td>

                                <td>
                                    <span class="domain-badge">
                                        {{ department.domaine }}
                                    </span>
                                </td>

                                <td>
                                    <img
                                        v-if="department.image"
                                        :src="department.image"
                                        :alt="department.nom"
                                        class="department-image"
                                        crossorigin="anonymous"
                                    >
                                    <div v-else class="no-image">
                                        <i class="bi bi-image"></i>
                                    </div>
                                </td>

                                <td>
                                    <div class="action-buttons">

                                        <button
                                            class="action-btn view-btn"
                                            title="Voir les détails"
                                            @click="goToDetails(department.id)"
                                        >
                                            <i class="bi bi-eye"></i>
                                        </button>

                                        <button
                                            class="action-btn edit-btn"
                                            title="Modifier"
                                            @click="goToUpdate(department.id)"
                                        >
                                            <i class="bi bi-pencil-square"></i>
                                        </button>

                                        <button
                                            class="action-btn delete-btn"
                                            title="Supprimer"
                                            @click="removeDepartment(department.id)"
                                        >
                                            <i class="bi bi-trash"></i>
                                        </button>

                                    </div>
                                </td>
                            </tr>

                            <!-- Aucun résultat -->
                            <tr v-if="filteredDepartments.length === 0">
                                <td colspan="5" class="empty-state">
                                    <i class="bi bi-folder-x"></i>
                                    <h4>Aucun département trouvé</h4>
                                    <p>Essayez avec un autre terme de recherche.</p>
                                </td>
                            </tr>

                        </tbody>
                    </table>
                </div>

                <div class="table-footer">
                    <span>
                        {{ filteredDepartments.length }}
                        département(s) affiché(s)
                    </span>
                </div>

            </div>

        </div>

    </main>
</template>

<script setup>
import { ref, computed, onBeforeMount } from 'vue';
import { useRouter } from 'vue-router';
import useDepartments from '../../services/DepartmentServices';

const { getAllDepartments, deleteDepartment } = useDepartments();

const departments = ref([]);
const search = ref('');

const router = useRouter();

// Recherche dynamique
const filteredDepartments = computed(() => {
    return departments.value.filter(department => {
        const term = search.value.toLowerCase();

        return (
            (department.nom || '').toLowerCase().includes(term) ||
            (department.histoire || '').toLowerCase().includes(term) ||
            (department.domaine || '').toLowerCase().includes(term)
        );
    });
});

// Chargement des départements
onBeforeMount(() => {
    getAllDepartments()
        .then(data => {
            departments.value = data.departments;
        })
        .catch(err => console.log("Erreur de chargement", err));
});

// Navigation
function goToUpdate(id) {
    router.push(`/departments/${id}/edit`);
}

function goToAdd() {
    router.push("/departments/add");
}

function goToDetails(id) {
    router.push(`/departments/${id}/details`);
}

// Suppression
function removeDepartment(id) {
    if (confirm("Voulez-vous vraiment supprimer ce département ?")) {
        deleteDepartment(id)
            .then(() => {
                departments.value = departments.value.filter(
                    department => department.id !== id
                );
            })
            .catch(err => console.log("Erreur de suppression", err));
    }
}
</script>

<style scoped>
.department-page {
    min-height: 100vh;
    padding: 40px 25px;
    background: #f4f5fb;
    font-family: 'Segoe UI', sans-serif;
}

.department-container {
    max-width: 1400px;
    margin: auto;
}

/* En-tête */
.page-header {
    display: flex;
    justify-content: space-between;
    align-items: center;
    gap: 20px;
    margin-bottom: 30px;
}

.page-header h1 {
    color: #252b42;
    font-size: 28px;
    font-weight: 700;
    margin-bottom: 8px;
}

.page-header p {
    color: #888;
    font-size: 14px;
    margin: 0;
}

.add-button {
    display: flex;
    align-items: center;
    gap: 9px;
    padding: 13px 20px;
    border: none;
    border-radius: 10px;
    background: linear-gradient(135deg, #667eea, #764ba2);
    color: white;
    font-weight: 600;
    cursor: pointer;
    transition: 0.3s ease;
}

.add-button:hover {
    transform: translateY(-3px);
    box-shadow: 0 8px 20px rgba(102, 126, 234, 0.3);
}

/* Statistiques */
.stats-card {
    display: flex;
    align-items: center;
    gap: 18px;
    background: white;
    padding: 22px;
    border-radius: 15px;
    box-shadow: 0 4px 15px rgba(0, 0, 0, 0.04);
    margin-bottom: 25px;
    max-width: 350px;
}

.stats-icon {
    width: 55px;
    height: 55px;
    display: flex;
    align-items: center;
    justify-content: center;
    background: #eceeff;
    color: #667eea;
    border-radius: 12px;
    font-size: 25px;
}

.stats-card span {
    font-size: 13px;
    color: #888;
}

.stats-card h2 {
    font-size: 25px;
    color: #252b42;
    font-weight: 700;
    margin: 4px 0 0;
}

/* Tableau */
.table-card {
    background: white;
    border-radius: 16px;
    padding: 25px;
    box-shadow: 0 4px 20px rgba(0, 0, 0, 0.04);
}

.table-header {
    display: flex;
    justify-content: space-between;
    align-items: center;
    gap: 20px;
    margin-bottom: 25px;
}

.table-header h3 {
    font-size: 19px;
    color: #252b42;
    font-weight: 700;
    margin-bottom: 5px;
}

.table-header p {
    color: #999;
    font-size: 13px;
    margin: 0;
}

/* Recherche */
.search-box {
    display: flex;
    align-items: center;
    gap: 10px;
    padding: 0 14px;
    background: #f8f9fd;
    border: 1px solid #e5e7f0;
    border-radius: 9px;
    min-width: 260px;
}

.search-box i {
    color: #999;
}

.search-box input {
    border: none;
    outline: none;
    background: transparent;
    padding: 12px 0;
    width: 100%;
    font-size: 13px;
}

/* Tableau */
.table-responsive {
    width: 100%;
    overflow-x: auto;
}

.department-table {
    width: 100%;
    border-collapse: collapse;
    text-align: left;
}

.department-table thead {
    background: #f6f7fc;
}

.department-table th {
    padding: 16px 14px;
    color: #777;
    font-size: 12px;
    text-transform: uppercase;
    letter-spacing: 0.5px;
    font-weight: 700;
    white-space: nowrap;
}

.department-table td {
    padding: 16px 14px;
    border-bottom: 1px solid #f0f0f0;
    color: #555;
    font-size: 13px;
    vertical-align: middle;
}

.department-table tbody tr {
    transition: 0.2s ease;
}

.department-table tbody tr:hover {
    background: #fafaff;
}

/* Nom */
.department-name {
    display: flex;
    align-items: center;
    gap: 12px;
    min-width: 150px;
}

.department-name strong {
    color: #333;
    font-size: 14px;
}

.name-icon {
    width: 38px;
    height: 38px;
    display: flex;
    align-items: center;
    justify-content: center;
    border-radius: 10px;
    background: #eceeff;
    color: #667eea;
    font-size: 18px;
}

/* Histoire */
.history-text {
    display: -webkit-box;
    -webkit-box-orient: vertical;
    -webkit-line-clamp: 2;
    overflow: hidden;
    max-width: 250px;
    line-height: 1.5;
}

/* Domaine */
.domain-badge {
    display: inline-block;
    background: #eeeaff;
    color: #764ba2;
    padding: 7px 12px;
    border-radius: 20px;
    font-size: 12px;
    font-weight: 600;
    white-space: nowrap;
}

/* Image */
.department-image {
    width: 75px;
    height: 60px;
    object-fit: cover;
    border-radius: 9px;
    border: 1px solid #eee;
}

.no-image {
    width: 75px;
    height: 60px;
    display: flex;
    align-items: center;
    justify-content: center;
    background: #f0f0f5;
    color: #aaa;
    border-radius: 9px;
    font-size: 22px;
}

/* Actions */
.action-buttons {
    display: flex;
    align-items: center;
    gap: 8px;
}

.action-btn {
    width: 35px;
    height: 35px;
    border: none;
    border-radius: 8px;
    cursor: pointer;
    transition: 0.3s ease;
    font-size: 15px;
}

.view-btn {
    background: #e5f3ff;
    color: #1684cc;
}

.edit-btn {
    background: #fff3dc;
    color: #e59b21;
}

.delete-btn {
    background: #ffe8e8;
    color: #e74c3c;
}

.action-btn:hover {
    transform: translateY(-3px);
    filter: brightness(0.95);
}

/* Aucun résultat */
.empty-state {
    text-align: center !important;
    padding: 50px 20px !important;
}

.empty-state i {
    font-size: 40px;
    color: #b5b9d1;
}

.empty-state h4 {
    color: #555;
    margin: 12px 0 5px;
}

.empty-state p {
    color: #999;
    margin: 0;
}

/* Pied du tableau */
.table-footer {
    padding-top: 20px;
    margin-top: 10px;
    border-top: 1px solid #eee;
    color: #999;
    font-size: 12px;
}

/* Responsive */
@media (max-width: 768px) {
    .department-page {
        padding: 25px 12px;
    }

    .page-header {
        flex-direction: column;
        align-items: flex-start;
    }

    .page-header h1 {
        font-size: 23px;
    }

    .table-card {
        padding: 18px 12px;
    }

    .table-header {
        flex-direction: column;
        align-items: flex-start;
    }

    .search-box {
        width: 100%;
        min-width: 0;
    }

    .add-button {
        width: 100%;
        justify-content: center;
    }

    .stats-card {
        max-width: 100%;
    }
}
</style>
