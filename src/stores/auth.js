import { ref } from 'vue'
import { defineStore } from 'pinia'

export const useUserStore = defineStore('auth', () => {

  const user = ref({})
  const token = ref(null)

  function setUser(val) {
    user.value = val
  }

  function setToken(val) {
    token.value = val
  }

  function logout() {
    setToken(null)
    setUser({})
  }

  return { token, user, setToken, setUser, logout }
}, {
  persist: true,
})
