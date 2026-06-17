import { useEffect, useState } from 'react'

import ProductSearch from './components/ProductSearch'
import ProductList from './components/ProductList'
import Cart from './components/Cart'

function App() {

  const [products, setProducts] = useState([])
  const [cart, setCart] = useState([])
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  useEffect(() => {
    searchProducts('phone')
  }, [])

  function searchProducts(keyword) {

    setLoading(true)
    setError('')

    fetch(`https://dummyjson.com/products/search?q=${keyword}`)
      .then(response => response.json())
      .then(data => {
        setProducts(data.products)
        setLoading(false)
      })
      .catch(() => {
        setError('Erreur lors du chargement')
        setLoading(false)
      })
  }

  function addToCart(product) {
    setCart([...cart, product])
  }

  function removeFromCart(index) {
    setCart(cart.filter((item, i) => i !== index))
  }

  const total = cart.reduce(
    (sum, item) => sum + item.price,
    0
  )

  return (
    <div className="container mt-5">

      <h1 className="text-center mb-4">
        Panier d'achat
      </h1>

      <ProductSearch searchProducts={searchProducts} />

      {loading && (
        <div className="spinner-border"></div>
      )}

      {error && (
        <div className="alert alert-danger">
          {error}
        </div>
      )}

      {!loading && products.length === 0 && (
        <div className="alert alert-warning">
          Aucun produit trouvé
        </div>
      )}

      <ProductList
        products={products}
        addToCart={addToCart}
      />

      <Cart
        cart={cart}
        removeFromCart={removeFromCart}
        total={total}
      />

    </div>
  )
}

export default App