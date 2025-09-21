import '@fontsource/inter'
import {
	Typography,
	Box
} from '@mui/joy'
import theme from './theme'
import { useEffect, useState } from 'react'
import { Link as DomLink } from 'react-router-dom'

function Header() {
	return (
		<Typography level='h1' sx={{
			padding: 10,
			[theme.breakpoints.down(720)]: {
				padding: 4
			}
		}}>
			Gallery
		</Typography>
	)
}

function Showcase() {
	const [images, setImages] = useState([])

	useEffect(() => {
		const directory = "/src/assets/directory.json"
		fetch(directory)
		.then((response) => {
			if (!response.ok){
				console.error(response.status)
			}
			return response.json()
		})
		.then((data) => {
			const imgs = data.images.map(element => element)
			setImages(imgs)
		})
		.catch(err => console.log(err))
	}, [])

	return (
		<>
			<Box sx={{
				display: "grid",
				gridTemplateColumns: "repeat(5, 1fr)",
				mx: theme.spacing(10),
				gap: theme.spacing(2),
				paddingBottom: 10,
				[theme.breakpoints.down(1100)]: {
					gridTemplateColumns: "repeat(4, 1fr)"
				},
				[theme.breakpoints.down(900)]: {
					gridTemplateColumns: "repeat(3, 1fr)"
				},
				[theme.breakpoints.down(720)]: {
					gridTemplateColumns: "repeat(2, 1fr)",
					mx: theme.spacing(4)
				}
			}}>
				{images.map((src, id) => {
					return(
						<Box sx={{
								aspectRatio: "1/1",
								overflow: "hidden"
							}}
							component={DomLink}
							to={`/picture/${src}`}
							onClick={() => {
								localStorage.setItem("src", src)
							}}
						>
							<img src={`src/assets/images/${src}`} key={id} alt="" style={{
								objectFit: "cover",
								objectPosition: "center",
								width: "100%",
								height: "100%"
							}}
							
							/>
						</Box>
					)
				})}
			</Box>
		</>
	)
}

export default function Gallery() {
	return (
		<>
			<Header />
			<Showcase />
		</>
	)
}