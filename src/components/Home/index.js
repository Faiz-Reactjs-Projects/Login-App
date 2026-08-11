// Write your code here
import {Component} from 'react'
import './index.css'
import Message from '../Message'
import Login from '../Login'
import Logout from '../Logout'

class Home extends Component {
  state = {isLoggedIn: false}

  toggleState = () => {
    this.setState(prevState => ({isLoggedIn: !prevState.isLoggedIn}))
  }

  render() {
    const {isLoggedIn} = this.state

    return (
      <div className="main-container">
        <div className="inner-container">
          <Message isLoggedIn={isLoggedIn} />
          <div>
            {isLoggedIn ? (
              <Logout onClickLogout={this.toggleState} />
            ) : (
              <Login onClickLogIn={this.toggleState} />
            )}
          </div>
        </div>
      </div>
    )
  }
}

export default Home
