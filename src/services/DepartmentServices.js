import http from './http'

const useDepartments = () => {
    //Lire tous les departements

    const getAllDepartments = async () => {
        try {
            const result = await http.get('/departments')
            return result.data.data
        } catch (err) {
            console.log("erreur de lecture des departements", err)
        }
    }

    const deleteDepartment = async (id) => {
        try {
            const result = await http.delete(`/departments/${id}`)
            return result.data.data
        } catch (err) {
            console.log("erreur de suppression du departement", err)
        }
    }

    const getDepartmentById = async (id) => {
        try {
            const result = await http.get(`/departments/${id}`)
            return result.data.data
        } catch (error) {
            console.log("Probleme de lecture", error)
        }
    }

    const addDepartment = async (data) => {
        try {
            const result = await http.post("/departments", data)
            return result.data
        } catch (error) {
            console.log("Probleme de sauvegarde", error)
        }
    }

    const updateDepartment = async (id, data) => {
        try {
            const result = await http.put(`/departments/${id}`, data)
            return result.data

        } catch (error) {
            console.log("Probleme de mise a jour", error)
        }
    }
    return {
        getAllDepartments,
        deleteDepartment,
        getDepartmentById,
        addDepartment,
        updateDepartment
    }
}

export default useDepartments