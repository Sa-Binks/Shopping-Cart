import { useState } from 'react'

function ProductSearch({ searchProducts }) {

  const [search, setSearch] = useState('')

  function handleSubmit(e) {
    e.preventDefault()
    searchProducts(search)
  }

  return (
    <div className="card mb-4">
      <div className="card-body">

        <form onSubmit={handleSubmit}>

          <input
            type="text"
            className="form-control mb-3"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="phone"
          />

          <button
            type="submit"
            className="btn btn-primary"
          >
            Rechercher
          </button>

        </form>

      </div>
    </div>
  )
}

export default ProductSearch