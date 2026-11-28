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

    return {
        getAllDepartments,
        deleteDepartment,
        getDepartmentById
    }
}

export default useDepartments