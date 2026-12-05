<template>
    <main class="container py-4">

        <div class="d-flex justify-content-between align-items-center mb-4">

            <h1 class="fw-bold">Nos utilisateurs</h1>
            <span class="badge bg-primary rounded-pill p-2">{{ users.length }} utilisateurs</span>
        </div>

        <div class="row g-4">

            <UserCard v-for="user in users" 
            :key="user.id" 
            :user="user" 
            @voir="goToDetails" 
            @modifier="goToUpdate"
            @supprimer="removeUser" />

        </div>
        <button class="btn btn-primary mt-4" @click="goToAdd">Ajouter</button>
    </main>
</template>

<script setup>
import UserCard from './UserCard.vue'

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
