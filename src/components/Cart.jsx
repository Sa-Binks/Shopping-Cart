function Cart({
  cart,
  removeFromCart,
  total
}) {

  return (
    <div className="mt-4">

      <h3>Panier</h3>

      <ul className="list-group mb-3">

        {cart.map((item, index) => (

          <li
            key={index}
            className="list-group-item d-flex justify-content-between"
          >

            <span>
              {item.title} - {item.price} €
            </span>

            <button
              className="btn btn-danger btn-sm"
              onClick={() => removeFromCart(index)}
            >
              Retirer
            </button>

          </li>

        ))}

      </ul>

      <h5>Total : {total} €</h5>

    </div>
  )
}

export default Cart