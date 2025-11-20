// Write your code here
import {Component} from 'react'

import './index.css'

class TabItem extends Component {
  btnSelected = () => {
    const {selectedBtn, tabId} = this.props
    selectedBtn(tabId)
  }

  render() {
    const {isSelected, displayText} = this.props
    return (
      <li>
        <button
          className={`btn-align ${isSelected ? 'btn-selected' : ''}`}
          type="button"
          onClick={this.btnSelected}
        >
          {displayText}
        </button>
      </li>
    )
  }
}
export default TabItem
