import {useState, useEffect, useRef} from "react";

export function useScroll(){

    const [scrollY, setScrollY] = useState();

    const ref = useRef();

    const onScroll = ()=> setScrollY(window.scrollY)

    useEffect(
        ()=>{
           window.addEventListener('scroll' , onScroll);
        },[]
    )

    return [ref, scrollY];

}