import Navbar from "../Navbar"
import { Outlet } from "react-router"

export default function Layout() {
    return (
        <>
            <Navbar></Navbar>
            <main className="p-15">
                <Outlet />
            </main>
        </>
    )
}
