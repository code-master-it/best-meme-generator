import React, { Component } from 'react'
import Meme from './Meme'
import MemeOptions from './MemeOptions'

class MemeGenerator extends Component {
  state = {
    textTop: 'please',
    textBottom: 'go on',
    textSizeTop: 10,
    textSizeBottom: 10,
    url: 'https://vignette.wikia.nocookie.net/meme/images/5/58/Willy_Wonka.jpg/revision/latest/top-crop/width/360/height/450?cb=20170214023325&path-prefix=pt-br'
  }

  changeSizeTextTop = (event, newValue) => {
    this.setState({ textSizeTop: newValue });
  }

  changeSizeTextBottom = (event, newValue) => {
    this.setState({ textSizeBottom: newValue });
  }

  changeTextTop = (text) => {
    this.setState({ textTop: text });
  }

  changeTextBottom = (text) => {
    this.setState({ textBottom: text });
  }

  changeImage = (link) => {
    if (link) this.setState({ url: link });
  }

  render () {
    return (
      <div className="meme-maker-shell">
        <Meme
          text={this.props.text}
          url={this.state.url}
          textTop={this.state.textTop}
          textBottom={this.state.textBottom}
          textSizeTop={this.state.textSizeTop}
          textSizeBottom={this.state.textSizeBottom}
        />
        <MemeOptions
          text={this.props.text}
          changeTextTop={this.changeTextTop}
          changeTextBottom={this.changeTextBottom}
          changeImage={this.changeImage}
          changeSizeTextTop={this.changeSizeTextTop}
          changeSizeTextBottom={this.changeSizeTextBottom}
          textSizeTop={this.state.textSizeTop}
          textSizeBottom={this.state.textSizeBottom}
        />
      </div>
    );
  }
}

export default MemeGenerator;
