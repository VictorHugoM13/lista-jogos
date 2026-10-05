import { useState } from 'react'

function FormularioJogo({ generos, adicionarJogo }) {
  const [nome, setNome] = useState('')
  const [genero, setGenero] = useState('')

  function handleSubmit(evento) {
    evento.preventDefault()

    if (!nome.trim() || !genero) {
      return
    }

    adicionarJogo(nome.trim(), genero)

    setNome('')
    setGenero('')
  }

  return (
    <div className="card shadow-sm mb-4">
      <div className="card-body">

        <h5 className="card-title mb-4">
          Cadastrar jogo
        </h5>

        <form onSubmit={handleSubmit}>

          <div className="mb-3">
            <label className="form-label">
              Nome do jogo
            </label>

            <input
              type="text"
              className="form-control"
              placeholder="Digite o nome do jogo"
              value={nome}
              onChange={(evento) => setNome(evento.target.value)}
            />
          </div>

          <div className="mb-3">
            <label className="form-label">
              Gênero
            </label>

            <select
              className="form-select"
              value={genero}
              onChange={(evento) => setGenero(evento.target.value)}
            >
              <option value="">
                Selecione o gênero
              </option>

              {generos.map((genero) => (
                <option key={genero} value={genero}>
                  {genero}
                </option>
              ))}
            </select>
          </div>

          <button
            type="submit"
            className="btn btn-primary w-100"
          >
            <i className="bi bi-plus-circle"></i>{' '}
            Adicionar jogo
          </button>

        </form>

      </div>
    </div>
  )
}

export default FormularioJogo

