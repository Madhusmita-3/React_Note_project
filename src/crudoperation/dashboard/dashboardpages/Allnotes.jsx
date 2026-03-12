import axios from 'axios'
import React, { Fragment, useEffect, useState } from 'react'
import { toast } from 'react-toastify'
import Notecard from './Notecard'
import { useParams } from 'react-router-dom'
import { axiosInstance } from '../../../axios/axiosinstance'

const Allnotes = () => {
    const [allnotes,setAllnotes]=useState(null)
    const {userId}=useParams()


    const fetchallnotes=async()=>{
        try{
            const{data}=await axiosInstance.get("/notes")
            const filterData=data.filter((note)=>note.userId===userId)
            setAllnotes(filterData)
        }catch(error){
            toast.error("Something went wrong",{position:"top-center"})
            console.log(error)
        }
    }

    useEffect(()=>{
        fetchallnotes()
    },[])
    console.log(allnotes)


    


  return (
    <div className='w-full h-auto flex flex-wrap'>
        {
            allnotes?.map((note,index)=>{
                return(
                    <Fragment key={index}>
                        <Notecard data={{note,userId,fetchallnotes}}/>

                    </Fragment>
                )
            })
        }

    </div>
  )
}

export default Allnotes