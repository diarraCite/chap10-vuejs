<template>
    <main>
        <form @submit.prevent="handleSubmit">
            <div class="mb-3">
                <label for="nom" class="form-label">Nom du departement</label>
                <input type="text" class="form-control" id="nom" name="nom" v-model="departement.nom">
            </div>
            <div class="mb-3">
                <label for="histoire" class="form-label">Histoire</label>
                <input type="text" class="form-control" id="histoire" name="histoire" v-model="departement.histoire">
            </div>
            <div class="mb-3">
                <label for="domaine" class="form-label">Domaine</label>
                <select class="form-select" name="domaine" v-model="departement.domaine">
                    <option selected value="">Choisir le domaine</option>
                    <option value="sciences">Sciences</option>
                    <option value="literature">Literature</option>
                    <option value="autre">Autre</option>
                </select>
            </div>
            <div class="mb-3">
                <label for="image" class="form-label">Image</label>
                <input type="file" class="form-control" id="image" name="image" @change="handleImage">
            </div>
            <button type="submit" class="btn btn-primary">Soumettre</button>
        </form>
    </main>
</template>

<script setup>
import { ref } from 'vue';
import useDepartments from '@/services/DepartmentServices';
import { useRouter } from 'vue-router';

const router = useRouter()
const { addDepartment } = useDepartments()

const departement = ref({
    nom: null,
    domaine: "",
    histoire: null,
    image: null
});
const handleImage = (e) => {
    const file = e.target.files[0]
    // console.log("file", file)
    departement.value.image = file
}

const handleSubmit = () => {
    let formData = new FormData()
    for (let key in departement.value) {
        formData.append(key, departement.value[key])
    }
    // console.log("form data", formData)
    addDepartment(formData)
        .then(data => {
            console.log(data)
            router.push("/departments")
        })
        .catch(err => console.log(err))

}
</script>

<style lang="css" scoped></style>