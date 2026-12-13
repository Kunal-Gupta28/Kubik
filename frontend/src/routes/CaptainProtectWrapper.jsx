import React, { useContext, useEffect, useState } from 'react'
import {CaptainDataContext} from '../context/CaptainContext'
import { useNavigate } from 'react-router-dom'
import axios from 'axios'
import Loader from '../components/common/Loader'
import { apiUrl, authHeader } from "../lib/api";

const CaptainProtectWrapper = ({
    children
}) => {

    const token = localStorage.getItem('token')
    const navigate = useNavigate()
    const { setCaptain } = useContext(CaptainDataContext)
    const [ isLoading, setIsLoading ] = useState(true)




    useEffect(() => {
        if (!token) {
            navigate('/captains/login')
        }

        axios.get(apiUrl("/captains/profile"), {
            headers: authHeader(token)
        }).then(response => {
            if (response.status === 200) {
                setCaptain(response.data)
                setIsLoading(false)
            }
        })
            .catch(err => {
                console.log(err)
                localStorage.removeItem('token')
                navigate('/captains/login')
            })
    }, [ token ])

    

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