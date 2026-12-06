
<template>
    <main class="login-page">
        <div class="login-card">

            <div class="login-header">
                <div class="login-icon">
                    <i class="bi bi-person-circle"></i>
                </div>
                <h2>Bienvenue !</h2>
                <p>Connectez-vous à votre espace personnel</p>
            </div>

            <form @submit.prevent="handleSubmit">

                <div class="form-group">
                    <label for="email">Adresse email</label>
                    <div class="input-wrapper">
                        <i class="bi bi-envelope"></i>
                        <input
                            type="email"
                            id="email"
                            name="email"
                            v-model="user.email"
                            placeholder="exemple@email.com"
                            required
                        >
                    </div>
                </div>

                <div class="form-group">
                    <label for="mdp">Mot de passe</label>
                    <div class="input-wrapper">
                        <i class="bi bi-lock"></i>
                        <input
                            type="password"
                            id="mdp"
                            name="mot_de_passe"
                            v-model="user.mot_de_passe"
                            placeholder="Entrez votre mot de passe"
                            required
                        >
                    </div>
                </div>

                <button type="submit" class="login-button">
                    Se connecter
                    <i class="bi bi-arrow-right"></i>
                </button>

                <div class="register-section">
                    <span>Vous n'avez pas encore de compte ?</span>
                    <RouterLink to="/users/add-or-update">
                        S'inscrire
                    </RouterLink>
                </div>

            </form>

        </div>
    </main>
</template>

<script setup>
import { ref } from 'vue';
import useLogin from '@/services/LoginService';
import { useUserStore } from '@/stores/auth';
import { useRouter, RouterLink } from 'vue-router';

const router = useRouter();
const { login } = useLogin();
const store = useUserStore();

const user = ref({
    email: null,
    mot_de_passe: null
});

const handleSubmit = () => {
    login(user.value)
        .then(data => {
            store.setToken(data.token);
            store.setUser(data.user);
            router.push("/");
        })
        .catch(err => console.log(err));
};
</script>

<style scoped>
.login-page {
    min-height: 100vh;
    display: flex;
    align-items: center;
    justify-content: center;
    padding: 30px 15px;
    /* background: linear-gradient(135deg, #667eea, #764ba2); */
    font-family: 'Segoe UI', sans-serif;
}

.login-card {
    background: white;
    width: 100%;
    max-width: 440px;
    padding: 45px 40px;
    border-radius: 20px;
    box-shadow: 0 20px 60px rgba(0, 0, 0, 0.2);
    animation: appear 0.6s ease;
}

.login-header {
    text-align: center;
    margin-bottom: 35px;
}

.login-icon {
    width: 75px;
    height: 75px;
    background: linear-gradient(135deg, #667eea, #764ba2);
    color: white;
    border-radius: 50%;
    display: flex;
    align-items: center;
    justify-content: center;
    font-size: 35px;
    margin: 0 auto 20px;
}

.login-header h2 {
    font-size: 28px;
    font-weight: 700;
    color: #252b42;
    margin-bottom: 8px;
}

.login-header p {
    color: #888;
    font-size: 14px;
}

.form-group {
    margin-bottom: 22px;
}

.form-group label {
    display: block;
    font-size: 14px;
    font-weight: 600;
    color: #333;
    margin-bottom: 9px;
}

.input-wrapper {
    display: flex;
    align-items: center;
    border: 1px solid #e0e0e0;
    border-radius: 10px;
    padding: 0 15px;
    transition: all 0.3s ease;
    background: #fafafa;
}

.input-wrapper:focus-within {
    border-color: #667eea;
    background: white;
    box-shadow: 0 0 0 4px rgba(102, 126, 234, 0.12);
}

.input-wrapper i {
    color: #999;
    font-size: 18px;
}

.input-wrapper input {
    width: 100%;
    border: none;
    outline: none;
    background: transparent;
    padding: 15px 12px;
    font-size: 14px;
    color: #333;
}

.input-wrapper input::placeholder {
    color: #aaa;
}

.login-button {
    width: 100%;
    padding: 15px;
    border: none;
    border-radius: 10px;
    background: linear-gradient(135deg, #667eea, #764ba2);
    color: white;
    font-size: 16px;
    font-weight: 600;
    cursor: pointer;
    transition: all 0.3s ease;
    display: flex;
    justify-content: center;
    align-items: center;
    gap: 12px;
    margin-top: 30px;
}

.login-button:hover {
    transform: translateY(-3px);
    box-shadow: 0 8px 20px rgba(102, 126, 234, 0.35);
}

.login-button:active {
    transform: scale(0.98);
}

.register-section {
    text-align: center;
    margin-top: 25px;
    font-size: 13px;
    color: #777;
}

.register-section a {
    display: inline-block;
    margin-left: 5px;
    color: #667eea;
    font-weight: 700;
    text-decoration: none;
}

.register-section a:hover {
    color: #764ba2;
    text-decoration: underline;
}

@keyframes appear {
    from {
        opacity: 0;
        transform: translateY(20px);
    }
    to {
        opacity: 1;
        transform: translateY(0);
    }
}

@media (max-width: 480px) {
    .login-card {
        padding: 35px 22px;
    }

    .login-header h2 {
        font-size: 24px;
    }
}
</style>
