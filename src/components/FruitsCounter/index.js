// Write your code here
import {Component} from 'react'
import './index.css'

class FruitsCounter extends Component {
  state = {count1: 0, count2: 0}

  onEatMangoIncrement = () => {
    this.setState(prevState => {
      return {count1: prevState.count1 + 1}
    })
  }

  onEatBananaIncrement = () => {
    this.setState(prevState => {
      return {count2: prevState.count2 + 1}
    })
  }

  render() {
    const {count1, count2} = this.state
    return (
      <div className="bg-container">
        <div className="FruitsCounter-card-container">
          <h1 className="heading">
            Bob ate {count1} mangoes {count2} bananas
          </h1>
          <div className="Fruits-container">
            <img
              src="https://assets.ccbp.in/frontend/react-js/mango-img.png"
              className="Fruits-image"
              alt="mango"
            />
            <button className="button" onClick={this.onEatMangoIncrement}>
              Eat Mango
            </button>

            <img
              src="https://assets.ccbp.in/frontend/react-js/banana-img.png"
              className="Fruits-image"
              alt="banana"
            />
            <button className="button" onClick={this.onEatBananaIncrement}>
              Eat Banana
            </button>
          </div>
        </div>
      </div>
    )
  }
}

export default FruitsCounter

/*
  git config --global user.email naikc8468@gmail.com
    git config --global user.name Chetannaik-9535
     git remote add origin https://github.com/Chetannaik-9535/Fruits-Counter.git
*/