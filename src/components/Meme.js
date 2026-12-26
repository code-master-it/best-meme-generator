import React, { Component } from 'react';

class Meme extends Component {
  canvas = React.createRef();
  image = null;
  imageSource = null;
  drag = null;
  state = {
    top: { x: 250, y: 48 },
    bottom: { x: 250, y: 562 },
  };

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

    const drawText = (text, position, sizePercent, baseline) => {
      const fontSize = Math.max(18, (sizePercent / 100) * canvas.width);
      ctx.font = `900 ${fontSize}px Impact, Arial Black, sans-serif`;
      ctx.textAlign = 'center';
      ctx.textBaseline = baseline;
      ctx.lineWidth = Math.max(4, fontSize * 0.09);
      const maxWidth = canvas.width - 36;
      ctx.strokeText(text.toUpperCase(), position.x, position.y, maxWidth);
      ctx.fillText(text.toUpperCase(), position.x, position.y, maxWidth);
    };

    drawText(this.props.textTop, this.state.top, this.props.textSizeTop, 'top');
    drawText(this.props.textBottom, this.state.bottom, this.props.textSizeBottom, 'bottom');
  }

  canvasPoint = (event) => {
    const canvas = this.canvas.current;
    const rect = canvas.getBoundingClientRect();
    if (!rect.width || !rect.height) return null;
    return {
      x: (event.clientX - rect.left) * canvas.width / rect.width,
      y: (event.clientY - rect.top) * canvas.height / rect.height,
    };
  }

  textAt = (point) => {
    const canvas = this.canvas.current;
    if (!point || !this.image || !this.image.naturalWidth) return null;
    const ctx = canvas.getContext('2d');
    // The bottom caption is drawn last, so it wins when the captions overlap.
    return ['bottom', 'top'].find((name) => {
      const text = name === 'top' ? this.props.textTop : this.props.textBottom;
      if (!text.trim()) return false;
      const size = name === 'top' ? this.props.textSizeTop : this.props.textSizeBottom;
      const fontSize = Math.max(18, (size / 100) * canvas.width);
      ctx.font = `900 ${fontSize}px Impact, Arial Black, sans-serif`;
      const width = Math.min(ctx.measureText(text.toUpperCase()).width, canvas.width - 36);
      const { x, y } = this.state[name];
      const top = name === 'top' ? y : y - fontSize;
      const padding = 8;
      return point.x >= x - width / 2 - padding && point.x <= x + width / 2 + padding &&
        point.y >= top - padding && point.y <= top + fontSize + padding;
    }) || null;
  }

  handlePointerDown = (event) => {
    if (this.drag || (event.pointerType === 'mouse' && event.button !== 0)) return;
    const point = this.canvasPoint(event);
    const name = this.textAt(point);
    if (!name) return;
    event.preventDefault();
    this.drag = {
      name,
      pointerId: event.pointerId,
      offsetX: point.x - this.state[name].x,
      offsetY: point.y - this.state[name].y,
    };
    if (event.currentTarget.setPointerCapture) event.currentTarget.setPointerCapture(event.pointerId);
    event.currentTarget.style.cursor = 'grabbing';
  }

  handlePointerMove = (event) => {
    const point = this.canvasPoint(event);
    if (!point) return;
    if (!this.drag) {
      event.currentTarget.style.cursor = this.textAt(point) ? 'grab' : '';
      return;
    }
    if (event.pointerId !== this.drag.pointerId) return;
    event.preventDefault();
    const { name, offsetX, offsetY } = this.drag;
    const canvas = this.canvas.current;
    this.setState({
      [name]: {
        x: Math.max(0, Math.min(canvas.width, point.x - offsetX)),
        y: Math.max(0, Math.min(canvas.height, point.y - offsetY)),
      },
    });
  }

  handlePointerEnd = (event) => {
    if (!this.drag || event.pointerId !== this.drag.pointerId) return;
    this.drag = null;
    if (event.currentTarget.hasPointerCapture && event.currentTarget.hasPointerCapture(event.pointerId)) {
      event.currentTarget.releasePointerCapture(event.pointerId);
    }
    event.currentTarget.style.cursor = '';
  }

  render () {
    const { text } = this.props;
    return (
      <div className="meme-preview">
        <div className="preview-topbar">
          <span>{text.preview}</span>
          <span className="live-pill"><i></i> {text.livePreview}</span>
        </div>
        <canvas
          ref={this.canvas}
          className="meme-canvas"
          width="500"
          height="600"
          aria-label={text.canvasLabel}
          aria-describedby="meme-drag-hint"
          onPointerDown={this.handlePointerDown}
          onPointerMove={this.handlePointerMove}
          onPointerUp={this.handlePointerEnd}
          onPointerCancel={this.handlePointerEnd}
          onLostPointerCapture={this.handlePointerEnd}
        />
        <p id="meme-drag-hint" className="meme-drag-hint">{text.dragHint}</p>
      </div>
    );
  }
}

export default Meme;
