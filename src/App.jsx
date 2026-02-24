import React, { useEffect, useState } from 'react'
import 'animate.css';
import axios from 'axios';
import { ToastContainer, toast } from 'react-toastify';
import 'remixicon/fonts/remixicon.css'

const API_KEY = "wsUT6BzVWxF5hMNcgM0nDWgrnt0TdDGswOStdUerYfEnIMHH930arEr6";

const App = () => {
  "use memo";
  const [photos, setPhotos] = useState([]);
  const [loading, setLoading] = useState(false);
  const [page, setPage] = useState(1);
  const [query, setQuery] = useState("nature");

  const fetchImage = async () => {
    try{
      setLoading(true);
      const option = {
        headers:{
          Authorization: API_KEY
        }
      }
      const res = await axios.get(`https://api.pexels.com/v1/search?query=${query}&page=${page}&per_page=12`, option);
      setPhotos(prev => [...prev, ...res.data.photos]);
      console.log(res);
    }catch(error){
      toast.error("Failed to fetch images. Please try again later.");
    }
    finally{
      setLoading(false);
    }
  }

  const loadMore = () => {
    setPage(prev => prev + 1);
  }

  const search = (event) => {
    event.preventDefault();
    const q = event.target[0].value.trim()
    setPhotos([]);
    setQuery(q);
    console.log(q);
  }

  useEffect(() => {
    fetchImage();
  }, [page, query])

  return (
    <div className='bg-gray-100 min-h-screen flex flex-col items-center py-8 gap-12 animate__animated animate__fadeIn'>
      <h1 className='text-4xl font-bold text-indigo-500'> 📷 Image Gallery {page}</h1>

      <form onSubmit={search}>
        <input  className='bg-white rounded-l-lg p-3 w-[400px] focus:outline-indigo-500'
                placeholder='Search image here'/>
        <button className='bg-gradient-to-br from-indigo-600 via-blue-500 to-indigo-600 text-white font-bold py-3 px-8 rounded-r-lg hover:scale-105 transition-transform'>Search</button>
      </form>

      <div className='grid lg:grid-cols-4 lg:gap-12 gap-8 w-9/12 bg-white'>
        {
          photos.map((item, index) => (
            <div key={index} className='bg-white rounded-xl'>
              <img src={item.src.medium} alt={item.alt} className='h-[180px] w-full hover:scale-110 transition-transform duration-300 object-cover rounded-t-lg'/>
              <div className='p-3'>
                <h1 className='text-lg font-medium text-gray-600 capitalize'>{item.photographer}</h1>
                <a target='_blank' href={item.src.original} className='mt-3 block bg-gradient-to-r from-[#956FD6] to-[#FF6700] font-bold p-2 rounded-lg text-center hover:scale-105 transition-transform duration-300'>
                  <i className="ri-download-2-line mr-1"></i>
                  Download
                </a>
              </div>
            </div>
          ))
        }
      </div>
      {
        loading && 
        <i className="ri-loader-line animate-spin text-5xl text-gray-500"></i>
      }
      <button onClick={loadMore} className='bg-rose-500 font-medium text-white rounded-lg py-3 px-16 hover:scale-105 shadow-xl transition-transform'>Load More</button>
      <ToastContainer/>
    </div>
  )
}

export default App
