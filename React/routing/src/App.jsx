import Fejlec from './layouts/Fejlec'
import Tartalom from './layouts/Tartalom'
import Lablec from './layouts/Lablec'
import Menu from './layouts/Menu'
import 'bootstrap/dist/css/bootstrap.min.css';
import './App.css'

function App() {
  return (
    <>
      <Fejlec></Fejlec>
      <Menu></Menu>
      <Tartalom></Tartalom>
      <Lablec></Lablec>
    </>
  )
}

export default App
