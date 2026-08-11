// Write your code here
import {Component} from 'react'
import './index.css'

class Logout extends Component {
  render() {
    const {onClickLogout} = this.props
    return (
      <button type="button" className="btn" onClick={onClickLogout}>
        Logout
      </button>
    )
  }
}

export default Logout
