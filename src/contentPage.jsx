import '@fontsource/inter'
import { Sheet, Box, Typography, Link } from '@mui/joy'
import { Link as DomLink, useLocation, useSearchParams, Outlet } from 'react-router-dom'

function SideBar() {
    const location = useLocation()
    const [searchParams] = useSearchParams()
    const currentCategory = searchParams.get('category')

    const isHome = location.pathname === '/home' || location.pathname === '/'
    const isGallery = location.pathname === '/page/gallery'
    const isAbout = location.pathname === '/page/about'

    const getLinkStyle = (isActive) => ({
        fontSize: "14pt",
        fontWeight: isActive ? "600" : "400",
        color: isActive ? "#111111" : "#777777",
        textDecoration: "none",
        fontFamily: "Inter, sans-serif",
        transition: "color 0.2s ease, padding-left 0.2s ease",
        "&:hover": {
            color: "#111111",
            background: "transparent",
            paddingLeft: "4px"
        }
    })

    const getSubLinkStyle = (categoryName) => {
        const isActive = isGallery && currentCategory?.toLowerCase() === categoryName.toLowerCase()
        return {
            fontSize: "12pt",
            fontWeight: isActive ? "600" : "400",
            color: isActive ? "#111111" : "#999999",
            textDecoration: "none",
            fontFamily: "Inter, sans-serif",
            paddingLeft: "1.5rem",
            position: "relative",
            transition: "color 0.2s ease, padding-left 0.2s ease",
            "&:hover": {
                color: "#111111",
                background: "transparent",
                paddingLeft: "1.75rem"
            },
            "&::before": isActive ? {
                content: '""',
                position: "absolute",
                left: "0.75rem",
                top: "50%",
                width: "4px",
                height: "4px",
                borderRadius: "50%",
                backgroundColor: "#111111",
                transform: "translateY(-50%)"
            } : {}
        }
    }

    return (
        <Sheet sx={{
            height: "100%",
            width: { xs: "100%", md: "260px" },
            minWidth: { md: "260px" },
            display: "flex",
            flexDirection: "column",
            padding: "3rem 2rem",
            justifyContent: "space-between",
            boxSizing: "border-box",
            background: "#d7d7d7ff",
            borderRight: { xs: "none", md: "1px solid #e8e8e8" },
            borderBottom: { xs: "1px solid #e8e8e8", md: "none" }
        }}
        >
            <Box sx={{ display: "flex", flexDirection: "column", gap: "2.5rem" }}>
                {/* Logo section */}
                <Box sx={{ width: "100%" }} component={DomLink} to="/home">
                    <img
                        width="100%"
                        src="/portfolio/images/DJPhtographyLogoBlack.png"
                        alt="Logo"
                        style={{ filter: "none" }}
                    />
                </Box>

                {/* Navigation links */}
                <Box sx={{ display: "flex", flexDirection: "column", gap: "1.2rem" }}>
                    <Link sx={getLinkStyle(isHome)} component={DomLink} to="/home">
                        Homepage
                    </Link>

                    <Box sx={{ display: "flex", flexDirection: "column", gap: "0.8rem" }}>
                        <Link sx={getLinkStyle(isGallery && !currentCategory)} component={DomLink} to="/page/gallery">
                            Gallery
                        </Link>
                        {/* Sub-categories */}
                        <Link sx={getSubLinkStyle("Street")} component={DomLink} to="/page/gallery?category=Street">
                            Street
                        </Link>
                        <Link sx={getSubLinkStyle("Film")} component={DomLink} to="/page/gallery?category=Film">
                            Film
                        </Link>
                        <Link sx={getSubLinkStyle("Black & White")} component={DomLink} to="/page/gallery?category=Black %26 White">
                            Black & White
                        </Link>
                    </Box>

                    <Link sx={getLinkStyle(isAbout)} component={DomLink} to="/page/about">
                        About
                    </Link>
                </Box>
            </Box>

            {/* Bottom Section */}
            <Box sx={{ display: "flex", flexDirection: "column", gap: "1rem", pt: 3 }}>
                {/* Instagram Handle */}
                <Box
                    component="a"
                    href="https://www.instagram.com/shot.by.david__/"
                    target="_blank"
                    rel="noopener noreferrer"
                    sx={{
                        display: "flex",
                        alignItems: "center",
                        gap: 1,
                        color: "#999999",
                        textDecoration: "none",
                        fontSize: "11pt",
                        fontFamily: "Inter, sans-serif",
                        "&:hover": { color: "#111111" }
                    }}
                >
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                        <rect x="2" y="2" width="20" height="20" rx="5" ry="5"></rect>
                        <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"></path>
                        <line x1="17.5" y1="6.5" x2="17.51" y2="6.5"></line>
                    </svg>
                    <span>@shot.by.david__</span>
                </Box>

                {/* Copyright */}
                <Typography sx={{ fontSize: "10pt", color: "#999999ff", fontFamily: "Inter, sans-serif" }}>
                    All work is licensed under <Link target="_blank" sx={{ color: "#999999ff" }} href="https://creativecommons.org/licenses/by-nc-nd/4.0/">CC BY-NC-ND 4.0</Link> unless otherwise stated
                </Typography>
            </Box>
        </Sheet>
    )
}

export default function ContentPage() {
    return (
        <Box height={"100vh"} sx={{
            display: "flex",
            flexDirection: { xs: 'column', md: 'row' },
            background: "#ffffff",
        }}>
            <SideBar />
            <Box width={"100%"} overflow={"auto"} sx={{ pt: { xs: '56px', md: 0 } }}>
                <Outlet />
            </Box>
        </Box>
    )
}