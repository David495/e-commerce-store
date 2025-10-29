import { useEffect, useState } from "react";
import ProductCard from "./components/ProductCard";
import { combineProductsData, fetchProductsData } from "./utils";
const App = () => {
  const [products, setProducts] = useState(null);
  useEffect(() => {
    async function fetchData() {
      const [products, inventory, images] = await fetchProductsData();
      const data = combineProductsData(products, inventory, images);
      setProducts(data);
      console.log(data);
    }
    fetchData();
  }, []);
  return (
    <>
      <main>
        <section className="w-full mx-w7xl mx-auto">
          <header className="flex gap-3 items-center justify-between p-8">
            <h2>Latest Arrivals</h2>
            <button className="border px-6 py-3  rounded shadow font-semibold cursor-pointer">View All</button>
          </header>
        </section>
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 md:g-8 p-8">
          {products?.map((product) =>(
            <ProductCard name={product.name} image_url={product.images[0].image_url} color={product.color} price={product.price} sale_price={product.inventory[0].sale_price} list_price={product.inventory[0].list_price}/>
          ))}
        </div>
      </main>
    </>
  );
};

export default App;