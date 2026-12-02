<script setup>
import { RouterLink, RouterView } from 'vue-router'
import { useUserStore } from './stores/auth'
const { token, user } = useUserStore()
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
              <RouterLink to="/users">Utilisateurs</RouterLink>
            </li>
          </ul>
        </div>
      </div>
       <div v-if="user.nom">Bienvenu {{ user.nom }}</div>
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
</style>
