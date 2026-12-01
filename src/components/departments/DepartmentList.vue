<template>
    <main>
        <h1> Liste des departements </h1>
        <table class="table table-striped">
            <thead>
                <tr>
                    <th scope="col">Nom</th>
                    <th scope="col">Histoire</th>
                    <th scope="col">Domaine</th>
                    <th scope="col">Image</th>
                    <th scope="col">Actions</th>
                </tr>
            </thead>
            <tbody>

                <tr v-for="department in departments" :key="department.id">
                    <td>{{ department.nom }}</td>
                    <td>{{ department.histoire }}</td>
                    <td>{{ department.domaine }}</td>
                    <td><img :src="department.image" :alt="department.nom" width="100" height="80" crossorigin="anonymous"></td>
                    <td>
                        <button @click="goToUpdate(department.id)" class="btn btn-primary">Modifier</button>
                        <button @click="removeDepartment(department.id)" class="btn btn-danger">Supprimer</button>
                        <button @click="goToDetails(department.id)" class="btn btn-info">Voir</button>
                    </td>
                </tr>
            </tbody>

        </table>
        <button class="btn btn-primary" @click="goToAdd">Ajouter un departement</button>
    </main>
</template>

<script setup>
import { ref, onBeforeMount } from 'vue';
import { useRouter } from 'vue-router'
import useDepartments from '../../services/DepartmentServices'
const { getAllDepartments, deleteDepartment } = useDepartments()
const departments = ref([])
const router = useRouter()

onBeforeMount(() => {
    getAllDepartments().then((data) => {
        departments.value = data.departments
    })
})

function goToUpdate(id){
    router.push(`/departments/${id}/edit`)
}

function goToAdd(){
    router.push("/departments/add")
}

function removeDepartment(id){
    if(confirm("Voulez-vous vraiment supprimer ce departement ?")){
        deleteDepartment(id).then(() => {
            //On peut aussi lire depuis la base de donnees
            departments.value = departments.value.filter(department => department.id !== id)
        })
    }
}
function goToDetails(id){
    router.push(`/departments/${id}/details`)
}
</script>

<style lang="css" scoped></style>