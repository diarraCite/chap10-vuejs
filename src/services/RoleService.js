import http from "./http";

const useRole = () => {
    const getAllRoles = async () => {
        try {
            const result = await http.get("/roles")
            return result.data.data

        } catch (error) {
            console.log("Probleme de lecture des roles", error)
        }
    }

    return {
        getAllRoles
    }
}

export default useRole