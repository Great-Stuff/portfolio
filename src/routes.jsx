import { Route } from "react-router-dom"
import Home from './home'
import Gallery from './gallery'
import About from './about'
import Contact from './contact'
import NotFound from "./notFound"
import Image from "./image"

function imageUpdater(){
	let src = localStorage.getItem("src")
	return src
}

export const routes = [
	<>
		<Route path='/' element={<Home />} />,
		<Route path='/home' element={<Home />} />,
		<Route path='/gallery' element={<Gallery />} />,
		<Route path='/about' element={<About />} />,
		<Route path='/contact' element={<Contact />} />,
		<Route path="/picture">
			<Route path="*" element={<Image />} />
		</Route>

		<Route path="*" element={<NotFound />} />
	</>
]