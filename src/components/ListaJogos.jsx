function ListaJogos({ jogos }) {
  return (
    <section>

      <h4 className="mb-3">
        Jogos cadastrados
      </h4>

      <div className="list-group">

        {jogos.map((jogo) => (
          <div
            key={jogo.id}
            className="list-group-item d-flex justify-content-between align-items-center"
          >

            <div>
              <h6 className="mb-1">
                {jogo.nome}
              </h6>

              <small className="text-body-secondary">
                Gênero: {jogo.genero}
              </small>
            </div>

            <span className="badge text-bg-primary">
              {jogo.genero}
            </span>

          </div>
        ))}

      </div>

    </section>
  )
}

export default ListaJogos

