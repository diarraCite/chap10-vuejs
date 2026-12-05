<template>
    <main>
        <h1>Ajouter des roles a cet utilisateur</h1>

        <form @submit.prevent="handleSubmit">
            <div class="mb-3">
                <label for="roles" class="form-label">Choisir les roles</label>
                <select multiple class="form-select" name="roles" v-model="ids">
                    <option :value="role.id" v-for="role in roles" :key="role.id">{{ role.titre }}</option>
                </select>
            </div>
            <button type="submit" class="btn btn-primary">Soumettre</button>
        </form>
    </main>
</template>

<script setup>
import { ref, onBeforeMount } from 'vue';
import useRole from '@/services/RoleService';
import useUsers from '@/services/UserServices';
import { useRouter, useRoute } from 'vue-router';

const router = useRouter()
const route = useRoute()
const { id } = route.params

const { getAllRoles } = useRole()
const { addRoleToUser } = useUsers()

const roles = ref([]);
const ids = ref([])

const handleSubmit = () => {
    addRoleToUser(id, { ids: ids.value })
        .then(data => {
            console.log(data)
            router.push("/users")
        })
        .catch(err => console.log(err))

}
onBeforeMount(() => {
    getAllRoles()
        .then((data) => roles.value = data)
        .catch(err => console.log("erreur de lecture des roles", err))
})

</script>

<style lang="css" scoped></style>