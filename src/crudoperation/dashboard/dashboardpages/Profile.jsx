import axios from "axios";
import { useContext, useEffect, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";


const Profile = () => {
  const {userId}=useParams()
  const[user,setUser]=useState('')

  const navigate=useNavigate()

  const fdata=async(params)=>{
       const {data}=await axios.get(`http://localhost:3000/users/${userId}`)
       setUser(data)
  }
  useEffect(()=>{
    fdata()
  },[])


  const deleteUser=async ()=>{
     const {data}=await axios.delete(`http://localhost:3000/users/${userId}`)
     navigate("/")
     localStorage.removeItem("jwt_token")
  }

 
  return (
  <div className="flex justify-center items-center h-full bg-emerald-100">

  <div className="w-[400px] p-8 rounded-2xl shadow-xl   bg-gradient-to-r from-purple-300 to-indigo-600 text-center hover:shadow-2xl transition duration-300">

       <div className="flex justify-center">
          <img
            src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTWafYwk4SSAIkJ1qN-SpHHTQ7B8x-m5R7ROQ&s"
            alt="profile"
            className="w-32 h-32 rounded-full border-4 border-cyan-400 shadow-md object-cover"
          />
        </div>

        {/* user details */}
          
           <div className="mt-6 text-center space-y-3">
          <h2 className="text-2xl font-bold text-gray-800">
            {user.username}
          </h2>

          <p className="text-gray-600">
            <span className="font-semibold">Age:</span> {user.age}
          </p>

          <p className="text-gray-600">
            <span className="font-semibold">Email:</span> {user.email}
          </p>
        </div>

        {/* Buttons */}
        <div className="mt-8 flex gap-4">

         <button className="w-full bg-blue-500 hover:bg-blue-600 text-white py-2 rounded-lg font-semibold transition">
           <Link to={`/dashboard/updateprofile/${userId}`}> Update Profile</Link>
         </button>

          <button className="w-full bg-red-500 hover:bg-red-600 text-white py-2 rounded-lg font-semibold transition" onClick={deleteUser}>
           Delete Profile 
          </button>
          </div>
   

  </div>

</div>
  );
};

export default Profile;