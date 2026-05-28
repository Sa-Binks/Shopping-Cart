import { useEffect, useState } from 'react'

import ProductSearch from './components/ProductSearch'
import ProductList from './components/ProductList'

function App() {

  const [products, setProducts] = useState([])
  const [cart, setCart] = useState([])
  const [loading, setLoading] = useState(true)
  const [errorApi, setErrorApi] = useState('')

useEffect(() => {
  fetch('https://dummyjson.com/products')
    .then(response => response.json())
    .then(data => {
      setProducts(data.products)
      setLoading(false)
    })
    .catch(() => {
      setErrorApi('Erreur lors du chargement des produits')
      setLoading(false)
    })
}, [])

  const addToCart = (newProduct) => {  

    setCart([...cart,newProduct]) 

  }
  const searchProducts = (keyword) => {

  fetch(`https://dummyjson.com/products/search?q=${keyword}`)

    .then(response => response.json())

    .then(data => setProducts(data.products))

}

      const removeFromCart = (id) => {

        setCart(
          cart.filter(product => product.id !== id)
        )

      }
  return (

    <div className="container mt-5">

      <h1 className="text-center mb-4">
        Panier d'achat
      </h1>

      <ProductSearch searchProducts={searchProducts} />

      {loading && (
      <div className="text-center">
        <div className="spinner-border" role="status"></div>
      </div>
    )}

    {errorApi && (
      <div className="alert alert-warning">
        {errorApi}
      </div>
    )}

    {!loading && !errorApi && (
      <ProductList products={products} addToCart={addToCart} />
    )}

      <Cart cart={cart} removeFromCart={removeFromCart} />

    </div>

  )

}

export default App