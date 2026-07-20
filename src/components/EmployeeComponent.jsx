import React, { useEffect } from 'react'
import { useState } from 'react'
import { createEmployee, getEmployee, updateEmployeeData } from '../services/EmployeeService'
import { useNavigate, useParams } from 'react-router-dom'

const EmployeeComponent = () => {

    const [firstName, setFirstName] = useState("")
    const [lastName, setLastName] = useState("")
    const [email, setEmail] = useState("")

    const [errors, setErrors] = useState({
        firstName: '',
        lastName: '',
        email: ''
    })

    const handleLastName = (e) => setLastName(e.target.value);
    const handleEmail = (e) => setEmail(e.target.value);
    const navigator = useNavigate();
    const { id } = useParams()

    useEffect(() => {
        if (id) {
            getEmployee(id).then((response) => {
                setFirstName(response.data.firstName);
                setLastName(response.data.lastName)
                setEmail(response.data.email);
            }).catch(error => {
                console.error(error);
            });
        }

    }, [id])


    function saveEmployee(e) {
        e.preventDefault();

        if (validateForm()) {
            const employee = { firstName, lastName, email }
            console.log(employee)
            createEmployee(employee).then((response) => {
                console.log(response.data);
                navigator('/employees')
            }).catch(error =>{
                console.error(error);
                
            })
        }
    }

    function validateForm() {
        let valid = true;

        const errorCopy = { ...errors }

        if (firstName.trim()) {
            errorCopy.firstName = ''
        } else {
            errorCopy.firstName = 'First name is required';
            valid = false;
        }

        if (lastName.trim()) {
            errorCopy.lastName = '';
        } else {
            errorCopy.lastName = 'Last name is required';
            valid = false;
        }

        if (email.trim()) {
            errorCopy.email = '';
        } else {
            errorCopy.email = 'email is required';
            valid = false;
        }

        setErrors(errorCopy);
        return valid;
    }

    function pageTitle() {
        if (id) {
            return <h2>Update Employee</h2>
        } else {
            return <h2>Add Employee</h2>
        }
    }

    function updateEmployee(e)
    {
        e.preventDefault();

        if(validateForm()){
            const employee = {firstName, lastName, email}

            updateEmployeeData(employee,id).then((response) => {
                console.log(response.data)
                navigator('/employees')
            }).catch(error =>{
                console.error(error);
                
            })
        }
    }

    return (
        <div className='container'>
            <div className='row'>
                <div className='card col-md-6 offset-md-3 offset-md-3'>
                    {pageTitle()}
                    <div className='cardBody'>
                        <form action="">
                            <div className='form-group mb-2'>
                                <label htmlFor="" className='form-label'>First Name:</label>
                                <input
                                    type="text"
                                    value={firstName}
                                    name='firstName'
                                    placeholder='Enter Employee First Name'
                                    className={`form-control ${errors.firstName ? `is-invalid` : ""}`}
                                    onChange={(e) => setFirstName(e.target.value)} />
                                {errors.firstName && <div className='invalid-feedback'>{errors.firstName}</div>}
                            </div>

                            <div className='form-group mb-2'>
                                <label htmlFor="" className='form-label'>Last Name:</label>
                                <input
                                    type="text"
                                    value={lastName}
                                    name='lastName'
                                    placeholder='Enter Employee Last Name'
                                    className={`form-control ${errors.lastName ? `is-invalid` : ""}`}
                                    onChange={handleLastName} />
                                {errors.lastName && <div className='invalid-feedback'>{errors.lastName}</div>}
                            </div>
                            <div className='form-group mb-2'>
                                <label htmlFor="" className='form-label'>Email:</label>
                                <input
                                    type="email"
                                    value={email}
                                    name='email'
                                    placeholder='Enter Employee Last Name'
                                    className={`form-control ${errors.email ? `is-invalid` : ""}`}
                                    onChange={handleEmail} />
                                {errors.email && <div className='invalid-feedback'>{errors.email}</div>}
                            </div>
                            <button className='btn btn-primary' type='submit' onClick={id ? updateEmployee : saveEmployee}>Submit</button>
                        </form>
                    </div>
                </div>
            </div>
        </div>
    )
}

export default EmployeeComponent