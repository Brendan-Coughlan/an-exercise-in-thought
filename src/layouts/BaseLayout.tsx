import { Outlet } from "react-router-dom";

import Header from "../components/Header";
import Footer from "../components/Footer";

import "./BaseLayout.css";

export default function BaseLayout() {
    return (
        <div className="base-layout">
            <Header />

            <main className="base-layout-main">
                <Outlet />
            </main>

            <Footer />
        </div>
    );
}