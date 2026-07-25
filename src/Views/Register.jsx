import { useContext, useState , useEffect } from "react";
import { UserContext } from "../context/UserContext";


export default function Register(){

    const [info1, setInfo1] = useState('');
    const [info2, setInfo2] = useState('');

    const { data, registerName, registerMail } = useContext(UserContext);

    const handleSubmit = (e) => {
    e.preventDefault(); 

    registerName(info1); 
    registerMail(info2); 

    

    };


    return(<>
    <form onSubmit={handleSubmit} className="mt-6">
        <div className="flex flex-col justify-center align-middle gap-6">        
        <div className="flex justify-evenly align-middle">
                <label htmlFor="">Full Name </label>
                <input type="text" onChange={(e) => setInfo1(e.target.value)}  className="border-3 rounded-md border-blue-900"/>
            </div>
            <div className="flex justify-evenly align-middle ">
                <label htmlFor="">Email Address </label>
                <input type="text" onChange={(e) => setInfo2(e.target.value)} className="border-3 rounded-md border-blue-900"/>
            </div>
            <div className="flex align-middle justify-center">
                <button className="py-2 px-6 bg-blue-300 rounded-2xl hover:bg-amber-400 hover:cursor-pointer"type="submit">Register</button>
            </div>
        </div>
    </form>
    </>)
}