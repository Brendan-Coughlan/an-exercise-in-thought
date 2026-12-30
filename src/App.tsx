import { BrowserRouter, Routes, Route } from "react-router-dom";

import BaseLayout from "./layouts/BaseLayout";

export default function App() {
    return (
        <BrowserRouter>
            <Routes>
                <Route index element={<BaseLayout />} />
            </Routes>
        </BrowserRouter>
    );
}