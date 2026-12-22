import "./App.css";
import axios from "axios";
import { useState, useEffect } from "react";
import Header from "./components/Header";
import Hero from "./components/Hero";
import Category from "./components/Category";
import Cart from "./components/Cart";

function App() {
  const [data, setData] = useState();
  const [isLoading, setIsLoading] = useState(true);
  const [cart, setCart] = useState([]);
  const addToCart = (meal) => {
    const newCart = [...cart];
    const exist = newCart.find((item) => item.id === meal.id);
    if (exist) {
      exist.quantity += 1;
    } else {
      newCart.push({ ...meal, quantity: 1 });
    }
    setCart(newCart);
  };
  const removeFromCart = (meal) => {
    const removeCart = [...cart];
    const exist = removeCart.find((item) => item.id === meal.id);
    if (exist) {
      if (exist.quantity === 1) {
        const index = removeCart.indexOf(exist);
        removeCart.splice(index, 1);
      } else {
        exist.quantity -= 1;
      }
    }
    setCart(removeCart);
  };
  useEffect(() => {
    const fetchData = async () => {
      const response = await axios.get("http://localhost:3000");

      setData(response.data);
      setIsLoading(false);
    };
    fetchData();
  }, []);

  return (
    <>
      <Header />
      <Hero isLoading={isLoading} data={data} />
      <main>
        <div className="container">
          {isLoading ? (
            <p>Chargement...</p>
          ) : (
            <>
              <div className="main">
                {data.categories.map((category, index) => {
                  return (
                    category.meals.length > 0 && (
                      <Category
                        category={category}
                        key={category.name + index}
                        addToCart={addToCart}
                      />
                    )
                  );
                })}
                <Cart
                  cart={cart}
                  addTocart={addToCart}
                  removeFromCart={removeFromCart}
                />
              </div>
              <aside>
                <Cart
                  cart={cart}
                  addToCart={addToCart}
                  removeFromCart={removeFromCart}
                />
              </aside>
            </>
          )}
        </div>
      </main>
    </>
  );
}

export default App;
