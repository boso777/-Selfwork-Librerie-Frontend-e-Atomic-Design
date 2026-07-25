import { Link } from "react-router"

export default function Card({title , body , id}){
    
    return(<>
    
    <div className="card bg-base-100 w-96 shadow-sm">
    <figure>
        <img
        src="https://img.daisyui.com/images/stock/photo-1606107557195-0e29a4b5b4aa.webp"
        alt="Shoes" />
    </figure>
    <div className="card-body">
        <h2 className="card-title">{title}</h2>
        <p>{body}</p>
        <div className="card-actions justify-end">
        <Link className="btn btn-primary" to={`/posts/details/${id}`}>Dettagli</Link>
        </div>
    </div>
    </div>
    
    </>)}