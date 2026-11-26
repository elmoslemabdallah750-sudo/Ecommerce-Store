import DiscriptionProdect from './bages/DiscriptionProdect';
import Cart from './bages/Cart';
import './App.css'
import { Route,Routes } from "react-router-dom";
import HeaderTop from './componant/header/HeaderTop'
import NavHeader from './componant/header/NavHeader'
import Home from './bages/Home'
import { Toaster } from 'react-hot-toast';

function App() {
 

  return (
    <>
    <header>
      <HeaderTop/>
      <NavHeader/>
    </header>
    <Toaster position="bottom-right" toastOptions={{
      style:{
        background:'#e9e9e9',
        borderRadius:'5px',
        padding:'15px'
      }
    }}
    />
    <Routes>
        <Route path="/" element={<Home/>}/>
        <Route path="/products/:id" element={<DiscriptionProdect/>}/>
        <Route path="/cart" element={<Cart/>}/>
    </Routes>
    </>
  )
}

export default App
