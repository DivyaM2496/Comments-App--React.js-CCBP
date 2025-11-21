import {formatDistanceToNow} from 'date-fns'
import './index.css'

const CommentItem = props => {
  const {details, toggleLike, deleteComment} = props
  const {id, name, text, isLiked, initialclassName} = details
  const initial = name.slice(0, 1)
  const time = formatDistanceToNow(new Date())
  const textClassName = isLiked ? 'like active' : 'like'
  const likedUrl = isLiked
    ? 'https://assets.ccbp.in/frontend/react-js/comments-app/liked-img.png'
    : 'https://assets.ccbp.in/frontend/react-js/comments-app/like-img.png'
  const initialClass = `initial-box ${initialclassName}`
  const clickLike = () => {
    toggleLike(id)
  }
  const clickDelete = () => {
    deleteComment(id)
  }
  return (
    <li className="comment-box-container">
      <div className="comment-box-heading">
        <div className={initialClass}>
          <p className="initial">{initial}</p>
        </div>
        <p className="comment-name">{name}</p>
        <p className="time">{time}</p>
      </div>
      <div className="comment-box-text">
        <p className="text-note">{text}</p>
      </div>
      <div className="like-container">
        <div className="like-cont">
          <img src={likedUrl} alt="like" className="like-icon" />
          <button type="button" onClick={clickLike} className={textClassName}>
            Like
          </button>
        </div>
        <button
          type="button"
          className="like"
          onClick={clickDelete}
          data-testid="delete"
        >
          <img
            src="https://assets.ccbp.in/frontend/react-js/comments-app/delete-img.png"
            alt="delete"
            className="delete-icon"
          />
        </button>
      </div>
      <hr className="separator" />
    </li>
  )
}
export default CommentItem
