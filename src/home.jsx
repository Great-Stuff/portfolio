import '@fontsource/inter'
import { Typography, Box, Sheet, Link } from '@mui/joy'
import { Link as DomLink } from 'react-router-dom'
import { useState, useEffect } from 'react'
import Divider from '@mui/joy/Divider'
import { CONTENT_SHEET_SX, IMAGE_SHEET_SX, LINK_SX, MAIN_SHEET_SX, NAV_BUTTON, HOME_IMAGE } from './styles'
import InstagramButton from './instagramButton'
import fetchDirectory from './directory'

function OpenLink({ text, to }) {
    return (
        <Link color="neutral" variant="plain" sx={LINK_SX} component={DomLink} to={to} >{text}</Link>
    )
}

function Title() {
    return (
        <Sheet sx={CONTENT_SHEET_SX}>
            <Typography level='h1' fontSize="64pt" sx={{ color: '#fefefe' }}>David Jassen</Typography>

            <Box display="inline-flex">
                <Typography level='title-lg' fontSize="24pt" fontWeight={400} sx={{ color: '#f1f1f1ff' }}>NYC Based Photographer</Typography>
                <InstagramButton isHome={true} />
            </Box>

            <Box sx={{ display: "inline-flex", alignItems: "center", gap: 1, marginTop: 1 }}>
                <OpenLink text={"Gallery"} to={"/page/gallery"} />
                <Divider orientation='vertical' />
                <OpenLink text={"About"} to={"/page/about"} />
            </Box>
        </Sheet>
    )
}

function ImageLoader() {
    const [image, setImage] = useState("DSC_0141.jpg")

    useEffect(() => {
        let intervalId
        fetchDirectory().then(images => {
            if (images.length === 0) return
            let idx = 0
            setImage(images[idx].filename)
            intervalId = setInterval(() => {
                idx = (idx + 1) % images.length
                setImage(images[idx].filename)
            }, 5000)
        })
        return () => {
            if (intervalId) clearInterval(intervalId)
        }
    }, [])

    return (
        <Sheet sx={IMAGE_SHEET_SX}>
            <Box sx={{
                height: "100%",
                width: "100%",
                display: "flex",
                justifyContent: "center",
                alignItems: "center"
            }}
            >
                <img style={HOME_IMAGE} src={`/portfolio/images/${image}`} />
            </Box>
        </Sheet>
    )
}

export default function Home() {
    return (
        <>
            <Sheet sx={MAIN_SHEET_SX}>
                <Title />
                <ImageLoader />
            </Sheet>
        </>
    )
}