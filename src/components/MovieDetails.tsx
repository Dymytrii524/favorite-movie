import React from 'react'

type Props = {
  directorFullName: string
  year: number
  studio: string
  country: string
  genre: string
  durationMin: number
}

export class MovieDetails extends React.Component<Props> {
  render() {
    const { directorFullName, year, studio, country, genre, durationMin } =
      this.props

    return (
      <ul className="details">
        <li>
          <span className="k">Режисер:</span> {directorFullName}
        </li>
        <li>
          <span className="k">Рік:</span> {year}
        </li>
        <li>
          <span className="k">Кіностудія:</span> {studio}
        </li>
        <li>
          <span className="k">Країна:</span> {country}
        </li>
        <li>
          <span className="k">Жанр:</span> {genre}
        </li>
        <li>
          <span className="k">Тривалість:</span> {durationMin} хв
        </li>
      </ul>
    )
  }
}
