<template>
    <main>
        <h1>{{ id ? "Mise a jour de l'utilisateur" : "Ajout d'un utilisateur" }}</h1>
        <form @submit.prevent="handleSubmit">
            <div class="mb-3">
                <label for="nom" class="form-label">Nom</label>
                <input type="text" class="form-control" id="nom" name="nom" v-model="user.nom">
            </div>
            <div class="mb-3">
                <label for="prenom" class="form-label">Prenom</label>
                <input type="text" class="form-control" id="prenom" name="prenom" v-model="user.prenom">
            </div>
            <div class="mb-3">
                <label for="email" class="form-label">Email</label>
                <input type="email" class="form-control" id="email" name="email" v-model="user.email">
            </div>
            <div class="mb-3">
                <label for="mdp" class="form-label">Mot de passe</label>
                <input type="password" class="form-control" id="mdp" name="mot_de_passe" v-model="user.mot_de_passe">
            </div>
            <div class="mb-3">
                <label for="naissance" class="form-label">Naissance</label>
                <input type="date" class="form-control" id="naissance" name="naissance" v-model="user.naissance">
            </div>
            <div class="mb-3">
                <label for="biographie" class="form-label">Biographie</label>
                <textarea class="form-control" id="biographie" name="biographie" v-model="user.biographie"></textarea>
            </div>
            <div class="mb-3">
                <label for="conduite" class="form-label">Conduite</label>
                <select class="form-select" name="conduite" v-model="user.conduite">
                    <option selected value="">Choisir</option>
                    <option value="excellente">Excellente</option>
                    <option value="bonne">Bonne</option>
                    <option value="passable">Passable</option>
                </select>
            </div>
            <div class="mb-3">
                <label for="domaine" class="form-label">Departement</label>
                <select class="form-select" name="DepartmentId" v-model="user.DepartmentId">
                    <option selected value="">Choisir le departement</option>
                    <option :value="department.id" v-for="department in departments" :key="department.id">{{
                        department.nom }}</option>
                </select>
            </div>
            <div class="mb-3">
                <label for="photo" class="form-label">Photo</label>
                <input type="file" class="form-control" id="photo" name="photo" @change="handleImage">
            </div>
            <button type="submit" class="btn btn-primary">Soumettre</button>
        </form>
    </main>
</template>

<script setup>
import { ref, onBeforeMount } from 'vue';
import useUsers from '@/services/UserServices';
import { useRouter, useRoute } from 'vue-router';
import useDepartments from '@/services/DepartmentServices';
const router = useRouter()
const route = useRoute()
const { id } = route.params
const { addUser, updateUser, getUserById } = useUsers()
const { getAllDepartments } = useDepartments()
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
const departments = ref([])
const handleImage = (e) => {
    const file = e.target.files[0]
    // console.log("file", file)
    user.value.photo = file
}

const handleSubmit = () => {
    let formData = new FormData()
    for (let key in user.value) {
        formData.append(key, user.value[key])
    }
    // console.log("form data", formData)
    id ? updateUser(id, formData)
        .then(data => {
            console.log(data)
            router.push("/users")
        })
        .catch(err => console.log(err))
        : addUser(formData)
            .then(data => {
                console.log(data)
                router.push("/users")
            })
            .catch(err => console.log(err))

}
onBeforeMount(() => {
    getAllDepartments().then((data) => {
        departments.value = data.departments
    })
    id && getUserById(id)
        .then(data => user.value = data)
        .catch(err => console.log("Erreur de lecture", err))

})
</script>

<style lang="css" scoped></style>