import DiscriptionProdect from './bages/DiscriptionProdect';
import './App.css'
import { Route,Routes } from "react-router-dom";
import HeaderTop from './componant/header/HeaderTop'
import NavHeader from './componant/header/NavHeader'
import Home from './bages/Home'

function App() {
 

  return (
    <>
    <header>
      <HeaderTop/>
      <NavHeader/>
    </header>
    <Routes>
        <Route path="/" element={<Home/>}/>
        <Route path="/products/:id" element={<DiscriptionProdect/>}/>
    </Routes>
    </>
  )
}

export default App
