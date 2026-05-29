// load the JSON at build time and expose its data
import rawDirectory from './assets/directory.json'

// Normalize the grouped object into an array of objects with helpful fields
function normalize(groupedData) {
    const images = []
    for (const [category, filenames] of Object.entries(groupedData)) {
        for (const filename of filenames) {
            images.push({
                id: filename,
                filename,
                category,
                album: category,
                url: `/src/assets/images/${filename}`,
                tags: [],
                date: null
            })
        }
    }
    return images
}

export function getCategories() {
    // Returns a sorted array of category names from the grouped directory
    const categories = rawDirectory.images || {}       // <-- updated path
    return Object.keys(categories).sort((a, b) => a.localeCompare(b))
}

export default function fetchDirectory() {
    const imgs = rawDirectory.images || {}
    return Promise.resolve(normalize(imgs))
}