import http from "./http"

//Services pour les routes de l'API liees aux utilisateurs

const useUsers = () => {

    //Lire tous les utilisateurs
    const getAllUsers = async () => {
        try {
            const result = await http.get('/users')
            return result.data.data
        } catch (err) {
            console.log("erreur de recuperations des utilisateurs", err)
        }
    }

    return {
        getAllUsers
    }
}

export default useUsers