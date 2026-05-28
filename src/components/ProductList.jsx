function ProductList({ products, addToCart }) {

  return (

    <ul className="list-group">

      {products.map(product => (

        <li
          key={product.id}
          className="list-group-item d-flex justify-content-between align-items-center"
        >

          <div>
            <strong>{product.title}</strong>
            <br />
            {product.description}
            <br />
            <strong>{product.price} €</strong>
          </div>

          <button
            className="btn btn-primary"
            onClick={() => addToCart(product)}
          >
            Ajouter au panier
          </button>

        </li>

      ))}

    </ul>

  )

}

export default ProductList