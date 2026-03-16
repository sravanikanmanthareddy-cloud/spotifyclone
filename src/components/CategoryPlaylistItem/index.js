import {useParams, useHistory, Link} from 'react-router-dom'
import {useEffect, useState, useCallback} from 'react'

import {IoMdArrowRoundBack} from 'react-icons/io'
import NavBar from '../NavBar'

import './index.css'

const apiStatusConstants = {
  initial: 'INITIAL',
  loading: 'LOADING',
  success: 'SUCCESS',
  failure: 'FAILURE',
}

const CategoryPlaylistItem = () => {
  const history = useHistory()
  const {id} = useParams()
  const [playlistData, setPlaylistData] = useState(null)
  const [apiStatus, setApiStatus] = useState(apiStatusConstants.initial)

  const getPlaylistDetails = useCallback(async () => {
    setApiStatus(apiStatusConstants.loading)
    try {
      const url = `https://apis2.ccbp.in/spotify-clone/category-playlists/${id}`
      const response = await fetch(url)
      if (response.ok) {
        const data = await response.json()
        console.log(data)
        const updatedData = data.playlists.items.map(each => ({
          name: each.name,
          id: each.id,
          imageUrl: each.images[0].url,
          trackCount: each.tracks.total,
        }))

        setPlaylistData(updatedData)
        setApiStatus(apiStatusConstants.success)
      } else {
        setApiStatus(apiStatusConstants.failure)
      }
    } catch {
      setApiStatus(apiStatusConstants.failure)
    }
  }, [id])

  useEffect(() => {
    getPlaylistDetails()
  }, [getPlaylistDetails])

  const renderLoadingView = () => (
    <div className="loading-container" data-testid="loader">
      <div className="loading-view">
        <img
          src="https://res.cloudinary.com/dd6dk11bq/image/upload/v1759648478/music_1_pkioih.png"
          alt="website logo"
          className="website-logo-loading"
        />
        <h1 className="loading-text">Loading...</h1>
      </div>
    </div>
  )

  const renderFailureView = () => (
    <div className="failure-container">
      <div className="failure-view">
        <img
          src="https://res.cloudinary.com/dd6dk11bq/image/upload/v1759728294/Icon_1_czbq5a.png"
          alt="failure view"
          className="icon"
        />
        <p className="failure-text">Something went wrong. Please try again</p>
        <button
          className="retry-button"
          type="button"
          onClick={getPlaylistDetails}
        >
          Try Again
        </button>
      </div>
    </div>
  )

  const renderSuccessView = () => (
    <div>
      <h1 className="playlist-head">Podcast</h1>
      <ul className="success-container">
        {playlistData.map(each => (
          <li key={each.id}>
            <Link
              to={`/playlist/${each.id}`}
              className="playlist-link-container"
            >
              <img
                src={each.imageUrl}
                alt="category"
                className="thumbnails-image"
              />
              <div className="playlist-mobile-view-data">
                <p className="playlist-name-mobile" title={each.name}>
                  {each.name}
                </p>
                <p className="tracks-count">{each.trackCount} Tracks</p>
              </div>
            </Link>
          </li>
        ))}
      </ul>
    </div>
  )

  const renderView = () => {
    switch (apiStatus) {
      case apiStatusConstants.loading:
        return renderLoadingView()
      case apiStatusConstants.success:
        return renderSuccessView()
      case apiStatusConstants.failure:
        return renderFailureView()
      default:
        return null
    }
  }

  return (
    <div className="playlist-container">
      <div className="navbar">
        <NavBar />
      </div>
      <div className="render-view-container">
        <button
          type="button"
          className="back"
          onClick={() => history.push('/')}
        >
          <IoMdArrowRoundBack style={{color: '#ffffff'}} />
          <p className="button-name">Back</p>
        </button>
        {renderView()}
      </div>
    </div>
  )
}

export default CategoryPlaylistItem
