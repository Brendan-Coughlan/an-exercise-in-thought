import { BrowserRouter, Routes, Route } from "react-router-dom";

import BaseLayout from "./layouts/BaseLayout";

import Today from "./pages/Today";
import Prompts from "./pages/Prompts";
import Journal from "./pages/Journal";
import Login from "./pages/Login";
import Register from "./pages/Register";
import About from "./pages/About";
import Privacy from "./pages/Privacy";
import Feedback from "./pages/Feedback";
import NotFound from "./pages/NotFound";

export default function App() {
    return (
        <BrowserRouter>
            <Routes>
                <Route element={<BaseLayout />}>
                    <Route index element={<Today />} />
                    <Route path="prompts" element={<Prompts />} />
                    <Route path="journal" element={<Journal />} />

                    <Route path="login" element={<Login />} />
                    <Route path="register" element={<Register />} />

                    <Route path="about" element={<About />} />
                    <Route path="privacy" element={<Privacy />} />
                    <Route path="feedback" element={<Feedback />} />

                    <Route path="*" element={<NotFound />} />
                </Route>
            </Routes>
        </BrowserRouter>
    );
}