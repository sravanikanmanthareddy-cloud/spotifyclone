import {useHistory, Link} from 'react-router-dom'
import {IoMdArrowRoundBack} from 'react-icons/io'
import './index.css'

const PageNotFound = () => {
  const history = useHistory()

  return (
    <div className="failure-container">
      <button type="button" className="back" onClick={() => history.push('/')}>
        <IoMdArrowRoundBack style={{color: '#ffffff'}} />
        <p className="button-name">Back</p>
      </button>
      <div className="failure-view">
        <img
          src="https://res.cloudinary.com/dd6dkllbq/image/upload/v1761027874/404_bbt9mr.png"
          alt="page not found"
          className="image"
        />
        <h1 className="text">PAGE NOT FOUND</h1>
        <Link to="/">
          <button type="button">Home Page</button>
        </Link>
      </div>
    </div>
  )
}

export default PageNotFound
