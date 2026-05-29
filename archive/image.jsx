import '@fontsource/inter'
import {
	Box
} from '@mui/joy'
import theme from './theme'

export default function Image() {
	return (
		<>
			<Box sx={{
				height: `calc(100vh - ${theme.spacing(10)} - 32px - 36px)`,
				padding: theme.spacing(5),
				justifyContent: "center",
				alignItems: "center",
				display: "flex",
			}}>
				<Box sx={{
					height: "40vw",
					[theme.breakpoints.down(1100)]: {
						height: "50vw"
					},
					[theme.breakpoints.down(800)]: {
						height: "60vw"
					},
				}}>
					<img
						src={`${window.location.origin}/src/assets/images/${localStorage.getItem("folder")}/${localStorage.getItem("src")}`}
						style={{
							height: "100%"
						}}
					/>
				</Box>
			</Box>
		</>
	)
}