import axios from 'axios'
import React, { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { toast } from 'react-toastify'

const Notecard = ({data:{note,userId,fetchallnotes}}) => {

  
    
    console.log(note)

    

  
  const deleteNote = async (params) => {
        try{
            const {data}   = await axios.delete(`http://localhost:3000/notes/${note.id}`)
            toast.success("Notes Deleted successfully",{position:"top-right"})
           console.log('delete')
           fetchallnotes()
        }catch(error){
            console.log(error)
            toast.error("something went to wrong",{position:"top-center"})
        }

         
     
       
     }


  return (
    <div className="max-w-sm mx-auto mt-6 bg-white shadow-md rounded-xl overflow-hidden border border-gray-200">
      <div className="p-4">
        {/* Note Title */}
        <h3 className="text-xl font-semibold text-gray-800 mb-2">
         {
             note.title
         }
        </h3>       

        {/* Note Description */}
        <p className="text-gray-600 mb-3">
         {
            note.description
         }
        </p>

        {/* Tags */}
        <div className="flex flex-wrap gap-2 mb-4">
          <span className="bg-blue-100 text-blue-700 text-xs font-medium px-2 py-1 rounded-full">
           {
            note.tags
           }
          </span>
          <span className="bg-green-100 text-green-700 text-xs font-medium px-2 py-1 rounded-full">
            {
            note.tags
           }
          </span>
          <span className="bg-purple-100 text-purple-700 text-xs font-medium px-2 py-1 rounded-full">
           {
            note.tags
           }
          </span>
        </div>

        {/* Buttons */}
        <div className="flex justify-end gap-2">
          <button className="px-3 py-1 bg-yellow-500 hover:bg-yellow-600 text-white rounded-lg text-sm font-medium">
            <Link to={`/dashboard/updatenotes/${note.id}`} state={{userId:userId}}>Update</Link>
          </button>
          <button  onClick={deleteNote}  className="px-3 py-1 bg-red-500 hover:bg-red-600 text-white rounded-lg text-sm font-medium" >
            Delete
          </button>
        </div>
      </div>
      </div>
    
  )
}

export default Notecard