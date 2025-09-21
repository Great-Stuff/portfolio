import { Sheet, Link } from "@mui/joy"
import NavButtons from "./navbuttons"
import { Link as DomLink } from 'react-router-dom'
import Divider from '@mui/joy/Divider';
import theme from "./theme";

export default function NavBar({copyStatus, setCopyStatus, mode, setMode, mounted, setMounted}) {
	return (
		<Sheet
			sx={{
				padding: 2,
				px: 5,
				display: "flex",
				flexDirection: "row",
				gap: 5,
				bgcolor: "background.level1",
				outline: "solid 1px",
				outlineColor: "neutral.outlinedBorder",
				outlineOffset: "-1px",
				position: "relative",
				"& *": {
					"&:hover": {
						textDecoration: "underline",
						textDecorationColor: "neutral.outlinedColor"
					}
				},
				[theme.breakpoints.down(720)]: {
					display: "none"
				}
			}}
		>
			<Link component={DomLink} to="/home" textColor='neutral.outlinedColor' fontWeight={"bold"}>Home</Link>
			<Divider orientation="vertical"/>
			<Link component={DomLink} to="/gallery" textColor='neutral.outlinedColor'>Gallery</Link>
			<Divider orientation="vertical"/>
			<Link component={DomLink} to="/about" textColor='neutral.outlinedColor'>About</Link>
			<Divider orientation="vertical"/>
			<Link component={DomLink} to="/contact" textColor='neutral.outlinedColor'>Contact</Link>

			<NavButtons
				copyStatus={copyStatus}
				setCopyStatus={setCopyStatus}
				mode={mode}
				setMode={setMode}
				mounted={mounted}
				setMounted={setMounted}
			/>
		</ Sheet>
	)
}