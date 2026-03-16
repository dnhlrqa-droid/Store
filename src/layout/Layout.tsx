import { Outlet } from "react-router-dom";
import Header from "../header/Header";
import FootrePage from "../footer/Footer";








export default function Layout() {
    return (
        <>
          <Header />
          <Outlet />
          <FootrePage />
        </>
    )
}