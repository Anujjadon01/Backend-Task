import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

function Dashboard() {
const [message,setMessage]=useState("")


let token=localStorage.getItem("token")

    const fetchData=async()=>{
try {
    let res=await fetch("http://localhost:3000/api/dashboard",{
        method:"GET",
        headers:{
            "Authorization":`Bearer ${token}`
        }
    })
    console.log("res",res);
    let data= await res.json()
    console.log("dashboard",data);
    setMessage(data.message)
} catch (error) {
    console.log(error);
}
    }

    useEffect(()=>{
fetchData()
    },[token])

   

    return(
        <div className="min-h-screen bg-gradient-to-br from-indigo-500 via-purple-500 to-pink-500 flex items-center justify-center p-4">
            <div className="w-full max-w-2xl p-8 bg-white/90 backdrop-blur-lg shadow-2xl rounded-2xl transform transition-all duration-300">
                <h1 className="text-3xl font-extrabold text-gray-900 tracking-tight text-center mb-6">Dashboard</h1>
                <div className="text-center">
                    {message ? (
                        <>
                        <p className="text-lg text-gray-700 bg-gray-50 p-6 rounded-lg shadow-sm">{message}</p>

                        </>
                    ) : (
                        <p className="text-lg text-gray-500 italic">Loading dashboard data...</p>
                    )}
                </div>
            </div>
        </div>
    )
}

export default Dashboard;