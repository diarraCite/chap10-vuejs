import http from "./http";

const useLogin = () => {
    const login = async (data) => {
        try {
            const result = await http.post("/login", data)
            return result.data.data
        } catch (error) {
            console.log("Erreur de connexion", error)
        }

    }

    return {
        login
    }
}

export default useLogin