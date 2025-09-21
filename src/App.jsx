import '@fontsource/inter'
import { useColorScheme } from '@mui/joy'
import { CssVarsProvider } from '@mui/joy/styles'
import Sheet from '@mui/joy/Sheet'
import theme from './theme'
import NavBar from './navbar'
import SideBar from './sidebar'
import { ThemeLogic } from './home'
import { useState, useEffect } from "react"
import { Routes, Route } from "react-router-dom"
import { routes } from './routes'

export default function App() {
	const [copyStatus, setCopyStatus] = useState("Copy Link")
	const { mode, setMode } = useColorScheme()
	const [mounted, setMounted] = useState(false)
	useEffect(() => {
		setMounted(true)
	})
	if (!mounted) {
		return null
	}
	return (
		<CssVarsProvider theme={theme}>
			<Sheet
				sx={{
					margin: 0,
					minHeight: "100vh",
					overflow: "scroll"
				}}
			>
				<Routes>
					<Route path='/' element={<ThemeLogic mode={mode}/>} />
					<Route path='/home' element={<ThemeLogic mode={mode}/>} />
				</Routes>
				<NavBar
					copyStatus={copyStatus}
					setCopyStatus={setCopyStatus}
					mode={mode}
					setMode={setMode}
					mounted={mounted}
					setMounted={setMounted}
				/>
				<SideBar
					copyStatus={copyStatus}
					setCopyStatus={setCopyStatus}
					mode={mode}
					setMode={setMode}
					mounted={mounted}
					setMounted={setMounted}
				/>
				<Routes>
					{routes}
				</Routes>
			</Sheet>
		</CssVarsProvider>
	)
}