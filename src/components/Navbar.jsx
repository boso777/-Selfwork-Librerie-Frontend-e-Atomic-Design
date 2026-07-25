import { Link } from "react-router";
import { useContext , useState } from "react";
import { UserContext } from "../context/UserContext";
import { useScroll } from "../hooks/useScroll";

export default function Navbar(){

    const [posts,setPosts] = useState();
    const { data } = useContext(UserContext);
    const [scrolled, scrollY] = useScroll();

    // data ? setPosts(<li><Link to="/posts">Posts</Link></li>) : setPosts('');
    

    return (<>
    
    <ul ref={scrolled} className="flex justify-evenly align-middle py-6 bg-blue-600 text-cyan-100">
        <li className="bg-blue-900 py-2 px-9 rounded-xl
        "><Link to="/">Home</Link></li>
        <li className="bg-blue-900 py-2 px-9 rounded-xl
        "><Link to="/login">Login</Link></li>
        {data.name && data.mail && (
                <li className="bg-blue-900 py-2 px-9 rounded-xl
        "><Link to="/posts">Posts</Link></li>
            )}
        <li className="bg-blue-900 py-2 px-9 rounded-xl
        "className="bg-blue-900 py-2 px-9 rounded-xl
        "><Link to="/register">Register</Link></li>
    </ul>
    
    </>)
}