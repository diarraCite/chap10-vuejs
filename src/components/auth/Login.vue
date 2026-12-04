<template>
    <main>
        <form @submit.prevent="handleSubmit">
            <div class="mb-3">
                <label for="email" class="form-label">Email</label>
                <input type="email" class="form-control" id="email" name="email" v-model="user.email">
            </div>
            <div class="mb-3">
                <label for="mdp" class="form-label">Mot de passe</label>
                <input type="password" class="form-control" id="mdp" name="mot_de_passe" v-model="user.mot_de_passe">
            </div>
            <button type="submit" class="btn btn-primary">Connecter</button>
            <RouterLink to="/users/add-or-update">Pas de compte? S'inscrire</RouterLink>
        </form>
    </main>
</template>

<script setup>
import { ref } from 'vue';
import useLogin from '@/services/LoginService';
import { useUserStore } from '@/stores/auth';
import { useRouter, RouterLink } from 'vue-router';

const router = useRouter()
const { login } = useLogin()
const store = useUserStore()
// const { setToken, setUser } = useUserStore()

const user = ref({
    email: null,
    mot_de_passe: null
});


const handleSubmit = () => {

    login(user.value)
        .then(data => {
            // console.log(data)
            store.setToken(data.token)
            store.setUser(data.user)
            router.push("/")
        })
        .catch(err => console.log(err))

}
</script>

<style lang="css" scoped>
button {
    margin-right: 1em;
}

a {
    text-decoration: none;
}
a:hover{
    border-radius: 10px;
}
</style>