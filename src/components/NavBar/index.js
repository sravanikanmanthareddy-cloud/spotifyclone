import {useHistory} from 'react-router-dom'
import Cookies from 'js-cookie'
import './index.css'

const NavBar = () => {
  const history = useHistory()

  const onClickLogout = () => {
    Cookies.remove('jwt_token')
    history.replace('/login')
  }

  return (
    <nav className="sidebar">
      <div>
        <img
          src="https://res.cloudinary.com/dd6dkllbq/image/upload/v1759648478/music_1_pkioih.png"
          alt="website logo"
          className="website-logo"
        />
      </div>

      <div className="logout-container">
        <button
          className="logout logout-text"
          type="button"
          onClick={onClickLogout}
        >
          <img
            src="https://res.cloudinary.com/dd6dkllbq/image/upload/v1759728960/log-out-04_unepcx.png"
            alt="logout"
            className="logout-button"
          />
          <br />
          Logout
        </button>
      </div>
    </nav>
  )
}

export default NavBar
