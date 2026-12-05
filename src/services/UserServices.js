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

    const addUser = async (data) => {
        try {
            const result = await http.post("/users", data)
            return result.data
        } catch (err) {
            console.log("erreur de creation de utilisateurs", err)
        }
    }

    const deleteUser = async (id) => {
        try {
            const result = await http.delete(`/users/${id}`)
            return result.data
        } catch (err) {
            console.log("erreur de suppression de l'utilisateur", err)
        }
    }

    const updateUser = async (id, data) => {
        try {
            const result = await http.put(`/users/${id}`, data)
            return result.data
        } catch (err) {
            console.log("erreur de mise a jour de l'utilisateur", err)
        }
    }

    const getUserById = async (id) => {
        try {
            const result = await http.get(`/users/${id}`)
            return result.data.data
        } catch (err) {
            console.log("erreur de lecture de l'utilisateur", err)
        }
    }

    const addRoleToUser = async (id,data) => {
        try {
            const result = await http.post(`/users/${id}/roles`, data)
            return result.data
        } catch (err) {
            console.log("erreur d'ajout de roles a l'utilisateur", err)
        }
    }

    return {
        getAllUsers,
        addUser,
        deleteUser,
        updateUser,
        getUserById,
        addRoleToUser
    }
}

export default useUsers