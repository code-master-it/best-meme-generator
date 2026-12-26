import React, { Component } from 'react';

class Meme extends Component {
  canvas = React.createRef();
  image = null;
  imageSource = null;

  componentDidMount () {
    this.loadImage(this.props.url);
  }

  componentDidUpdate (previousProps) {
    if (previousProps.url !== this.props.url) {
      this.loadImage(this.props.url);
    } else {
      this.draw();
    }
  }

  loadImage = (url) => {
    if (!url || url === this.imageSource) return;

    this.imageSource = url;
    const img = new window.Image();
    img.onload = () => {
      this.image = img;
      this.draw();
    };
    img.onerror = () => {
      this.image = null;
    };
    img.crossOrigin = 'anonymous';
    img.src = url;
  }

  draw = () => {
    const canvas = this.canvas.current;
    const img = this.image;
    if (!canvas || !img || !img.naturalWidth) return;

    const ctx = canvas.getContext('2d');
    canvas.width = 500;
    canvas.height = 600;

    ctx.clearRect(0, 0, canvas.width, canvas.height);
    const scale = Math.max(canvas.width / img.naturalWidth, canvas.height / img.naturalHeight);
    const width = img.naturalWidth * scale;
    const height = img.naturalHeight * scale;
    ctx.drawImage(img, (canvas.width - width) / 2, (canvas.height - height) / 2, width, height);

    ctx.fillStyle = '#fff';
    ctx.strokeStyle = '#4e2ca8';
    ctx.lineJoin = 'round';

    const drawText = (text, y, sizePercent, baseline) => {
      const fontSize = Math.max(18, (sizePercent / 100) * canvas.width);
      ctx.font = `900 ${fontSize}px Impact, Arial Black, sans-serif`;
      ctx.textAlign = 'center';
      ctx.textBaseline = baseline;
      ctx.lineWidth = Math.max(4, fontSize * 0.09);
      const maxWidth = canvas.width - 36;
      ctx.strokeText(text.toUpperCase(), canvas.width / 2, y, maxWidth);
      ctx.fillText(text.toUpperCase(), canvas.width / 2, y, maxWidth);
    };

    drawText(this.props.textTop, 48, this.props.textSizeTop, 'top');
    drawText(this.props.textBottom, canvas.height - 38, this.props.textSizeBottom, 'bottom');
  }

  render () {
    const { text } = this.props;
    return (
      <div className="meme-preview">
        <div className="preview-topbar">
          <span>{text.preview}</span>
          <span className="live-pill"><i></i> {text.livePreview}</span>
        </div>
        <canvas ref={this.canvas} className="meme-canvas" aria-label={text.canvasLabel} />
      </div>
    );
  }
}

export default Meme;
