// Write your code here

import {Component} from 'react'
import './index.css'

class Login extends Component {
  render() {
    const {onClickLogIn} = this.props
    return (
      <button type="button" className="btn" onClick={onClickLogIn}>
        Login
      </button>
    )
  }
}

export default Login
