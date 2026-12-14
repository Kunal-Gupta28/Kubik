import React, { useContext, useEffect, useState } from 'react'
import {CaptainDataContext} from '../context/CaptainContext'
import { useNavigate } from 'react-router-dom'
import axios from 'axios'
import Loader from '../components/common/Loader'
import { apiUrl, ROLE_KEY } from "../lib/api";

const CaptainProtectWrapper = ({
    children
}) => {

    const navigate = useNavigate()
    const { setCaptain } = useContext(CaptainDataContext)
    const [ isLoading, setIsLoading ] = useState(true)




    useEffect(() => {
        axios.get(apiUrl("/captains/profile")).then(response => {
            if (response.status === 200) {
                localStorage.setItem(ROLE_KEY, 'captain')
                setCaptain(response.data)
                setIsLoading(false)
            }
        })
            .catch(err => {
                console.log(err)
                localStorage.removeItem(ROLE_KEY)
                navigate('/captains/login', { replace: true })
            })
    }, [])

    

    if (isLoading) {
        return (
            <div><Loader/></div>
        )
    }



    return (
        <>
            {children}
        </>
    )
}

export default CaptainProtectWrapper