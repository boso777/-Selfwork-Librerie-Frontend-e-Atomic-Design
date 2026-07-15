import Navbar from "../Navbar";
import { useContext } from "react";
import { UserContext } from "../context/UserContext";

export default function Homepage(){

    const {data} = useContext(UserContext);

    return(<>

    {data.name ? (<h1>Welcome on this site {data.name}!</h1>) : <h1>Welcome on this site guest!</h1>}
   
    
    </>)
}