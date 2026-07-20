import React, { useEffect, useState } from 'react'
import { deleteEmployeeData, listEmployees } from '../services/EmployeeService'
import { useNavigate, useParams } from 'react-router-dom'

const ListEmployeeComponent = () => {

    const [employees, setEmployees] = useState([]);

    const navigator = useNavigate()

    

    useEffect(() => {
        getAllEmployee();
    }, [])

    function getAllEmployee(){
        listEmployees().then((response) => {
            setEmployees(response.data);
        }).catch((error) => {
            console.error(error);
        })
        console.log(import.meta.env.VITE_API_URL)
    }

    function addNewEmployee() {
        navigator("/add-employees")
    }

    function updateEmployee(id){
        navigator(`/update-employees/${id}`)
    }

    function deleteEmployee(id){
        deleteEmployeeData(id).then((response)=>{
            getAllEmployee();
            console.log(response.data)
        }).catch(error => {
            console.error(error);
            navigator('/employees')
        })
    }
 

    

    return <>
        <h2 className='text-center'>List of Employee</h2>
        <button type='button' className='btn btn-primary' onClick={addNewEmployee}>Add Employee</button>
        <table className='table table-striped table-bodered table-hover border-primary'>
            <thead>
                <tr>
                    <th>Employee Id</th>
                    <th>Employee firstName</th>
                    <th>Employee lastName</th>
                    <th>Employee email</th>
                    <th>Update</th>
                    <th>Delete</th>
                </tr>
            </thead>
            <tbody>
                {
                    employees.map(employee =>
                        <tr key={employee.id}>
                            <td>{employee.id}</td>
                            <td>{employee.firstName}</td>
                            <td>{employee.lastName}</td>
                            <td>{employee.email}</td>
                            <td>
                                <button className='btn btn-info' onClick={()=> updateEmployee(employee.id) }>Update</button>
                            </td>
                            <td>
                                <button className='btn btn-danger' onClick={()=> deleteEmployee(employee.id) }>Delete</button>
                            </td>
                        </tr>
                    )
                }
            </tbody>
        </table>
    </>
}

export default ListEmployeeComponent