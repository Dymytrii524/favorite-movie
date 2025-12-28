import React from 'react'

type Props = {
  posterUrl: string
  title: string
}

export class Poster extends React.Component<Props> {
  render() {
    const { posterUrl, title } = this.props

    return (
      <div className="posterWrap">
        <img className="poster" src={posterUrl} alt={`${title} poster`} />
      </div>
    )
  }
}
