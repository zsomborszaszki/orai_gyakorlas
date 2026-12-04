import { Routes, Route } from 'react-router-dom'
import Kezdolap from '../pages/Kezdolap'
import Rolunk from '../pages/Rolunk'
import Kapcsolat from '../pages/Kapcsolat'

export default function Tartalom(){
    return(
        <main>
            <h2>Tartalom</h2>
            <Routes>
                <Route path='/' element={<Kezdolap/>}></Route>
                <Route path='/rolunk' element={<Rolunk/>}></Route>
                <Route path='/kapcsolat' element={<Kapcsolat/>}></Route>
            </Routes>
        </main>
    )
}