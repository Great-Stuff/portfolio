export const iconColor = "#fcfcfcff"

export const MAIN_SHEET_SX = {
    width: "100%",
    height: "100%",
    display: "grid",
    gridTemplateColumns: "repeat(4, 1fr)",
    alignItems: "center",
    background: "#283B39",
    border: "#cececeff 15px solid",
    boxSizing: "border-box",
    // Responsive: stack on smaller screens
    '@media (max-width: 900px)': {
        gridTemplateColumns: '1fr',
        borderWidth: '8px',
    }
}

export const CONTENT_SHEET_SX = {
    background: "transparent",
    paddingLeft: 10,
    gridColumn: "span 2",
    height: "100%",
    display: "flex",
    flexDirection: "column",
    justifyContent: "center",
    '@media (max-width: 900px)': {
        paddingLeft: 8,
        paddingRight: 8,
        alignItems: 'stretch'
    }
}

export const IMAGE_SHEET_SX = {
    display: "flex",
    position: "relative",
    justifyContent: "center",
    alignItems: "center",
    gridColumn: "span 2",
    background: "transparent",
    height: "100%",
    overflow: "hidden",
    "& > *": {
    }
}

export const TITLE_SX = {
    fontSize: "16pt",
    fontWeight: "400"
}

export const LINK_SX = {
    fontSize: "16pt",
    fontWeight: "400",
    color: "white",
    "&:hover": {
        background: "transparent"
    }
}

export const BACK_IMG = {
    scale: "0.8",
    marginLeft: -60,
    marginRight: -60,
    aspectRatio: "4/5"
}

export const SIDEBAR_BOX = {
    display: "flex",
    justifyContent: "center",
    flexDirection: "column",
    rowGap: "10px",
    alignItems: "flex-start",
    padding: "3rem 4vw",
    boxSizing: "border-box"
}

export const IMAGE_SIDE = {
    height: "calc(100vh - 60px)",
    p: "30px",
    overflow: "hidden",
    '@media (max-width: 900px)': {
        height: 'auto',
        p: '16px'
    }
}

export const NAV_BUTTON = {
    "--IconButton-size": "32pt",
    [":hover"]: {
        background: "#0000006c"
    },
    [":hover > *"]: {
        color: "#eaeaeaff"
    },
    [":active > *"]: {
        color: "#f1f1f1ff"
    },
}

export const HOME_IMAGE = {
    width: "100%",
    height: "100%",
    objectFit: "cover",
    objectPosition: "center",
    maskImage: "linear-gradient(to left, black 0%, transparent 100%)"
}