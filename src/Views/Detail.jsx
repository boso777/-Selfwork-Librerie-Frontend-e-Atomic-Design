import { useLoaderData } from "react-router";


export default function Detail(){

    const post = useLoaderData();

    return(<>
        <div className="flex align-middle justify-center flex-col p-6 m-6">
            <h1 className="font-bold text-3xl">{post.title}</h1>
            <p className="mt-6">{post.body}</p>
        </div>
    </>)
}