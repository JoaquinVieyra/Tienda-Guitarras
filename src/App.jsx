import Guitar from './components/guitar';
import Header from './components/Header';
import { db } from './data/db';
import {useState, useEffect } from 'react'
function App() {
const inicialCart=()=>{
  const localStorageCart=localStorage.getItem('cart');
  return localStorageCart ? JSON.parse(localStorageCart) : []
}

  //State
  const [data, setData] = useState([db])
  const [cart, setCart] = useState(inicialCart)

  useEffect(()=>{
 localStorage.setItem('cart', JSON.stringify(cart))
  },[cart])

  function addToCart(item) {
    const itemExists = cart.findIndex(element => element.id === item.id)
    if (itemExists >= 0) {
      const updatedCart = [...cart];
      updatedCart[itemExists].cantidad++;
      setCart(updatedCart);
    }
    else {
      item.cantidad = 1;
      setCart(prevCart => [...cart, item])

    }
  }
  function removeFromCart(id) {
    setCart(prevCart => prevCart.filter(guitar => guitar.id !== id))
  }
  function incrementarCantidad(id) {
    const carritoAct = cart.map(item => {
      if (item.id === id && item.cantidad < 5) {
        return {
          ...item,
          cantidad: item.cantidad + 1
        }
      }
      return item;
    })
    setCart(carritoAct)
  }

  function disminuirCantidad(id) {
    const carritoAct = cart.map(item => {
      if (item.id === id && item.cantidad > 1) {
        return {
          ...item,
          cantidad: item.cantidad - 1
        }
      }
      return item;
    })
    setCart(carritoAct)
  }
  function vaciarCarrito(){
    setCart([]);
  }



  return (
    <>
      <Header
        cart={cart}
        removeFromCart={removeFromCart}
        incrementarCantidad={incrementarCantidad}
        disminuirCantidad={disminuirCantidad}
        vaciarCarrito={vaciarCarrito}

      ></Header>
      <main className="container-xl mt-5">
        <h2 className="text-center">Nuestra Colección</h2>
        <div className="row mt-5">
          {db.map((guitar) => (
            <Guitar
              key={guitar.id}
              guitar={guitar}
              addToCart={addToCart} />
          ))}

        </div>
      </main>


      <footer className="bg-dark mt-5 py-5">
        <div className="container-xl">
          <p className="text-white text-center fs-4 mt-4 m-md-0">GuitarLA - Todos los derechos Reservados</p>
        </div>
      </footer>

    </>
  )
}

export default App
