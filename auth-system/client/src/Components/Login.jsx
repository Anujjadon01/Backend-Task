import { useState } from "react"
import { useNavigate } from "react-router-dom"

function Login() {
const[data,setData]=useState({email:"",password:""})    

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
    try {
        let res=await fetch("http://localhost:3000/login",{
            method:"POST",
            headers:{
                "Content-Type":"application/json"
            },
            body:JSON.stringify(data)
        })
        if (res.ok) {
            navigate("/dashboard")
        }
    } catch (error) {
        console.log(error);
    }
}

return(
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-indigo-500 via-purple-500 to-pink-500">
        <div className="w-full max-w-md p-8 space-y-8 bg-white/90 backdrop-blur-lg shadow-2xl rounded-2xl transform transition-all duration-300 hover:scale-105">
            <div className="text-center">
                <h2 className="text-3xl font-extrabold text-gray-900 tracking-tight">Welcome Back</h2>
                <p className="mt-2 text-sm text-gray-600">Sign in to your account</p>
            </div>
            <form onSubmit={HandleSubmit} className="space-y-6">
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
                    Sign In
                </button>
            </form>
            <p className="text-center text-sm text-gray-500">
                Don't have an account? <a href="/register" className="text-indigo-600 hover:text-indigo-800 font-medium">Sign up</a>
            </p>
        </div>
    </div>
)
}

export default Login