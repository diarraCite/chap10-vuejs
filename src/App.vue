
<template>
  <header class="main-header">
    <nav class="navbar navbar-expand-lg custom-navbar">
      <div class="container-fluid px-4">

        <!-- Logo -->
        <RouterLink to="/" class="navbar-brand d-flex align-items-center gap-2">
          <div class="brand-icon">
            <i class="bi bi-mortarboard-fill"></i>
          </div>
          <div class="brand-text">
            <span class="brand-name">EduManager</span>
            <small>GESTION SCOLAIRE</small>
          </div>
        </RouterLink>

        <!-- Menu mobile -->
        <button
          class="navbar-toggler custom-toggler"
          type="button"
          data-bs-toggle="collapse"
          data-bs-target="#mainNavbar"
          aria-controls="mainNavbar"
          aria-expanded="false"
          aria-label="Toggle navigation"
        >
          <span class="navbar-toggler-icon"></span>
        </button>

        <!-- Navigation -->
        <div class="collapse navbar-collapse" id="mainNavbar">
          <ul class="navbar-nav mx-auto mb-2 mb-lg-0">

            <li class="nav-item">
              <RouterLink to="/" class="nav-link">
                <i class="bi bi-house-door me-2"></i>
                Accueil
              </RouterLink>
            </li>

            <li class="nav-item">
              <RouterLink to="/departments" class="nav-link">
                <i class="bi bi-building me-2"></i>
                Départements
              </RouterLink>
            </li>

            <li class="nav-item">
              <RouterLink to="/users" class="nav-link">
                <i class="bi bi-people me-2"></i>
                Utilisateurs
              </RouterLink>
            </li>

          </ul>

          <!-- Actions utilisateur -->
          <div class="user-actions">

            <div v-if="store.token" class="user-welcome">
              <div class="user-avatar">
                <i class="bi bi-person-fill"></i>
              </div>

              <div class="user-details">
                <small>Bienvenue</small>
                <strong>
                  {{ store.user?.nom || store.user?.name || 'Utilisateur' }}
                </strong>
              </div>
            </div>

            <button
              v-if="store.token"
              class="btn btn-logout"
              @click="Logout"
            >
              <i class="bi bi-box-arrow-right me-1"></i>
              Déconnexion
            </button>

            <button
              v-else
              class="btn btn-login"
              @click="login"
            >
              <i class="bi bi-box-arrow-in-right me-1"></i>
              Connexion
            </button>

          </div>
        </div>
      </div>
    </nav>
  </header>

  <main class="wrapper">
    <RouterView />
  </main>
</template>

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
  // console.log("roles", to.meta.role)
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

<style scoped>
/* Header */
.main-header {
  position: sticky;
  top: 0;
  z-index: 1000;
}

.custom-navbar {
  min-height: 62px;
  background: #ffffff;
  padding: 5px 0;
  box-shadow: 0 3px 15px rgba(15, 23, 42, 0.08);
  border-bottom: 1px solid #e2e8f0;
}

/* Logo */
.brand-icon {
  width: 38px;
  height: 38px;
  display: flex;
  align-items: center;
  justify-content: center;
  background: #eff6ff;
  color: #2563eb;
  border-radius: 11px;
  font-size: 21px;
}

.brand-name {
  display: block;
  color: #1e293b;
  font-size: 17px;
  font-weight: 800;
  line-height: 1.2;
}

.brand-text small {
  display: block;
  color: #64748b;
  font-size: 9px;
  letter-spacing: 1.3px;
}

/* Navigation */
.custom-navbar .navbar-nav {
  gap: 5px;
}

.custom-navbar .nav-link {
  display: flex;
  align-items: center;
  color: #475569;
  font-size: 13px;
  font-weight: 600;
  padding: 9px 14px !important;
  border-radius: 9px;
  transition: 0.3s;
}

.custom-navbar .nav-link:hover,
.custom-navbar .nav-link.router-link-exact-active {
  color: #2563eb;
  background: #eff6ff;
}

/* Utilisateur */
.user-actions {
  display: flex;
  align-items: center;
  gap: 12px;
}

.user-welcome {
  display: flex;
  align-items: center;
  gap: 9px;
  padding: 5px 10px;
  border-radius: 10px;
  background: #f8fafc;
}

.user-avatar {
  width: 32px;
  height: 32px;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  background: #dbeafe;
  color: #2563eb;
  font-size: 17px;
}

.user-details small {
  display: block;
  color: #94a3b8;
  font-size: 10px;
}

.user-details strong {
  display: block;
  color: #1e293b;
  font-size: 12px;
}

/* Boutons */
.btn-logout,
.btn-login {
  padding: 8px 14px;
  border-radius: 9px;
  font-size: 12px;
  font-weight: 700;
  transition: 0.3s;
}

.btn-logout {
  background: #fef2f2;
  color: #dc2626;
  border: 1px solid #fecaca;
}

.btn-logout:hover {
  background: #dc2626;
  color: #ffffff;
}

.btn-login {
  background: #2563eb;
  color: #ffffff;
  border: 1px solid #2563eb;
}

.btn-login:hover {
  background: #1d4ed8;
  color: #ffffff;
}

/* Contenu */
.wrapper {
  min-height: calc(100vh - 62px);
  background: #f8fafc;
}

/* Menu mobile */
.custom-toggler {
  border: 1px solid #e2e8f0;
  padding: 6px 9px;
}

.custom-toggler .navbar-toggler-icon {
  filter: none;
}

@media (max-width: 991px) {
  .custom-navbar .navbar-collapse {
    padding: 12px 5px;
  }

  .user-actions {
    border-top: 1px solid #e2e8f0;
    padding-top: 12px;
    justify-content: space-between;
  }
}

@media (max-width: 450px) {
  .user-actions {
    align-items: stretch;
    flex-direction: column;
  }

  .btn-logout,
  .btn-login {
    width: 100%;
  }
}
</style>
