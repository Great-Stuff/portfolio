import { Link, Drawer, Box, Button, Sheet } from "@mui/joy"
import NavButtons from "./navbuttons"
import { Link as DomLink } from 'react-router-dom'
import Divider from '@mui/joy/Divider';
import theme from "./theme";
import { useState } from "react";
import MenuIcon from '@mui/icons-material/Menu';

export default function SideBar({ copyStatus, setCopyStatus, mode, setMode, mounted, setMounted }) {
	const [open, setOpen] = useState(false)

	const toggleDrawer = (isOpen) => (event) => {
		if (event.type === 'keydown' && (event.key === 'Tab' || event.key === 'Shift')) return
		setOpen(isOpen)
	}

	return (
		<>
			<Sheet sx={{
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
				[theme.breakpoints.up(720)]: {
					display: "none"
				}
			}}>
				<Button onClick={toggleDrawer(true)} color="neutral" variant="outlined" sx={{
					display: "none",
					padding: 1,
					[theme.breakpoints.down(720)]: {
						display: "flex"
					}
				}}>
					<MenuIcon sx={{ fontSize: "24pt" }} />
				</Button>
			</Sheet>
			<Drawer open={open} onClose={toggleDrawer(false)}
				sx={{
					padding: 2,
					px: 5,
					display: "none",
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
							textDecorationColor: "neutral.outlinedColor",
						}
					},
					[theme.breakpoints.down(720)]: {
						display: "flex"
					}
				}}
			>
				<Box sx={{
					padding: 2,
					"& *": {
						margin: "5px"
					}
				}}>
					<Link
						component={DomLink}
						to="/home"
						textColor='neutral.outlinedColor'
						width={"100%"}
						height={"50px"}
						fontWeight={"bold"}
						onClick={toggleDrawer(false)}
					>
						Home
					</Link>
					<Divider orientation="horizontal" />
					<Link
						component={DomLink}
						to="/gallery"
						textColor='neutral.outlinedColor'
						width={"100%"}
						height={"50px"}
						onClick={toggleDrawer(false)}
					>
						Gallery
					</Link>
					<Divider
						orientation="horizontal" />
					<Link component={DomLink}
						to="/about"
						textColor='neutral.outlinedColor'
						width={"100%"}
						height={"50px"}
						onClick={toggleDrawer(false)}
					>
						About
					</Link>
					<Divider orientation="horizontal" />
					<Link
						component={DomLink}
						to="/contact"
						textColor='neutral.outlinedColor'
						width={"100%"}
						height={"50px"} 
						onClick={toggleDrawer(false)}
					>
						Contact
					</Link>
				</Box>

				<Box sx={{
					width: "100%",
					display: "flex",
					justifyContent: "center",
					position: "absolute",
					bottom: "20px"
				}}>
					<Box sx={{

					}}>
						<NavButtons
							copyStatus={copyStatus}
							setCopyStatus={setCopyStatus}
							mode={mode}
							setMode={setMode}
							mounted={mounted}
							setMounted={setMounted}
						/>
					</Box>
				</Box>
			</Drawer>
		</>
	)
}