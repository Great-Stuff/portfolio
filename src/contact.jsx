import '@fontsource/inter'
import {
	Typography
} from '@mui/joy'
import { CssVarsProvider } from '@mui/joy/styles'
import Sheet from '@mui/joy/Sheet'
import theme from './theme'

function Header() {
	return (
		<Typography level='h1' sx={{
			padding: 10,
			[theme.breakpoints.down(720)]: {
				padding: 4
			}
		}}>
			Contact
		</Typography>
	)
}

export default function Contact() {
	return (
		<>
			<Header />
		</>
	)
}