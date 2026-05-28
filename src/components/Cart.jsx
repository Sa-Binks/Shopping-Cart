function Cart({ cart, removeFromCart }) {

  const total = cart.reduce((sum, product) => {
    return sum + product.price
  }, 0)

  return (

    <div className="mt-4">

      <h3>Mon panier</h3>

      {cart.length === 0 && (
        <div className="alert alert-info">
          Le panier est vide
        </div>
      )}

      <ul className="list-group">

        {cart.map(product => (

          <li
            key={product.id}
            className="list-group-item d-flex justify-content-between align-items-center"
          >

            <div>
              <strong>{product.title}</strong>
              <br />
              {product.price} €
            </div>

            <button
              className="btn btn-danger btn-sm"
              onClick={() => removeFromCart(product.id)}
            >
              Supprimer
            </button>

          </li>

        ))}

      </ul>

      <h4 className="text-end mt-3">
        Total : {total.toFixed(2)} €
      </h4>

    </div>

  )

}

export default Cart