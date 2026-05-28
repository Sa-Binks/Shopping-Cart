import { useState } from 'react'

function ProductSearch({ searchProducts }) {

  const [search, setSearch] = useState('')
  const [error, setError] = useState('')

  const handleSubmit = (e) => {

    e.preventDefault()

    if (search === '') {
    setError('Veuillez saisir une recherche')
    return
    }

    setError('')
    searchProducts(search)

  }

  return (

    <div className="card mb-4">

      <div className="card-body">

        <h5 className="card-title">
          Recherche un produit
        </h5>
            {error && (
        <div className="alert alert-danger">
            {error}
        </div>
        )}
        <form onSubmit={handleSubmit}>

          <div className="mb-3">

            <label className="form-label">
              Recherche
            </label>

            <input
              type="text"
              className="form-control"
              placeholder="Exemple : phone"
              value={search}
              onChange={(e) => setSearch(e.target.value)}  //mets dans name ce que l’utilisateur vient d’écrire. e clavier e.target input html
            />

          </div>

          <button
            type="submit"
            className="btn btn-primary float-end"
          >
            Rechercher
          </button>

        </form>

      </div>

    </div>

  )

}

export default ProductSearch
