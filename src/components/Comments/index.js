import {Component} from 'react'
import {v4 as uuidv4} from 'uuid'
import CommentItem from '../CommentItem'
import './index.css'

const initialContainerBackgroundClassNames = [
  'amber',
  'blue',
  'orange',
  'emerald',
  'teal',
  'red',
  'light-blue',
]

class Comments extends Component {
  state = {name: '', text: '', commentList: []}

  deleteComment = id => {
    const {commentList} = this.state
    this.setState({commentList: commentList.filter(each => each.id !== id)})
  }

  toggleLike = id => {
    this.setState(prevState => ({
      commentList: prevState.commentList.map(each => {
        if (id === each.id) {
          return {...each, isLiked: !each.isLiked}
        }
        return each
      }),
    }))
  }

  commentList = () => {
    const {commentList} = this.state
    return commentList.map(each => (
      <CommentItem
        details={each}
        key={each.id}
        toggleLike={this.toggleLike}
        deleteComment={this.deleteComment}
      />
    ))
  }

  addComment = event => {
    event.preventDefault()
    const {name, text} = this.state
    const initialbgcolorClass = `initial-container ${
      initialContainerBackgroundClassNames[
        Math.ceil(
          Math.random() * initialContainerBackgroundClassNames.length - 1,
        )
      ]
    }`
    const newComment = {
      id: uuidv4(),
      name,
      text,
      isLiked: false,
      initialclassName: initialbgcolorClass,
    }
    this.setState(prevState => ({
      commentList: [...prevState.commentList, newComment],
      name: '',
      text: '',
    }))
  }

  addName = event => {
    this.setState({name: event.target.value})
  }

  addtext = event => {
    this.setState({text: event.target.value})
  }

  render() {
    const {name, text, commentList} = this.state
    return (
      <div className="container">
        <h1 className="heading">Comments</h1>
        <div className="comment-container">
          <div className="image-container">
            <img
              src="https://assets.ccbp.in/frontend/react-js/comments-app/comments-img.png"
              alt="comments"
              className="comments-image"
            />
          </div>
          <form className="text-container" onSubmit={this.addComment}>
            <p className="topic">Say something about 4.0 Technologies</p>
            <input
              type="text"
              className="name"
              placeholder="Your Name"
              value={name}
              onChange={this.addName}
            />
            <textarea
              placeholder="Your Comment"
              rows="10"
              cols="30"
              className="comment-area"
              onChange={this.addtext}
              value={text}
            ></textarea>
            <button type="submit" className="button">
              Add Comment
            </button>
          </form>
        </div>
        <hr className="separator" />
        <div className="comments-box">
          <div className="total">{commentList.length}</div>
          <p className="comments-heading">Comments</p>
        </div>
        <ul className="comments-section">{this.commentList()}</ul>
      </div>
    )
  }
}
export default Comments
