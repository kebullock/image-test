import { useState, useEffect } from 'react'
import './App.css'

function App() {
  const [images, setImages] = useState([])
  const [filteredImages, setFilteredImages] = useState([])
  const [selectedColor, setSelectedColor] = useState('all')
  const [selectedSize, setSelectedSize] = useState('all')
  const [colors, setColors] = useState([])
  const [sizes, setSizes] = useState([])
  const [selectedImage, setSelectedImage] = useState(null)

  useEffect(() => {
    // Load catalog data
    fetch('/images/catalog.json')
      .then(response => response.json())
      .then(data => {
        setImages(data)
        setFilteredImages(data)
        
        // Extract unique colors and sizes
        const uniqueColors = [...new Set(data.map(img => img.color))]
        const uniqueSizes = [...new Set(data.map(img => img.size))]
        setColors(uniqueColors)
        setSizes(uniqueSizes)
      })
      .catch(error => console.error('Error loading catalog:', error))
  }, [])

  useEffect(() => {
    // Filter images based on selected color and size
    let filtered = images

    if (selectedColor !== 'all') {
      filtered = filtered.filter(img => img.color === selectedColor)
    }

    if (selectedSize !== 'all') {
      filtered = filtered.filter(img => img.size === selectedSize)
    }

    setFilteredImages(filtered)
  }, [selectedColor, selectedSize, images])

  const handleColorChange = (e) => {
    setSelectedColor(e.target.value)
  }

  const handleSizeChange = (e) => {
    setSelectedSize(e.target.value)
  }

  const openModal = (image) => {
    setSelectedImage(image)
  }

  const closeModal = () => {
    setSelectedImage(null)
  }

  return (
    <div className="min-h-screen p-4 bg-brand">
      <header className="max-w-7xl mx-auto mb-8 text-center">
        <h1 className="text-4xl md:text-5xl font-bold mb-6 text-gray-800">Image Gallery</h1>
        <div className="flex flex-col md:flex-row gap-6 md:gap-6 justify-center flex-wrap mb-4">
          <div className="flex flex-col gap-2 items-start md:items-center">
            <label htmlFor="color-filter" className="text-sm font-semibold text-gray-600">Filter by Color:</label>
            <select 
              id="color-filter" 
              value={selectedColor} 
              onChange={handleColorChange}
              className="px-4 py-2.5 text-base border-2 border-gray-300 rounded-lg bg-white cursor-pointer transition-all duration-300 min-w-[180px] hover:border-indigo-500 focus:outline-none focus:border-indigo-500 focus:ring-4 focus:ring-indigo-100"
            >
              <option value="all">All Colors</option>
              {colors.map(color => (
                <option key={color} value={color}>{color}</option>
              ))}
            </select>
          </div>
          <div className="flex flex-col gap-2 items-start md:items-center">
            <label htmlFor="size-filter" className="text-sm font-semibold text-gray-600">Filter by Size:</label>
            <select 
              id="size-filter" 
              value={selectedSize} 
              onChange={handleSizeChange}
              className="px-4 py-2.5 text-base border-2 border-gray-300 rounded-lg bg-white cursor-pointer transition-all duration-300 min-w-[180px] hover:border-indigo-500 focus:outline-none focus:border-indigo-500 focus:ring-4 focus:ring-indigo-100"
            >
              <option value="all">All Sizes</option>
              {sizes.map(size => (
                <option key={size} value={size}>{size}</option>
              ))}
            </select>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6 p-4">
        {filteredImages.length > 0 ? (
          filteredImages.map((image, index) => (
            <div 
              key={index} 
              className="bg-white rounded-xl overflow-hidden shadow-md hover:shadow-xl transition-all duration-300 hover:-translate-y-1 flex flex-col cursor-pointer"
              onClick={() => openModal(image)}
            >
              <img 
                src={`/images/${image.title}`} 
                alt={`${image.title.replace('.jpg', '')} - ${image.color} ${image.size}`}
                loading="lazy"
                className="w-full h-64 object-cover"
              />
              <div className="p-4 flex flex-col gap-3">
                <h3 className="text-base font-semibold text-gray-800 break-words">{image.title.replace('.jpg', '')}</h3>
                <div className="flex gap-2 flex-wrap">
                  <span className="px-3 py-1.5 rounded-md text-sm font-medium bg-blue-100 text-blue-700">{image.color}</span>
                  <span className="px-3 py-1.5 rounded-md text-sm font-medium bg-purple-100 text-purple-700">{image.size}</span>
                </div>
              </div>
            </div>
          ))
        ) : (
          <p className="col-span-full text-center text-xl text-gray-600 py-12">No images match the selected filters.</p>
        )}
      </main>

      {selectedImage && (
        <div className="modal-overlay fixed inset-0 bg-black bg-opacity-90 flex items-center justify-center z-[1000] p-4" onClick={closeModal}>
          <div className="modal-content relative max-w-[90vw] max-h-[90vh] flex flex-col items-center" onClick={(e) => e.stopPropagation()}>
            <button 
              className="absolute -top-12 right-0 bg-transparent border-none text-white text-5xl cursor-pointer w-12 h-12 flex items-center justify-center transition-all duration-200 p-0 leading-none hover:scale-110 hover:text-red-400" 
              onClick={closeModal} 
              aria-label="Close modal"
            >
              ×
            </button>
            <img 
              src={`/images/${selectedImage.title}`} 
              alt={`${selectedImage.title.replace('.jpg', '')} - ${selectedImage.color} ${selectedImage.size}`}
              className="max-w-full max-h-[70vh] object-contain rounded-lg shadow-2xl"
            />
            <div className="bg-white p-6 rounded-lg mt-4 text-center min-w-[300px]">
              <h2 className="m-0 mb-4 text-2xl text-gray-800">{selectedImage.title.replace('.jpg', '')}</h2>
              <div className="flex gap-3 justify-center">
                <span className="px-3 py-1.5 rounded-md text-sm font-medium bg-blue-100 text-blue-700">{selectedImage.color}</span>
                <span className="px-3 py-1.5 rounded-md text-sm font-medium bg-purple-100 text-purple-700">{selectedImage.size}</span>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}

export default App
