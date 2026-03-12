import axios from 'axios'
import React, { useEffect, useState } from 'react'
import { Link, useLocation, useNavigate, useParams } from 'react-router-dom'
import { toast } from 'react-toastify'

const UpdateNote = () => {
    const {noteId}=useParams()
    

    const id=JSON.parse(localStorage.getItem("jwt_token")).split(".")[2]

    const navigate=useNavigate()
    const[formdata,setFormData]=useState({
        title:"",
        description:"",
        tags:""
    })
    const{title,description,tags}=formdata

    //fetch note data
    const fdata=async()=>{
        const {data}=await axios.get(`http://localhost:3000/notes/${noteId}`)
        setFormData(data)
    }
    useEffect(()=>{
        fdata()
    },[])

    const handleInput=(e)=>{
        const {name,value}=e.target

        setFormData({...formdata,[name]:value})
    }

    const handleFrom=async(e)=>{
        e.preventDefault()

        try{
            if(!title || !description || !tags){
                toast.error("All field are required",{position:"top-center"})
                return
            }
            const {data}= await axios.put(`http://localhost:3000/notes/${noteId}`,formdata)
            
            toast.success("Note Updated Successfully",{position:"bottom-right"})
            setFormData({
                title:"",
                description:"",
                tags:""
             })
            navigate(`/dashboard/allnotes/${id}`)

        }catch(error){
            console.log(error)
        }
    }


  return (
    <div className="max-w-md mx-auto mt-10 p-6 bg-white shadow-lg rounded-xl">
      <h2 className="text-2xl font-semibold mb-4 text-gray-800">Update Note</h2>
      
      <form className="space-y-4" onSubmit={handleFrom}>
        {/* Note Title */}
        <div>
          <label className="block text-gray-700 mb-1" htmlFor="title">
            Title
          </label>
          <input
            type="text"
            id="title" name= 'title' onChange={handleInput} value={formdata.title}
            placeholder="Enter note title" 
            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-400"
          />
        </div>

        {/* Note Description */}
        <div>
          <label className="block text-gray-700 mb-1" htmlFor="description">
            Description
          </label>
          <textarea
            id="description" name='description' onChange={handleInput} value={formdata.description}
            placeholder="Enter note description"
            rows="4"
            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-400 resize-none"
          ></textarea>
        </div>

        {/* Tags */}
        <div>
          <label className="block text-gray-700 mb-1" htmlFor="tags">
            Tags
          </label>
          <input
            type="text"
            id="tags" name='tags' onChange={handleInput} value={formdata.tags}
            placeholder="Enter tags separated by commas"
            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-400"
          />
        </div>

        {/* Buttons */}
        <div className="flex justify-end space-x-3">
          <button
            type="button"
            className="px-4 py-2 rounded-lg bg-gray-200 hover:bg-gray-300 text-gray-700"
          >
           <Link to={`/dashboard/allnotes/${id}`}>Cancel</Link>
          </button>
          <button
            type="submit"
            className="px-4 py-2 rounded-lg bg-blue-500 hover:bg-blue-600 text-white font-semibold"
          >
            Update
          </button>
        </div>
      </form>
    </div>
  )
}

export default UpdateNote