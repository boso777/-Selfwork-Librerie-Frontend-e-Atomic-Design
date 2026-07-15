import { Link } from "react-router";
import { useContext , useState } from "react";
import { UserContext } from "./context/UserContext";

export default function Navbar(){

    const [posts,setPosts] = useState();
    const { data } = useContext(UserContext);


    // data ? setPosts(<li><Link to="/posts">Posts</Link></li>) : setPosts('');
    

    return (<>
    
    <ul>
        <li><Link to="/">Home</Link></li>
        <li><Link to="/login">Login</Link></li>
        {data.name && data.mail && (
                <li><Link to="/posts">Posts</Link></li>
            )}
        <li><Link to="/register">Register</Link></li>
    </ul>
    
    </>)
}