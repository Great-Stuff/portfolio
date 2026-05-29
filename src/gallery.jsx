import '@fontsource/inter'
import { Sheet, Box, Modal, Typography, IconButton } from '@mui/joy'
import { useState, useEffect } from 'react'
import { Link as DomLink, useSearchParams } from 'react-router-dom'
import fetchDirectory from './directory.js'
import CloseRoundedIcon from '@mui/icons-material/CloseRounded'
import ChevronLeftRoundedIcon from '@mui/icons-material/ChevronLeftRounded'
import ChevronRightRoundedIcon from '@mui/icons-material/ChevronRightRounded'

function Images({ images, onImageClick }) {
    return (
        <>
            {images.map((image) => (
                <Box
                    key={image.filename}
                    sx={{
                        width: "100%",
                        overflow: "hidden",
                        transition: "transform 0.3s cubic-bezier(0.25, 0.46, 0.45, 0.94), box-shadow 0.3s ease",
                        "&:hover": {
                            transform: "scale(1.02)",
                            boxShadow: "0 12px 24px rgba(0, 0, 0, 0.2)",
                            "& img": {
                                filter: "brightness(0.85)"
                            }
                        },
                        cursor: "pointer"
                    }}
                    onClick={() => onImageClick(image)}
                >
                    <img
                        src={image.url}
                        alt={image.filename}
                        loading="lazy"
                        style={{
                            objectFit: "cover",
                            objectPosition: "center",
                            width: "100%",
                            display: "block",
                            transition: "filter 0.3s ease",
                        }}
                    />
                </Box>
            ))}
        </>
    )
}

function useColumnsCount() {
    const [cols, setCols] = useState(3)

    useEffect(() => {
        function updateCols() {
            const width = window.innerWidth
            if (width < 600) {
                setCols(1)
            } else if (width < 1000) {
                setCols(2)
            } else if (width < 1550) {
                setCols(3)
            } else {
                setCols(4)
            }
        }
        updateCols()
        window.addEventListener('resize', updateCols)
        return () => window.removeEventListener('resize', updateCols)
    }, [])

    return cols
}

export default function Gallery() {
    const [images, setImages] = useState([])
    const colsCount = useColumnsCount()
    const [searchParams] = useSearchParams()
    const categoryFilter = searchParams.get('category')
    const [modalOpen, setModalOpen] = useState(false)
    const [currentIndex, setCurrentIndex] = useState(0)

    useEffect(() => {
        let cancelled = false
        fetchDirectory().then(imgs => {
            if (!cancelled) setImages(imgs)
        })
        return () => { cancelled = true }
    }, [])

    // Filter images based on selected category
    const filteredImages = categoryFilter
        ? images.filter(image => image.category.toLowerCase() === categoryFilter.toLowerCase())
        : images

    // Distribute filtered images into columns
    const columns = Array.from({ length: colsCount }, () => [])
    filteredImages.forEach((image, index) => {
        columns[index % colsCount].push(image)
    })

    const handleImageClick = (image) => {
        const index = filteredImages.findIndex(img => img.filename === image.filename)
        setCurrentIndex(index)
        setModalOpen(true)
    }

    const handleCloseModal = () => {
        setModalOpen(false)
    }

    const handlePrevious = (e) => {
        e.stopPropagation()
        setCurrentIndex((prev) => (prev - 1 + filteredImages.length) % filteredImages.length)
    }

    const handleNext = (e) => {
        e.stopPropagation()
        setCurrentIndex((prev) => (prev + 1) % filteredImages.length)
    }

    const currentImage = filteredImages[currentIndex]

    return (
        <Box p={3}>
            <Sheet sx={{
                width: "100%",
                display: "grid",
                gridTemplateColumns: `repeat(${colsCount}, 1fr)`,
                gap: "2rem",
                background: "transparent",
            }}>
                {columns.map((columnImages, colIdx) => (
                    <Box
                        key={colIdx}
                        sx={{
                            display: "flex",
                            flexDirection: "column",
                            gap: "2rem",
                            marginTop: 0,
                        }}
                    >
                        <Images images={columnImages} onImageClick={handleImageClick} />
                    </Box>
                ))}
            </Sheet>

            <Modal
                open={modalOpen}
                onClose={handleCloseModal}
                sx={{
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    backdropFilter: 'blur(8px)',
                    backgroundColor: 'rgba(0, 0, 0, 0.6)',
                }}
            >
                <Box
                    sx={{
                        position: 'relative',
                        display: 'flex',
                        flexDirection: 'column',
                        alignItems: 'center',
                        justifyContent: 'center',
                        maxWidth: '90vw',
                        maxHeight: '90vh',
                    }}
                    onClick={(e) => e.stopPropagation()}
                >
                    <IconButton
                        onClick={handleCloseModal}
                        sx={{
                            position: 'fixed',
                            top: 24,
                            right: 24,
                            color: 'white',
                            backgroundColor: 'rgba(0, 0, 0, 0.5)',
                            '&:hover': {
                                backgroundColor: 'rgba(0, 0, 0, 0.7)',
                            },
                        }}
                    >
                        <CloseRoundedIcon />
                    </IconButton>

                    <IconButton
                        onClick={handlePrevious}
                        sx={{
                            position: 'fixed',
                            left: 24,
                            top: '50%',
                            transform: 'translateY(-50%)',
                            color: 'white',
                            backgroundColor: 'rgba(0, 0, 0, 0.5)',
                            '&:hover': {
                                backgroundColor: 'rgba(0, 0, 0, 0.7)',
                            },
                        }}
                    >
                        <ChevronLeftRoundedIcon />
                    </IconButton>

                    <IconButton
                        onClick={handleNext}
                        sx={{
                            position: 'fixed',
                            right: 24,
                            top: '50%',
                            transform: 'translateY(-50%)',
                            color: 'white',
                            backgroundColor: 'rgba(0, 0, 0, 0.5)',
                            '&:hover': {
                                backgroundColor: 'rgba(0, 0, 0, 0.7)',
                            },
                        }}
                    >
                        <ChevronRightRoundedIcon />
                    </IconButton>

                    <img
                        src={currentImage?.url}
                        alt={currentImage?.filename}
                        style={{
                            maxWidth: '90vw',
                            maxHeight: '80vh',
                            objectFit: 'contain',
                        }}
                    />

                    <Typography
                        level="h5"
                        sx={{
                            marginTop: 2,
                            color: 'white',
                            fontFamily: 'monospace, inter',
                            textShadow: '0 2px 4px rgba(0, 0, 0, 0.5)',
                        }}
                    >
                        David Jassen | {currentIndex + 1} of {filteredImages.length}
                    </Typography>
                </Box>
            </Modal>
        </Box>
    )
}

