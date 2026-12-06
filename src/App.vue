<script setup>
import { RouterLink, RouterView, useRouter } from 'vue-router'
import { useUserStore } from './stores/auth'
import { storeToRefs } from 'pinia'
// const { token, user, logout } = storeToRefs(useUserStore())
const store = useUserStore()

const Logout = () => {
  store.logout()
  router.push("/login")
}
const login = () => {
  router.push("/login")
}
const router = useRouter()

router.beforeEach((to, from) => {

  const roles = store.user?.Roles?.map(role => role?.titre)||[]
  if (to.meta.requiresAuth && !store.token) {
    return { name: 'user-login' }
  }

  // if (to.meta.role && store.user?.role !== to.meta.role) {
  if (to.meta.role && !roles.includes(to.meta.role)) {
    return { name: 'department-list' }
  }

  // Empêcher un utilisateur connecté d'aller sur la page de login
  if (to.name === 'user-login' && store.token) {
    return { name: 'department-list' }
  }
})
</script>

<template>
  <header>
    <nav class="navbar navbar-expand-lg navbar-light bg-light">
      <div class="container-fluid">
        <RouterLink class="navbar-brand" to="#">SiteLogo</RouterLink>
        <button class="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarSupportedContent"
          aria-controls="navbarSupportedContent" aria-expanded="false" aria-label="Toggle navigation">
          <span class="navbar-toggler-icon"></span>
        </button>
        <div class="collapse navbar-collapse" id="navbarSupportedContent">
          <ul class="navbar-nav me-auto mb-2 mb-lg-0">
            <li class="nav-item">
              <RouterLink class="nav-link active" aria-current="page" to="/">Accueil</RouterLink>
            </li>
            <li class="nav-item">
              <RouterLink to="/departments">Departements</RouterLink>
            </li>
            <li class="nav-item">
              <RouterLink to="/users" v-if="roles?.includes(to.meta.role)">Utilisateurs</RouterLink>
            </li>
          </ul>
        </div>
      </div>
      <div class="info" v-if="store.user?.nom">Bienvenu {{ store.user?.nom }} <button class="btn btn-danger"
          @click="Logout">Logout</button></div>
      <div class="info" v-else><button class="btn btn-success" @click="login">Login</button></div>
    </nav>

  </header>
  <div class="wrapper">
    <RouterView />
  </div>

</template>

<style scoped>
header {
  line-height: 1.5;
  /* max-height: 100vh; */
}

nav {
  /* width: 100%; */
  font-size: 12px;
  text-align: center;
  /* margin-top: 2rem; */
}

nav a.router-link-exact-active {
  color: var(--color-text);
}

nav a.router-link-exact-active:hover {
  background-color: transparent;
}

nav a {
  display: inline-block;
  padding: 0 1rem;
  border-left: 1px solid var(--color-border);
  text-decoration: none;
}

nav a:first-of-type {
  border: 0;
}

.info {
  width: 30%;
}
</style>
