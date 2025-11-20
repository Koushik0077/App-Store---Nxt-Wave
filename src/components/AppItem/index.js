// Write your code here
import {Component} from 'react'

import './index.css'

class AppItem extends Component {
  render() {
    const {appName, imageUrl} = this.props
    return (
      <li className="app-item">
        <img className="img-item" src={imageUrl} alt={appName} />
        <p className="h1-align">{appName}</p>
      </li>
    )
  }
}
export default AppItem
