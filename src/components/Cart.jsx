function Cart({ cart, removeFromCart}) {

  return (

    <ul className="list-group mt-4">

      {cart.map(product => (

        <li
          key={product.id}
          className="list-group-item"
        >

          {product.title}
            <button
            className="btn btn-danger btn-sm"
            onClick={() => removeFromCart(product.id)}
            >
            Supprimer
            </button>

        </li>

      ))}

    </ul>

  )

}

export default Cart