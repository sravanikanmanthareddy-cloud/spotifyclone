import {useState, useEffect} from 'react'
import {Redirect} from 'react-router-dom'
import Cookie from 'js-cookie'

import NavBar from '../NavBar'
import PlaylistDetails from '../PlaylistDetails'
import CategoryPlaylistsDetails from '../CategoryPlaylistsDetails'
import AlbumDetails from '../AlbumDetails'

import './index.css'

const apiStatusConstants = {
  initial: 'INITIAL',
  loading: 'LOADING',
  success: 'SUCCESS',
  failure: 'FAILURE',
}

const Home = () => {
  const [apiStatusFeatured, setApiStatusFeatured] = useState(
    apiStatusConstants.initial,
  )
  const [featuredPlaylist, setFeaturedPlaylist] = useState([])

  const [apiStatusCategory, setApiStatusCategory] = useState(
    apiStatusConstants.initial,
  )
  const [categoriesList, setCategoriesList] = useState([])
  const [newReleasesList, setNewReleasesList] = useState([])
  const [apiStatusAlbum, setApiStatusAlbum] = useState(
    apiStatusConstants.initial,
  )

  // Featured Data (Editors Picks)
  const featuredPlayListsFun = async () => {
    setApiStatusFeatured(apiStatusConstants.loading)
    try {
      const url = 'https://apis2.ccbp.in/spotify-clone/featured-playlists'
      const options = {
        method: 'GET',
      }
      const response = await fetch(url, options)
      if (response.ok) {
        const data = await response.json()
        const updatedFeaturedList = data.playlists.items.map(each => ({
          id: each.id,
          imageUrl: each.images[0].url,
          name: each.name,
        }))
        setFeaturedPlaylist(updatedFeaturedList)
        setApiStatusFeatured(apiStatusConstants.success)
      } else {
        setApiStatusFeatured(apiStatusConstants.failure)
      }
    } catch {
      setApiStatusFeatured(apiStatusConstants.failure)
    }
  }

  useEffect(() => {
    featuredPlayListsFun()
  }, [])

  // Categories Data (Genres & Moods)
  const categoriesListFun = async () => {
    setApiStatusCategory(apiStatusConstants.loading)
    try {
      const url = 'https://apis2.ccbp.in/spotify-clone/categories'
      const options = {
        method: 'GET',
      }
      const response = await fetch(url, options)
      if (response.ok) {
        const data = await response.json()
        const updatedCategoryList = data.categories.items.map(each => ({
          imageUrl: each.icons[0].url,
          id: each.id,
          name: each.name,
        }))
        setCategoriesList(updatedCategoryList)
        setApiStatusCategory(apiStatusConstants.success)
      } else {
        setApiStatusCategory(apiStatusConstants.failure)
      }
    } catch {
      setApiStatusCategory(apiStatusConstants.failure)
    }
  }

  useEffect(() => {
    categoriesListFun()
  }, [])

  // Album Data (New Releases)
  const getNewReleases = async () => {
    setApiStatusAlbum(apiStatusConstants.loading)
    try {
      const url = 'https://apis2.ccbp.in/spotify-clone/new-releases'
      const options = {
        method: 'GET',
      }
      const response = await fetch(url, options)
      if (response.ok) {
        const data = await response.json()
        const updatedNewReleasesList = data.albums.items.map(each => ({
          id: each.id,
          imageUrl: each.images[0].url,
          name: each.name,
        }))
        setNewReleasesList(updatedNewReleasesList)
        setApiStatusAlbum(apiStatusConstants.success)
      } else {
        setApiStatusAlbum(apiStatusConstants.failure)
      }
    } catch {
      setApiStatusAlbum(apiStatusConstants.failure)
    }
  }

  useEffect(() => {
    getNewReleases()
  }, [])

  const token = Cookie.get('jwt_token')
  if (token === undefined) {
    return <Redirect to="/login" />
  }

  return (
    <div className="home-container">
      <NavBar />
      <div className="playlists-main-container">
        <div>
          <h1 className="playlist-head">Editors Picks</h1>
          <PlaylistDetails
            apiStatus={apiStatusFeatured}
            featuredPlaylist={featuredPlaylist}
            onRetry={featuredPlayListsFun}
          />
        </div>

        <div>
          <h1 className="playlist-head">Genres & Moods</h1>
          <CategoryPlaylistsDetails
            apiStatus={apiStatusCategory}
            categoriesList={categoriesList}
            onRetry={categoriesListFun}
          />
        </div>

        <div>
          <h1 className="playlist-head">New Releases</h1>
          <AlbumDetails
            apiStatus={apiStatusAlbum}
            newReleasesList={newReleasesList}
            onRetry={getNewReleases}
          />
        </div>
      </div>
    </div>
  )
}

export default Home
