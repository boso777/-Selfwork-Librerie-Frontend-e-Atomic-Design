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
    <form onSubmit={handleSubmit}>
        <div>
        <label htmlFor="">Full Name </label>
        <input type="text" onChange={(e) => setInfo1(e.target.value)} />
        </div>
        <div>
        <label htmlFor="">Email Address </label>
        <input type="text" onChange={(e) => setInfo2(e.target.value)} />
        </div>
        <button type="submit">Register</button>
        
    </form>
    </>)
}