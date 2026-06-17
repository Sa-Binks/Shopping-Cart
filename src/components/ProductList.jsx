function ProductList({ products, addToCart }) {

  return (
    <div className="row">

      {products.map((product) => (

        <div
          key={product.id}
          className="col-md-4 mb-3"
        >

          <div className="card h-100">
            <div className="card-body">

              <h5>{product.title}</h5>

              <p>{product.price} €</p>

              <button
                className="btn btn-success"
                onClick={() => addToCart(product)}
              >
                Ajouter au panier
              </button>

            </div>
          </div>

        </div>

      ))}

    </div>
  )
}

export default ProductList