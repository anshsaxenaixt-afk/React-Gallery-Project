import React, { useEffect } from 'react'
import axios from 'axios'
import { useState } from 'react'

const App = () => {
 
 const [userData, setUserData] = useState([]);

 const [index, setIndex] = useState(0)

  const getdata = async () => {
    const response = await axios.get(`https://picsum.photos/v2/list?page=${index}&limit=14`)

    setUserData(response.data)
    console.log(response.data)
  }


  useEffect(function(){
    getdata()
  })


  let printUserData = 'No user availible'

  if(userData.length > 0){
    printUserData = userData.map(function(elem , idx){
      return <div key={idx}>
       <a href={elem.url} target='_blank'>
         <div className='h-44 w-48 bg-white rounded-xl overflow-hidden'>
          <img className='object-cover , h-full w-full' src={elem.download_url} alt="images" />
        </div>
        <h2 className='font-bold text-lg'>{elem.author}</h2>
       </a>
      </div>

    })
  }


  return (
    <div className='bg-black overflow-auto text-white h-screen p-4 '>
      
      <h1 className='fixed bg-red-500 text-3xl p-2'>Page : {index}</h1>

      <div className='flex flex-wrap gap-4 p-2 mt-15'>
        {printUserData}
      </div>

      <div className='flex justify-center items-center p-4 gap-10 '>
        <button 
        onClick={() => {
          if(index > 1){
            setIndex(index-1)
          }
        }}
        className='bg-amber-400 px-4 py-2 text-lg font-bold rounded-3xl active:scale-95 text-black'>
          Previous
        </button>

        <button 
        onClick={() => {
          setIndex(index+1)
        }}
        className='bg-amber-400 px-4 py-2 text-lg font-bold rounded-3xl active:scale-95 text-black'>
          Next
        </button>
      </div>

<div>

</div>

    </div>
  )
}

export default App