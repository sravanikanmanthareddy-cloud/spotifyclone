import {Link} from 'react-router-dom'
import './index.css'

const apiStatusConstants = {
  initial: 'INITIAL',
  loading: 'LOADING',
  success: 'SUCCESS',
  failure: 'FAILURE',
}

const PlaylistDetails = props => {
  const {apiStatus, featuredPlaylist, onRetry} = props

  const renderFailureView = () => (
    <div className="failure-container">
      <div className="failure-view">
        <img
          src="https://res.cloudinary.com/dd6dkllbq/image/upload/v1759728294/Icon_1_czbq5a.png"
          alt="failure view"
          className="icon"
        />
        <button className="retry-button" type="button" onClick={onRetry}>
          Try Again
        </button>
        <p className="failure-text">Something went wrong. Please try again</p>
      </div>
    </div>
  )

  const renderSuccessView = () => (
    <ul className="success-container">
      {featuredPlaylist.map(each => (
        <li key={each.id} className="playlist-item">
          <Link to={`/playlist/${each.id}`} className="playlist-link">
            <img
              className="thumbnail-image"
              src={each.imageUrl}
              alt="featured playlist"
            />
            <p className="playlist-name" title={each.name}>
              {each.name}
            </p>
          </Link>
        </li>
      ))}
    </ul>
  )

  const renderLoadingView = () => (
    <div className="loading-container" data-testid="loader">
      <div className="loading-view">
        <img
          src="https://res.cloudinary.com/dd6dkllbq/image/upload/v1759648478/music_1_pkioih.png"
          alt="website logo"
          className="website-logo-loading"
        />
        <h1 className="loading-text">Loading...</h1>
      </div>
    </div>
  )

  const renderView = () => {
    switch (apiStatus) {
      case apiStatusConstants.success:
        return renderSuccessView()
      case apiStatusConstants.failure:
        return renderFailureView()
      case apiStatusConstants.loading:
        return renderLoadingView()
      default:
        return null
    }
  }

  return <div className="playlist-container">{renderView()}</div>
}

export default PlaylistDetails
