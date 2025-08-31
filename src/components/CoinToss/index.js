// Write your code here

import {Component} from 'react'

import './index.css'

const HEADS_URL = 'https://assets.ccbp.in/frontend/react-js/heads-img.png'
const TAILS_URL = 'https://assets.ccbp.in/frontend/react-js/tails-img.png'

class CoinToss extends Component {
  state = {tossResultsImage: HEADS_URL, HeadsCount: 0, TailsCount: 0}

  onClickTossCoin = () => {
    const {HeadsCount, TailsCount} = this.state
    const toss = Math.floor(Math.random() * 2)
    let tossImage = ''
    let latestHeadsCount = HeadsCount
    let latestTailsCount = TailsCount

    if (toss === 0) {
      tossImage = HEADS_URL
      latestHeadsCount += 1
    } else {
      tossImage = TAILS_URL
      latestTailsCount += 1
    }

    this.setState({
      tossResultsImage: tossImage,
      HeadsCount: latestHeadsCount,
      TailsCount: latestTailsCount,
    })
  }

  render() {
    const {tossResultsImage, HeadsCount, TailsCount} = this.state
    const totalCount = HeadsCount + TailsCount
    return (
      <div className="app-conatiner">
        <div className="card-container">
          <h1 className="heading"> Coin Toss Game </h1>
          <p className="text"> Heads (or) Tails </p>
          <img
            src={tossResultsImage}
            alt="toss result"
            className="toss-result-img"
          />
          <button
            className="button"
            type="button"
            onClick={this.onClickTossCoin}
          >
            Toss Coin
          </button>
          <div className="counter-container">
            <p className="count">Total: {totalCount}</p>
            <p className="count">Heads: {HeadsCount}</p>
            <p className="count">Tails: {TailsCount}</p>
          </div>
        </div>
      </div>
    )
  }
}

export default CoinToss
