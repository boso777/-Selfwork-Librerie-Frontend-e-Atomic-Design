import { Link } from "react-router";
import { useContext , useState } from "react";
import { UserContext } from "./context/UserContext";
import { useScroll } from "./hooks/useScroll";

export default function Navbar(){

    const [posts,setPosts] = useState();
    const { data } = useContext(UserContext);
    const [scrolled, scrollY] = useScroll();

    // data ? setPosts(<li><Link to="/posts">Posts</Link></li>) : setPosts('');
    

    return (<>
    
    <ul ref={scrolled} className={scrollY > 0 ? 'dark_navbar' : 'light_navbar'}>
        <li><Link to="/">Home</Link></li>
        <li><Link to="/login">Login</Link></li>
        {data.name && data.mail && (
                <li><Link to="/posts">Posts</Link></li>
            )}
        <li><Link to="/register">Register</Link></li>
    </ul>
    
    </>)
}