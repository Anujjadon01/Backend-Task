import { useEffect } from "react";
import { useState } from "react";
import { useNavigate } from "react-router-dom";

function Register() {
    const [data,setData]=useState({username:"",email:"",password:""})
    const [role,setRole]=useState("buyer")


    const navigate=useNavigate()
    
    const HandleChange=(e)=>{
        const{name,value}=e.target
        setData((pre)=>({
            ...pre,
            [name]:value
        }))
    }

    const HandleSubmit=async(e)=>{
        e.preventDefault()
        const newData={...data,role}
        try {
            let res=await fetch("http://localhost:3000/register",{
                method:"POST",
                headers:{
                    "Content-Type":"application/json"
                },body:JSON.stringify(newData)
            })
            if (res.ok) {
                navigate("/login")
            }
            let data=await res.json()
         
            console.log("dataaa",data);
        } catch (error) {
            console.log(error);
        }
    }

    return(
        <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-indigo-500 via-purple-500 to-pink-500">
            <div className="w-full max-w-md p-8 space-y-8 bg-white/90 backdrop-blur-lg shadow-2xl rounded-2xl transform transition-all duration-300 hover:scale-105">
                <div className="text-center">
                    <h2 className="text-3xl font-extrabold text-gray-900 tracking-tight">Create Account</h2>
                    <p className="mt-2 text-sm text-gray-600">Sign up to get started</p>
                </div>
                <form onSubmit={HandleSubmit} className="space-y-6">
                    <div>
                        <label htmlFor="username" className="block text-sm font-medium text-gray-700">Username</label>
                        <input 
                            type="text" 
                            name="username" 
                            value={data.username} 
                            onChange={HandleChange} 
                            className="mt-1 w-full px-4 py-3 border border-gray-200 rounded-lg shadow-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition duration-200 bg-gray-50 placeholder-gray-400"
                            placeholder="Enter your username"
                            required
                        />
                    </div>
                    <div>
                        <label htmlFor="email" className="block text-sm font-medium text-gray-700">Email Address</label>
                        <input 
                            type="email" 
                            name="email" 
                            value={data.email} 
                            onChange={HandleChange} 
                            className="mt-1 w-full px-4 py-3 border border-gray-200 rounded-lg shadow-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition duration-200 bg-gray-50 placeholder-gray-400"
                            placeholder="you@example.com"
                            required
                        />
                    </div>
                    <div>
                        <label htmlFor="role" className="block text-sm font-medium text-gray-700">Role</label>
                        <select 
                            value={role} 
                            onChange={(e)=> setRole(e.target.value)}
                            className="mt-1 w-full px-4 py-3 border border-gray-200 rounded-lg shadow-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition duration-200 bg-gray-50"
                        >
                            <option value="buyer">Buyer</option>
                            <option value="seller">Seller</option>
                            <option value="admin">Admin</option>
                        </select>
                    </div>
                    <div>
                        <label htmlFor="password" className="block text-sm font-medium text-gray-700">Password</label>
                        <input 
                            type="password" 
                            name="password" 
                            value={data.password} 
                            onChange={HandleChange} 
                            className="mt-1 w-full px-4 py-3 border border-gray-200 rounded-lg shadow-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition duration-200 bg-gray-50 placeholder-gray-400"
                            placeholder="••••••••"
                            required
                        />
                    </div>
                    <button 
                        type="submit" 
                        className="w-full py-3 px-4 bg-gradient-to-r from-indigo-600 to-purple-600 text-white font-semibold rounded-lg shadow-md hover:from-indigo-700 hover:to-purple-700 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:ring-offset-2 transition duration-300 transform hover:scale-105"
                    >
                        Sign Up
                    </button>
                </form>
                <p className="text-center text-sm text-gray-500">
                    Already have an account? <a href="/login" className="text-indigo-600 hover:text-indigo-800 font-medium">Sign in</a>
                </p>
            </div>
        </div>
    )
}

export default Register