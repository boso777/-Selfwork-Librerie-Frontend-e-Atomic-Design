import { useLoaderData } from "react-router";
import { Link } from "react-router";
import { useFetch } from "../hooks/useFetch";
import { useState } from "react";
import Card from "./card";
export default function Posts(){

    // const posts = useLoaderData();

    const[url, setUrl] = useState('');

    const posts = useFetch(url, url);

    


    return(<>
    <div className="flex flex-col my-4 justify-center align-middle">
        <div className="flex justify-evenly align-middlegn">
        <button onClick={() => setUrl('https://jsonplaceholder.typicode.com/posts')} className="bg-blue-900 py-2 px-9 rounded-xl text-amber-50
        ">Posts</button>
        <button onClick={() => setUrl('https://jsonplaceholder.typicode.com/users')} className="bg-blue-900 py-2 px-9 rounded-xl  text-amber-50
        ">Users</button>
    </div>
    <div className="flex flex-wrap justify-evenly mt-8">
        {posts && posts.map((post)=>{
            return <div className="">
                <Card title={post.title || post.name} body={post.body || post.email} id={post.id}></Card>
            </div>
        })}
    </div>
    </div>
    </>)


// <h2 key={post.id}>{post.title} || {post.name}: <Link to={`/posts/details/${post.id}`}>Dettagli</Link></h2>


}