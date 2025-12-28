import Navbar from "./components/Navbar";
import Categories from "./components/categories";
import Saleimage from "./components/Saleimage";
import Recommend from "./components/Recommend";
import Toppic from "./components/Topics";
import Popular from "./components/Popular";
import Footer from "./components/Footer";

function App() {
  return (
    <>
      <Navbar />
      <Categories/>
      <Saleimage/>
      <Recommend/>
      <Toppic/>
      <Popular/>
      <Footer/>
    </>

  )
}

export default App