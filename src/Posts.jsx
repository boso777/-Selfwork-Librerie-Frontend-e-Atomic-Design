import { useLoaderData } from "react-router";
import { Link } from "react-router";
import { useFetch } from "./hooks/useFetch";
import { useState } from "react";

export default function Posts(){

    // const posts = useLoaderData();

    const[url, setUrl] = useState('');

    const posts = useFetch(url, url);


    return(<>
    <div className="custom_container">
        <button onClick={() => setUrl('https://jsonplaceholder.typicode.com/posts')}>Posts</button>
        <button onClick={() => setUrl('https://jsonplaceholder.typicode.com/users')}>Users</button>

        {posts && posts.map((post)=>{
            return <h2 key={post.id}>{post.title} || {post.name}: <Link to={`/posts/details/${post.id}`}>Dettagli</Link></h2>
        })}
    </div>
    </>)
}