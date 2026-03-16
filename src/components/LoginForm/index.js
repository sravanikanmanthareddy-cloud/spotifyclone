import {Component} from 'react'
import Cookies from 'js-cookie'
import {Redirect} from 'react-router-dom'

import './index.css'

class LoginForm extends Component {
  state = {
    userName: '',
    password: '',
    showErrorMsg: false,
    errorMsg: '',
  }

  getUserName = event => {
    this.setState({userName: event.target.value})
  }

  getPassword = event => {
    this.setState({password: event.target.value})
  }

  onSubmitSuccess = jwtToken => {
    const {history} = this.props

    Cookies.set('jwt_token', jwtToken, {
      expires: 30,
      path: '/',
    })
    history.replace('/')
  }

  onSubmitFailure = errorMsg => {
    this.setState({showErrorMsg: true, errorMsg})
  }

  submitForm = async event => {
    event.preventDefault()
    const {userName, password} = this.state
    const userDetails = {username: userName, password}
    const url = 'https://apis.ccbp.in/login'
    const options = {
      method: 'POST',
      body: JSON.stringify(userDetails),
    }
    const response = await fetch(url, options)
    const data = await response.json()
    if (response.ok === true) {
      this.onSubmitSuccess(data.jwt_token)
    } else {
      this.onSubmitFailure(data.error_msg)
    }
  }

  render() {
    const {userName, password, showErrorMsg, errorMsg} = this.state
    const jwtToken = Cookies.get('jwt_token')
    if (jwtToken !== undefined) {
      return <Redirect to="/" />
    }

    return (
      <div className="login-form-container">
        <div className="form-box-container">
          <div className="logo-head-container">
            <img
              src="https://res.cloudinary.com/dd6dkllbq/image/upload/v1739648478/music_1_pkioih.png"
              alt="login website logo"
              className="website-logo"
            />
            <h1 className="spotify-headline">Spotify Remix</h1>
          </div>
          <form className="form-container" onSubmit={this.submitForm}>
            <div className="form-text-container">
              <div className="input-container">
                <label htmlFor="userName" className="labels">
                  USERNAME
                </label>
                <input
                  type="text"
                  id="userName"
                  className="input-box"
                  onChange={this.getUserName}
                  value={userName}
                />
              </div>
              <div className="input-container">
                <label htmlFor="password" className="labels">
                  PASSWORD
                </label>
                <input
                  type="password"
                  id="password"
                  className="input-box"
                  onChange={this.getPassword}
                  value={password}
                />
              </div>
            </div>
            <div className="button-container">
              <button className="login-button" type="submit">
                Login
              </button>
              {showErrorMsg && <p className="error-message">*{errorMsg}</p>}
            </div>
          </form>
        </div>
      </div>
    )
  }
}

export default LoginForm
