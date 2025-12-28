import React from 'react'
import './App.css'
import { movie } from './data/movie'
import { MovieCard } from './components/MovieCard'

export default class App extends React.Component {
  render() {
    return <MovieCard movie={movie} />
  }
}
