import { Routes, Route } from "react-router-dom"
import Home from './home'
import Gallery from './gallery'
import About from './about'
import ContentPage from "./contentPage"
import NotFound from './notFound'

export const routes = (
    <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/home" element={<Home />} />
        <Route path="/page" element={<ContentPage />}>
            <Route path="gallery" element={<Gallery />} />
            <Route path="about" element={<About />} />
            <Route path="*" element={<NotFound />} />
        </Route>
    </Routes>
)