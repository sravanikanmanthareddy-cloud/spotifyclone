import {Switch, Route} from 'react-router-dom'
import ProtectedRoute from './components/ProtectedRoute'
import LoginForm from './components/LoginForm'
import Home from './components/Home'
import PlaylistDetailsCard from './components/PlaylistDetailsCard'
import AlbumDetailsCards from './components/AlbumDetailsCards'
import PageNotFound from './components/PageNotFound'
import CategoryPlaylistItem from './components/CategoryPlaylistItem'

import './App.css'
// write your code here
const App = () => (
  <Switch>
    <Route exact path="/login" component={LoginForm} />
    <ProtectedRoute exact path="/" component={Home} />
    <ProtectedRoute
      exact
      path="/playlist/:id"
      component={PlaylistDetailsCard}
    />
    <ProtectedRoute
      exact
      path="/category/:id/playlists"
      component={CategoryPlaylistItem}
    />
    <ProtectedRoute exact path="/album/:id" component={AlbumDetailsCards} />
    <Route path="/not-found" component={PageNotFound} />
    <Route component={PageNotFound} />
  </Switch>
)

export default App
