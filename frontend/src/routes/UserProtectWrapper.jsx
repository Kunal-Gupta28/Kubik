import React, { useContext, useEffect, useState } from 'react'
import { UserDataContext } from '../context/UserContext'
import { useNavigate } from 'react-router-dom'
import axios from 'axios'
import Loader from '../components/common/Loader'
import { apiUrl, authHeader } from "../lib/api";

const UserProtectWrapper = ({
    children
}) => {
    const token = localStorage.getItem('token')
    const navigate = useNavigate()
    const { user, setUser } = useContext(UserDataContext)
    const [ isLoading, setIsLoading ] = useState(true)

    useEffect(() => {
        if (!token) {
            navigate('/login')
        }

        axios.get(apiUrl("/users/profile"), {
            headers: authHeader(token)
        }).then(response => {
            if (response.status === 200) {
                setUser(response.data)
                setIsLoading(false)
            }
        })
            .catch(err => {
                localStorage.removeItem('token')
                navigate('/users/login')
            })
    }, [ token ])

    if (isLoading) {
        return (
            <div className='h-[100dvh] w-full flex justify-center items-center'><Loader/></div>
        )
    }

    return (
        <>
            {children}
        </>
    )
}

export default UserProtectWrapper;