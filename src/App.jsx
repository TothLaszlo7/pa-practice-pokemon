import { useState, useEffect } from 'react'
import './App.css'

function App() {

  const [pokemons, setPokemons] = useState([])

  useEffect(() => {

    async function fetchData() {
      
      try {
        const response = await fetch("https://pokeapi.co/api/v2/pokemon?limit=5")
        
        if(!response.ok) {
          console.log('Problem: ', response.status)
        }
        
        const data = await response.json()
        setPokemons(data.results)
        
      } catch (error) {
        console.log('API Problem: ', error.message)
      }
    }

    fetchData()
  
   
  }, [])
  
  console.log(pokemons)
  return (

      <div>

        <div className='search-field'>
        <h2>Pokemons:</h2>
        <label>Name:
        <input type='text'></input>
        </label>
        </div>
        
        <button>Search</button>
        
        <div className='pokemons'>
          <ul>
            {pokemons.map(p => (<li key={p.name}>{p.name}</li>))}
          </ul>
        </div>

      </div>
  
  )
}

export default App
