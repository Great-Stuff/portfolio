import '@fontsource/inter'
import {
	Typography,
	Box,
	IconButton
} from '@mui/joy'
import theme from './theme'
import { useEffect, useState } from 'react'
import { Link as DomLink } from 'react-router-dom'
import { Outlet } from 'react-router-dom'

function Header() {

	return (
		<>
			<Typography level='h1' sx={{
				padding: 10,
				[theme.breakpoints.down(720)]: {
					padding: 4
				}
			}}>
				Gallery
			</Typography>
		</>
	)
}

function Cover({src, title, page}){
	return(
		<Box sx={{
				aspectRatio: "1/1",
				overflow: "hidden",
				position: "relative",
				transition: "ease 50ms",
				borderRadius: "3px",
				[":hover"]: {
					scale: "1.05"
				},
			}}
		>
			<Box component={DomLink} to={page} sx={{
				zIndex: "99",
				position: "absolute",
				display: "flex",
				justifyContent: "center",
				alignItems: "center",
				height: "100%",
				width: "100%",
				backgroundColor: "#0000002d",
				textDecoration: "none",
			}}>
				<Typography textColor={"#ffffff"} level='h1' sx={{
					fontSize: "2.5vw",
					[theme.breakpoints.down(1100)]: {
						fontSize: "3vw"
					},
					[theme.breakpoints.down(900)]: {
						fontSize: "3.5vw"
					},
					[theme.breakpoints.down(720)]: {
						fontSize: "7vw"
					},
				}}>
					{title}
				</Typography>
			</Box>
			<img src={src} alt="" style={{
				objectFit: "cover",
				objectPosition: "center",
				width: "100%",
				height: "100%"
			}}/>
		</Box>
	)
}

export function Showcase() {
	return (
		<>
			<Box sx={{
				display: "grid",
				gridTemplateColumns: "repeat(4, 1fr)",
				mx: theme.spacing(10),
				gap: theme.spacing(2),
				paddingBottom: 10,
				[theme.breakpoints.down(1100)]: {
					gridTemplateColumns: "repeat(3, 1fr)"
				},
				[theme.breakpoints.down(900)]: {
					gridTemplateColumns: "repeat(2, 1fr)"
				},
				[theme.breakpoints.down(720)]: {
					gridTemplateColumns: "repeat(1, 1fr)",
					mx: theme.spacing(4)
				}
			}}>
				<Cover src={"src/assets/background-dark.jpeg"} title={"Street"} page={"street"}/>
				<Cover src={"src/assets/blueCamaro-01.jpeg"} title={"Cars"} page={"cars"}/>
				<Cover src={"src/assets/DSC_0041.jpeg"} title={"Architecture"} page={"architecture"}/>
				<Cover src={"src/assets/fencing-cover.jpg"} title={"Fencing"} page={"fencing"}/>
				{/* <Cover src={"src/assets/RuruSideProfile.jpeg"} title={"Portraits"} page={"portraits"}/> */}
			</Box>
		</>
	)
}

export default function Gallery() {
	return (
		<>
			<Header />
			<Outlet />
		</>
	)
}