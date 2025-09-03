import './App.css';
import { Home } from './screens/Home';
import { Routes,Route,NavLink } from 'react-router-dom';
import { Ressource } from './screens/Ressource';

function App() {
  return (
    <div>
     <header>
       <nav>
        <NavLink to='/'>Home</NavLink> | {" "}
        <NavLink to='ressource'>Ressource</NavLink>
      </nav>
     </header>
      <Routes>
        <Route path='/' element={<Home/>}/>
        <Route path='ressource' element={<Ressource/>}/>
      </Routes>
    </div>
  );
}

export default App;
