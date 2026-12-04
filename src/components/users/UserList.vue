<template>
    <main>
        <h1> Liste des utilisateurs </h1>
        <table class="table table-striped">
            <thead>
                <tr>
                    <th scope="col">Nom</th>
                    <th scope="col">Prenom</th>
                    <th scope="col">Email</th>
                    <th scope="col">Naissance</th>
                    <th scope="col">Conduite</th>
                    <th scope="col">Photo</th>
                    <th scope="col">Actions</th>
                </tr>
            </thead>
            <tbody>

                <tr v-for="user in users" :key="user.id">
                    <td>{{ user.nom }}</td>
                    <td>{{ user.prenom }}</td>
                    <td>{{ user.email }}</td>
                    <td>{{ user.naissance }}</td>
                    <td>{{ user.conduite }}</td>
                    <td><img :src="user.photo" :alt="user.nom" width="100" height="80" crossorigin="anonymous"></td>
                    <td>
                        <button @click="goToUpdate(user.id)" class="btn btn-primary">Modifier</button>
                        <button @click="removeUser(user.id)" class="btn btn-danger">Supprimer</button>
                        <button @click="goToDetails(user.id)" class="btn btn-info">Voir</button>
                    </td>
                </tr>
            </tbody>

        </table>
        <button class="btn btn-primary" @click="goToAdd">Ajouter</button>
    </main>
</template>

<script setup>
import { ref, onBeforeMount } from 'vue';
import { useRouter } from 'vue-router'
import useUsers from '@/services/UserServices';
const { getAllUsers, deleteUser } = useUsers()
const users = ref([])
const router = useRouter()

onBeforeMount(() => {
    getAllUsers().then((data) => {
        users.value = data.users
    })
})

function goToUpdate(id) {
    router.push(`/users/${id}/add-or-update`)
}

function goToAdd() {
    router.push("/users/add-or-update")
}

function removeUser(id) {
    if (confirm("Voulez-vous vraiment supprimer cet utilisateur ?")) {
        deleteUser(id).then(() => {
            //On peut aussi lire depuis la base de donnees
            users.value = users.value.filter(user => user.id !== id)
        })
    }
}
function goToDetails(id) {
    router.push(`/users/${id}/details`)
}
</script>

<style lang="css" scoped></style>