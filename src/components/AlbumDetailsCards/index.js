import {useParams, useHistory} from 'react-router-dom'
import {useEffect, useState, useRef, useCallback} from 'react'

import {FaPlay, FaPause} from 'react-icons/fa'
import {HiVolumeUp} from 'react-icons/hi'
import {IoMdArrowRoundBack} from 'react-icons/io'
import NavBar from '../NavBar'

import './index.css'

const apiStatusConstants = {
  initial: 'INITIAL',
  loading: 'LOADING',
  success: 'SUCCESS',
  failure: 'FAILURE',
}

const AlbumDetailsCards = () => {
  const history = useHistory()
  const {id} = useParams()
  const [playlistData, setPlaylistData] = useState(null)
  const [apiStatus, setApiStatus] = useState(apiStatusConstants.initial)
  const [activeSong, setActiveSong] = useState(null)
  const audioRef = useRef(null)
  const [isPlaying, setIsPlaying] = useState(true)
  const [currentTime, setCurrentTime] = useState(0)
  const [duration, setDuration] = useState(0)
  const [volume, setVolume] = useState(80)

  const handlePlayPause = () => {
    const audio = audioRef.current
    if (isPlaying) {
      audio.pause()
    } else {
      audio.play()
    }
    setIsPlaying(!isPlaying)
  }

  const formatTime = time => {
    if (Number.isNaN(time)) return '00:00'
    const minutes = Math.floor(time / 60)
    const seconds = Math.floor(time % 60)
    return `${String(minutes).padStart(2, '0')}:${String(seconds).padStart(
      2,
      '0',
    )}`
  }

  const handleTimeUpdate = () => {
    setCurrentTime(audioRef.current.currentTime)
  }

  const handleSeek = e => {
    const newTime = e.target.value
    audioRef.current.currentTime = newTime
    setCurrentTime(newTime)
  }

  const handleLoadedMetadata = () => {
    setDuration(audioRef.current.duration)
  }

  const handleVolumeChange = e => {
    const newVolume = e.target.value
    setVolume(newVolume)
    audioRef.current.volume = newVolume / 100
  }

  const getPlaylistDetails = useCallback(async () => {
    setApiStatus(apiStatusConstants.loading)
    try {
      const url = `https://apis2.ccbp.in/spotify-clone/album-details/${id}`
      const response = await fetch(url)
      if (response.ok) {
        const data = await response.json()
        console.log(data)
        const updatedData = {
          name: data.name,
          imageUrl: data.images[0].url,
          description: data.description,

          tracks: data.tracks.items.map(each => {
            const trackName = each.name
            let song = trackName
            let albumFromName = ''

            const match = trackName.match(/(.*?) \(From "(.*)"\)/)
            if (match) {
              song = match[1].trim()
              albumFromName = match[2].trim()
            }

            function getTimeAgo(dateString) {
              const addedDate = new Date(dateString)
              const now = new Date()
              const diffInMs = now - addedDate
              const diffInSeconds = Math.floor(diffInMs / 1000)
              const diffInMinutes = Math.floor(diffInSeconds / 60)
              const diffInHours = Math.floor(diffInMinutes / 60)
              const diffInDays = Math.floor(diffInHours / 24)
              const diffInMonths = Math.floor(diffInDays / 30)
              const diffInYears = Math.floor(diffInMonths / 12)

              if (diffInYears > 0) {
                return `${diffInYears} year${diffInYears > 1 ? 's' : ''} ago`
              }
              if (diffInMonths > 0) {
                return `${diffInMonths} month${diffInMonths > 1 ? 's' : ''} ago`
              }
              if (diffInDays > 0) {
                return `${diffInDays} day${diffInDays > 1 ? 's' : ''} ago`
              }
              if (diffInHours > 0) {
                return `${diffInHours} hour${diffInHours > 1 ? 's' : ''} ago`
              }
              if (diffInMinutes > 0) {
                return `${diffInMinutes} minute${
                  diffInMinutes > 1 ? 's' : ''
                } ago`
              }
              return 'Just now'
            }

            const durationMs = each.duration_ms
            const minutes = Math.floor(durationMs / 60000)
            const seconds = Math.floor((durationMs % 60000) / 1000)
            const formattedDuration = `${minutes}:${
              seconds < 10 ? '0' : ''
            }${seconds}`

            return {
              id: each.id,
              name: song,
              album: albumFromName || each.name,
              artist: each.artists.map(a => a.name),
              artists: each.artists.map(a => a.name).join(', '),
              addedAt: getTimeAgo(each.added_at),
              musicUrl: each.preview_url,
              duration: formattedDuration,
            }
          }),
        }

        console.log(updatedData)

        setPlaylistData(updatedData)
        setApiStatus('SUCCESS')
      } else {
        setApiStatus('FAILURE')
      }
    } catch {
      setApiStatus('FAILURE')
    }
  }, [id])

  useEffect(() => {
    getPlaylistDetails()
  }, [getPlaylistDetails])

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

  const renderFailureView = () => (
    <div className="failure-container">
      <div className="failure-view">
        <img
          src="https://res.cloudinary.com/dd6dkllbq/image/upload/v1759728294/Icon_1_czbq5a.png"
          alt="failure view"
          className="icon"
        />
        <p className="failure-text">Something went wrong. Please try again</p>
        <button
          className="retry-button"
          type="button"
          onClick={getPlaylistDetails}
        >
          Retry
        </button>
      </div>
    </div>
  )

  const renderSuccessView = () => (
    <div className="successView-container">
      <div className="top-container">
        <img
          src={playlistData.imageUrl}
          alt="featured playlist"
          width="230"
          style={{borderRadius: '10px'}}
        />
        <div className="playlist-content-container">
          <h2 className="heading">Editor&apos;s picks</h2>
          <h1 className="name">{playlistData.name}</h1>
          <p className="author">{playlistData.description}</p>
        </div>
      </div>
      <div className="tracklist-container">
        <div className="tracklist-header">
          <span> </span>
          <span>Track</span>
          <span>Album</span>
          <span>Time</span>
          <span>Artists</span>
          <span>Added</span>
        </div>

        <ul className="tracklist-body">
          {playlistData.tracks.map((track, index) => (
            <li
              key={track.id}
              className="track-row"
              onClick={() => setActiveSong(track)}
            >
              <span className="span-1">{index + 1}</span>
              <div className="track-data-mobile">
                <span className="track-name">{track.name}</span>
                <span className="track-name-data">
                  Late Sri Tanguturi Surya Kumari
                </span>
              </div>
              <span className="span-1">{track.album}</span>
              <div className="track-duration">
                <span>{track.duration}</span>
              </div>
              <span className="span-1">{track.artist}</span>
              <span className="span-1">{track.addedAt}</span>
            </li>
          ))}
        </ul>
      </div>
      <hr />
      {activeSong && (
        <footer className="footer">
          <div className="footer-left">
            <img
              src={playlistData.imageUrl}
              alt="featured playlist"
              className="selectedSong"
            />
            <div>
              <p className="song-name">{activeSong.name}</p>
              <p className="singers">{activeSong.artists}</p>
            </div>
          </div>

          <div className="audio-container">
            <button
              type="button"
              className="play-button"
              onClick={handlePlayPause}
            >
              {isPlaying ? <FaPause /> : <FaPlay />}
            </button>
            <span className="time-display">{formatTime(currentTime)}</span>
            <input
              type="range"
              min="0"
              max={duration}
              value={currentTime}
              onChange={handleSeek}
              className="progress-bar"
            />

            <audio
              ref={audioRef}
              src={activeSong.musicUrl}
              onTimeUpdate={handleTimeUpdate}
              onLoadedMetadata={handleLoadedMetadata}
              autoPlay
              controls
            >
              <track kind="captions" src="" label="English captions" />
            </audio>
          </div>
          <div className="footer-right">
            <HiVolumeUp className="volume-icon" />
            <input
              type="range"
              min="0"
              max="100"
              value={volume}
              onChange={handleVolumeChange}
              className="volume-slider"
            />
          </div>
        </footer>
      )}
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

export default AlbumDetailsCards
