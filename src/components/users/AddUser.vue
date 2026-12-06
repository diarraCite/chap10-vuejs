
<template>
    <main class="user-page">
        <div class="user-card">

            <!-- En-tête -->
            <div class="user-header">
                <div class="header-icon">
                    <i class="bi bi-person-plus-fill"></i>
                </div>

                <h2>
                    {{ id ? "Modifier un utilisateur" : "Créer un compte" }}
                </h2>

                <p>
                    {{ id
                        ? "Modifiez les informations de votre utilisateur."
                        : "Remplissez les informations pour créer un nouvel utilisateur."
                    }}
                </p>
            </div>

            <form @submit.prevent="handleSubmit">

                <!-- Informations personnelles -->
                <div class="section-title">
                    <i class="bi bi-person-vcard"></i>
                    Informations personnelles
                </div>

                <div class="form-grid">

                    <div class="form-group">
                        <label for="nom">Nom</label>
                        <div class="input-wrapper">
                            <i class="bi bi-person"></i>
                            <input
                                type="text"
                                id="nom"
                                name="nom"
                                v-model="user.nom"
                                placeholder="Votre nom"
                                required
                            >
                        </div>
                    </div>

                    <div class="form-group">
                        <label for="prenom">Prénom</label>
                        <div class="input-wrapper">
                            <i class="bi bi-person"></i>
                            <input
                                type="text"
                                id="prenom"
                                name="prenom"
                                v-model="user.prenom"
                                placeholder="Votre prénom"
                                required
                            >
                        </div>
                    </div>

                    <div class="form-group">
                        <label for="email">Adresse email</label>
                        <div class="input-wrapper">
                            <i class="bi bi-envelope"></i>
                            <input
                                type="email"
                                id="email"
                                name="email"
                                v-model="user.email"
                                placeholder="exemple@email.com"
                                required
                            >
                        </div>
                    </div>

                    <div class="form-group">
                        <label for="mdp">
                            Mot de passe
                        </label>
                        <div class="input-wrapper">
                            <i class="bi bi-lock"></i>
                            <input
                                type="password"
                                id="mdp"
                                name="mot_de_passe"
                                v-model="user.mot_de_passe"
                                placeholder="Mot de passe"
                                :required="!id"
                            >
                        </div>
                    </div>

                    <div class="form-group">
                        <label for="naissance">Date de naissance</label>
                        <div class="input-wrapper">
                            <i class="bi bi-calendar-event"></i>
                            <input
                                type="date"
                                id="naissance"
                                name="naissance"
                                v-model="user.naissance"
                            >
                        </div>
                    </div>

                </div>

                <!-- Informations complémentaires -->
                <div class="section-title">
                    <i class="bi bi-card-text"></i>
                    Informations complémentaires
                </div>

                <div class="form-group">
                    <label for="biographie">Biographie</label>
                    <div class="textarea-wrapper">
                        <textarea
                            id="biographie"
                            name="biographie"
                            v-model="user.biographie"
                            placeholder="Parlez-nous un peu de vous..."
                            rows="4"
                        ></textarea>
                    </div>
                </div>

                <div class="form-grid">

                    <div class="form-group">
                        <label for="conduite">Conduite</label>
                        <div class="input-wrapper">
                            <i class="bi bi-car-front"></i>
                            <select
                                id="conduite"
                                name="conduite"
                                v-model="user.conduite"
                            >
                                <option value="">Choisir une option</option>
                                <option value="excellente">Excellente</option>
                                <option value="bonne">Bonne</option>
                                <option value="passable">Passable</option>
                            </select>
                        </div>
                    </div>

                    <div class="form-group">
                        <label for="domaine">Département</label>
                        <div class="input-wrapper">
                            <i class="bi bi-building"></i>
                            <select
                                id="domaine"
                                name="DepartmentId"
                                v-model="user.DepartmentId"
                            >
                                <option value="">Choisir un département</option>
                                <option
                                    :value="department.id"
                                    v-for="department in departments"
                                    :key="department.id"
                                >
                                    {{ department.nom }}
                                </option>
                            </select>
                        </div>
                    </div>

                </div>

                <!-- Photo -->
                <div class="section-title">
                    <i class="bi bi-image"></i>
                    Photo de profil
                </div>

                <div class="photo-upload">
                    <div class="photo-icon">
                        <i class="bi bi-cloud-arrow-up"></i>
                    </div>

                    <div class="photo-content">
                        <label for="photo">Choisir une photo</label>
                        <p>Formats acceptés : JPG, PNG, JPEG</p>
                    </div>

                    <input
                        type="file"
                        id="photo"
                        name="photo"
                        accept="image/*"
                        @change="handleImage"
                    >
                </div>

                <!-- Boutons -->
                <div class="form-actions">

                    <button
                        type="button"
                        class="cancel-button"
                        @click="router.push('/users')"
                    >
                        <i class="bi bi-x-circle"></i>
                        Annuler
                    </button>

                    <button type="submit" class="submit-button">
                        <i class="bi bi-check-circle"></i>
                        {{ id ? "Enregistrer les modifications" : "Créer l'utilisateur" }}
                    </button>

                </div>

            </form>
        </div>
    </main>
</template>

<script setup>
import { ref, onBeforeMount } from 'vue';
import useUsers from '@/services/UserServices';
import { useRouter, useRoute } from 'vue-router';
import useDepartments from '@/services/DepartmentServices';

const router = useRouter();
const route = useRoute();
const { id } = route.params;

const { addUser, updateUser, getUserById } = useUsers();
const { getAllDepartments } = useDepartments();

const user = ref({
    nom: null,
    prenom: null,
    email: null,
    mot_de_passe: null,
    naissance: null,
    biographie: null,
    conduite: "",
    DepartmentId: "",
    photo: null
});

const departments = ref([]);

const handleImage = (e) => {
    const file = e.target.files[0];
    if (file) {
        user.value.photo = file;
    }
};

const handleSubmit = () => {
    let formData = new FormData();

    for (let key in user.value) {
        if (user.value[key] !== null) {
            formData.append(key, user.value[key]);
        }
    }

    id
        ? updateUser(id, formData)
            .then(data => {
                console.log(data);
                router.push("/users");
            })
            .catch(err => console.log(err))
        : addUser(formData)
            .then(data => {
                console.log(data);
                router.push("/users");
            })
            .catch(err => console.log(err));
};

onBeforeMount(() => {
    getAllDepartments()
        .then(data => {
            departments.value = data.departments;
        });

    if (id) {
        getUserById(id)
            .then(data => user.value = data)
            .catch(err => console.log("Erreur de lecture", err));
    }
});
</script>

<style scoped>
.user-page {
    min-height: 100vh;
    padding: 45px 20px;
    display: flex;
    justify-content: center;
    align-items: center;
    /* background: linear-gradient(135deg, #667eea, #764ba2); */
    font-family: 'Segoe UI', sans-serif;
}

.user-card {
    width: 100%;
    max-width: 850px;
    background: white;
    padding: 40px;
    border-radius: 20px;
    box-shadow: 0 20px 60px rgba(0, 0, 0, 0.2);
    animation: appear 0.6s ease;
}

.user-header {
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

.user-header h2 {
    color: #252b42;
    font-weight: 700;
    font-size: 27px;
    margin-bottom: 8px;
}

.user-header p {
    color: #888;
    font-size: 14px;
}

.section-title {
    display: flex;
    align-items: center;
    gap: 10px;
    color: #667eea;
    font-size: 16px;
    font-weight: 700;
    padding-bottom: 12px;
    margin: 30px 0 20px;
    border-bottom: 1px solid #eee;
}

.section-title i {
    font-size: 19px;
}

.form-grid {
    display: grid;
    grid-template-columns: repeat(2, 1fr);
    gap: 20px;
}

.form-group {
    margin-bottom: 20px;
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
    border: 1px solid #e0e0e0;
    border-radius: 10px;
    padding: 0 14px;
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
    border: none;
    outline: none;
    background: transparent;
    padding: 14px 12px;
    font-size: 14px;
    color: #333;
    min-width: 0;
}

.input-wrapper select {
    cursor: pointer;
}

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

.textarea-wrapper textarea::placeholder,
.input-wrapper input::placeholder {
    color: #aaa;
}

.photo-upload {
    display: flex;
    align-items: center;
    gap: 15px;
    padding: 20px;
    border: 2px dashed #d6d9f5;
    border-radius: 12px;
    background: #fafaff;
    transition: 0.3s ease;
}

.photo-upload:hover {
    border-color: #667eea;
    background: #f4f5ff;
}

.photo-icon {
    width: 50px;
    height: 50px;
    flex-shrink: 0;
    border-radius: 12px;
    display: flex;
    align-items: center;
    justify-content: center;
    background: #e9ebff;
    color: #667eea;
    font-size: 25px;
}

.photo-content {
    flex: 1;
}

.photo-content label {
    color: #333;
    font-weight: 600;
    font-size: 14px;
}

.photo-content p {
    color: #999;
    font-size: 12px;
    margin: 5px 0 0;
}

.photo-upload input {
    max-width: 220px;
    font-size: 12px;
}

.form-actions {
    display: flex;
    justify-content: flex-end;
    gap: 12px;
    margin-top: 35px;
}

.cancel-button,
.submit-button {
    padding: 13px 20px;
    border: none;
    border-radius: 10px;
    font-size: 14px;
    font-weight: 600;
    cursor: pointer;
    transition: 0.3s ease;
    display: flex;
    align-items: center;
    justify-content: center;
    gap: 8px;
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

.form-footer {
    text-align: center;
    border-top: 1px solid #eee;
    margin-top: 30px;
    padding-top: 20px;
    color: #999;
    font-size: 12px;
}

.form-footer i {
    color: #28a745;
    margin-right: 5px;
}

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

@media (max-width: 650px) {
    .user-page {
        padding: 20px 12px;
    }

    .user-card {
        padding: 30px 20px;
    }

    .form-grid {
        grid-template-columns: 1fr;
        gap: 0;
    }

    .user-header h2 {
        font-size: 23px;
    }

    .form-actions {
        flex-direction: column-reverse;
    }

    .cancel-button,
    .submit-button {
        width: 100%;
    }

    .photo-upload {
        flex-wrap: wrap;
    }

    .photo-upload input {
        width: 100%;
        max-width: 100%;
    }
}
</style>
