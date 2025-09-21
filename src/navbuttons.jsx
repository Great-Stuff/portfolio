import { useState } from "react"
import { useColorScheme, Box, Tooltip, IconButton } from "@mui/joy"
import { useEffect } from "react"
import DarkModeIcon from '@mui/icons-material/DarkMode';
import LightModeIcon from '@mui/icons-material/LightMode';
import InstagramIcon from '@mui/icons-material/Instagram';
import ShareIcon from '@mui/icons-material/Share';

export default function NavButtons({copyStatus, setCopyStatus, mode, setMode, mounted, setMounted}) {
	return (
		<Box sx={{ marginLeft: "auto", display: "flex", gap: 2 }}>
			<Tooltip title="@dj.photography_2272" placement='bottom'>
				<IconButton
					href="https://www.instagram.com/dj.photography_2272/"
					target="_blank"
					textcolor="neutral.plainDisabledColor"
					fontSize={"14px"}
					variant='outlined'
					onClick={() => window.open("https://www.instagram.com/dj.photography_2272/")}
				>
					<InstagramIcon />
				</IconButton>
			</Tooltip>
			
			<Tooltip title={copyStatus}>
				<IconButton
					variant='outlined'
					onClick={() => {
						navigator.clipboard.writeText(`${window.location.origin}/home`)
						setCopyStatus("Copied")
					}}
				>
					<ShareIcon />
				</IconButton>
			</Tooltip>

			<Tooltip title="Theme">
				<IconButton
					variant='outlined'
					onClick={() => {
						mode == "light" ? setMode("dark") : setMode("light")
					}}
				>
					{localStorage.getItem("joy-mode") == "light" ? <LightModeIcon /> : <DarkModeIcon />}
				</IconButton>
			</Tooltip>
		</Box>
	)
}