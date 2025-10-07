

import "./App.css";

import ProductCard from "./components/productCard";

function App() {

  return (
    <>
      
      <ProductCard name="Laptop" price="150000.00" image="https://picsum.photos/id/0/367/267" />

      <ProductCard name="Phone" price="80000.00" image="https://picsum.photos/id/3/367/267" />

      <ProductCard name="Watch" price="4000.00" image="https://picsum.photos/id/4/367/267" />
     
    </>
  )
}

export default App;
