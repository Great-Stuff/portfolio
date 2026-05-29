import '@fontsource/inter'
import {
	Typography,
	Box,
} from '@mui/joy'

function BackgroundImageDark() {
	return (
		<div
			style={{
				width: "100vw",
				height: "100vh",
				position: "absolute",
				backgroundSize: "cover",
				backgroundImage: "url('src/assets/background-dark.jpeg')",
				backgroundPosition: "50% 70%",
			}}>
		</div>
	)
}

function BackgroundImageLight() {
	return (
		<div
			style={{
				width: "100vw",
				height: "100vh",
				position: "absolute",
				backgroundSize: "cover",
				backgroundImage: "url('src/assets/background-light.jpeg')",
				backgroundPosition: "50% 60%",
				filter: "contrast(50%)"
			}}>
		</div>
	)
}

export function ThemeLogic({ mode }) {
	let content
	mode == "dark" ? content = <BackgroundImageDark /> : content = <BackgroundImageLight />
	return (
		content
	)
}

function Heading() {
	return (
		<Typography
			textColor='text.primary'
			level='h1'
			component={"h1"}
			fontSize={"7vw"}
			fontWeight={"Black"}
			sx={{
				padding: 4,
				filter: "drop-shadow(10px 10px 30px #ffffff82)",
			}}
		>
			DAVID JASSEN
		</Typography>
	)
}

export default function Home() {
	return (
		<>
			<Box
				sx={{
					height: "calc(100vh - 68px - 3rem)",
					display: "flex",
					alignItems: "center",
					paddingBottom: "3rem"
				}}
			>
				<Heading />
			</Box>
		</>
	)
}