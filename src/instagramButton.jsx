import { iconColor, NAV_BUTTON } from "./styles"
import { Tooltip, IconButton } from "@mui/joy"
import InstagramIcon from '@mui/icons-material/Instagram'

export default function InstagramButton({isHome = false}){
    return (
        <Tooltip title={"@shot.by.david__"} placement='right'>
            <IconButton
            onClick={() => window.open("https://www.instagram.com/shot.by.david__/")}
            sx={isHome ? {...NAV_BUTTON, marginX: 1} : NAV_BUTTON}>
                <InstagramIcon sx={{color: iconColor}}/>
            </IconButton>
        </Tooltip>
    )
}