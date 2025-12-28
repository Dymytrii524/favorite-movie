import React from 'react'
import type { Movie } from '../types/movie'
import { Poster } from './Poster'
import { MovieDetails } from './MovieDetails'

type Props = {
  movie: Movie
}

type State = {
  showDescription: boolean
  likes: number
}

export class MovieCard extends React.Component<Props, State> {
  state: State = {
    showDescription: false,
    likes: 0,
  }

  toggleDescription = () => {
    this.setState((prev) => ({ showDescription: !prev.showDescription }))
  }

  like = () => {
    this.setState((prev) => ({ likes: prev.likes + 1 }))
  }

  resetLikes = () => {
    this.setState({ likes: 0 })
  }

  render() {
    const { movie } = this.props
    const { showDescription, likes } = this.state

    return (
      <div className="page">
        <div className="card">
          <div className="top">
            <Poster posterUrl={movie.posterUrl} title={movie.title} />

            <div className="info">
              <h1 className="title">{movie.title}</h1>

              <MovieDetails
                directorFullName={movie.directorFullName}
                year={movie.year}
                studio={movie.studio}
                country={movie.country}
                genre={movie.genre}
                durationMin={movie.durationMin}
              />

              <div className="actions">
                <button className="btn" onClick={this.toggleDescription}>
                  {showDescription ? 'Приховати опис' : 'Показати опис'}
                </button>

                <button className="btn primary" onClick={this.like}>
                  Подобається ({likes})
                </button>

                <button className="btn ghost" onClick={this.resetLikes}>
                  Скинути лайки
                </button>
              </div>

              {showDescription ? (
                <p className="desc">{movie.description}</p>
              ) : null}
            </div>
          </div>
        </div>
      </div>
    )
  }
}
