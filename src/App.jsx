import DiscriptionProdect from "./bages/DiscriptionProdect";
import Cart from "./bages/Cart";
import "./App.css";
import { Route, Routes } from "react-router-dom";
import HeaderTop from "./componant/header/HeaderTop";
import NavHeader from "./componant/header/NavHeader";
import Home from "./bages/Home";
import { Toaster } from "react-hot-toast";
import { AnimatePresence } from "framer-motion";
import CategoryPage from "./bages/category/CategoryPage";
import SearchPage from "./bages/search/SearchPage";
import Favorites from "./bages/favorites/Favorites";
import About from "./bages/navPages/About";
import Accessories from "./bages/navPages/Accessories";
import Blog from "./bages/navPages/Blog";
import Contact from "./bages/navPages/Contact";
import AuthPage from "./bages/navPages/AuthPage";
function App() {
  return (
    <>
      <header>
        <HeaderTop />
        <NavHeader />
      </header>
      <Toaster
        position="bottom-right"
        toastOptions={{
          style: {
            background: "#e9e9e9",
            borderRadius: "5px",
            padding: "15px",
          },
        }}
      />
      <AnimatePresence mode="wait">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/products/:id" element={<DiscriptionProdect />} />
          <Route path="/cart" element={<Cart />} />
          <Route path="/category/:slug" element={<CategoryPage/>} />
          <Route path="/search" element={<SearchPage />} />
          <Route path="/favorites" element={<Favorites />} />
          <Route path="/about" element={<About />} />
          <Route path="/accesso" element={<Accessories />} />
          <Route path="/blog" element={<Blog />} />
          <Route path="/contect" element={<Contact />} />
          <Route path="/login" element={<AuthPage mode="login" />} />
          <Route path="/register" element={<AuthPage mode="register" />} />
        </Routes>
      </AnimatePresence>
    </>
  );
}

export default App;
