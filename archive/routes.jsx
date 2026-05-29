import { Route } from "react-router-dom"
import Home from './home'
import Gallery from './gallery'
import { Showcase } from "./gallery"
import About from './about'
import Contact from './contact'
import NotFound from "./notFound"
import Image from "./image"
import GalleryPage from "./galleryPage"

export const routes = [
	<Route path='/' element={<Home />} />,
	<Route path='/home' element={<Home />} />,

	<Route path='/gallery' element={<Gallery />}>
		<Route index element={<Showcase />}/>
		<Route path="street" element={<GalleryPage page={"street"}/>} />
		<Route path="cars" element={<GalleryPage page={"cars"}/>} />
		<Route path="architecture" element={<GalleryPage page={"architecture"}/>} />
		<Route path="portraits" element={<GalleryPage page={"portraits"}/>} />
		<Route path="fencing" element={<GalleryPage page={"fencing"}/>} />
	</Route>,

	<Route path='/about' element={<About />} />,
	<Route path='/contact' element={<Contact />} />,
	<Route path="/picture/*" element={<Image />} />,
	
	<Route path="*" element={<NotFound />} />
]