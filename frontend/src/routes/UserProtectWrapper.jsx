import React, { useContext, useEffect, useState } from 'react'
import { UserDataContext } from '../context/UserContext'
import { useLocation, useNavigate } from 'react-router-dom'
import axios from 'axios'
import Loader from '../components/common/Loader'
import { apiUrl, ROLE_KEY } from "../lib/api";

const UserProtectWrapper = ({
    children
}) => {
    const navigate = useNavigate()
    const location = useLocation()
    const { user, setUser } = useContext(UserDataContext)
    const [ isLoading, setIsLoading ] = useState(true)

    useEffect(() => {
        axios.get(apiUrl("/users/profile")).then(response => {
            if (response.status === 200) {
                localStorage.setItem(ROLE_KEY, 'user')
                setUser(response.data)
                setIsLoading(false)
            }
        })
            .catch(err => {
                localStorage.removeItem(ROLE_KEY)
                navigate('/users/login', { state: location.state, replace: true })
            })
    }, [])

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