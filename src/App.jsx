import './App.css';
import worldMap from './assets/world_map.png'
import axios from "axios";
import {useState} from "react";

function App() {
    const [country, setCountry] = useState('')

async function fetchCountry(){
    try {
        const result = await axios.get('https://restcountries.com/v3.1all?fields=name');
        setCountry(result.data)
    } catch (e) {
        console.error(e)
    }

}


    return (
        <>
            <section className='bigPicture'>
            <img src={worldMap} alt='World map with each continent in a different colour'/>
            </section>
            <section className='column-piece'>
                <h2> World Regions </h2>
                    <button type='button' onClick={fetchCountry}>Press for all countries</button>
                <p>{country}</p>
            </section>
        </>
    )
}

export default App
