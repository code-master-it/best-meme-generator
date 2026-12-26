import React, { Component } from 'react';
import Slider from '@material-ui/core/Slider';
import { FaDownload, FaUpload, FaFont, FaShareAlt } from 'react-icons/fa';
import { AiOutlinePicture, AiOutlineFontSize } from 'react-icons/ai';

class MemeOptions extends Component {
  state = { shareMessage: null };

  changeImageFromLocalDisk = (e) => {
    if (e.target.files && e.target.files[0]) {
      this.props.changeImage(URL.createObjectURL(e.target.files[0]));
    }
  }

  downloadMeme = () => {
    const canvas = document.querySelector('.meme-canvas');
    if (!canvas) return;

    canvas.toBlob((blob) => {
      if (!blob) return;
      const link = document.createElement('a');
      link.download = 'best-meme.png';
      link.href = URL.createObjectURL(blob);
      link.click();
      URL.revokeObjectURL(link.href);
    }, 'image/png');
  }

  shareMeme = async () => {
    this.setState({ shareMessage: null });

    if (!navigator.share || !navigator.canShare || typeof File === 'undefined') {
      this.setState({ shareMessage: 'shareUnsupported' });
      return;
    }

    try {
      const canvas = document.querySelector('.meme-canvas');
      if (!canvas) throw new Error('Canvas unavailable');

      // Keep encoding synchronous so the native share dialog retains the user gesture.
      const dataUrl = canvas.toDataURL('image/png');
      const bytes = atob(dataUrl.split(',')[1]);
      const image = new Uint8Array(bytes.length);
      for (let i = 0; i < bytes.length; i += 1) image[i] = bytes.charCodeAt(i);
      const file = new File([image], 'best-meme.png', { type: 'image/png' });
      const shareData = { files: [file] };

      if (!navigator.canShare(shareData)) {
        this.setState({ shareMessage: 'shareUnsupported' });
        return;
      }

      await navigator.share(shareData);
    } catch (error) {
      if (error.name !== 'AbortError') this.setState({ shareMessage: 'shareError' });
    }
  }

  render () {
    const { text } = this.props;
    return (
      <aside className="control-panel">
        <div className="panel-heading">
          <span>{text.customize}</span>
        </div>

        <div className="control-section">
          <label className="control-label" htmlFor="imgFile">
            <AiOutlinePicture /> <span>{text.image}</span>
          </label>
          <div className="image-actions">
            <label className="upload-button" htmlFor="imgFile">
              <FaUpload /> <span>{text.upload}</span>
            </label>
            <input id="imgFile" className="file-input" type="file" accept="image/*" onChange={this.changeImageFromLocalDisk} />
          </div>
          <label className="sr-only" htmlFor="imgURL">{text.imageLink}</label>
          <input id="imgURL" className="text-field url-field" type="text" placeholder={text.imagePlaceholder}
            onChange={(e) => this.props.changeImage(e.target.value)}
          />
        </div>

        <div className="control-section">
          <div className="control-label"><FaFont /> <span>{text.yourText}</span></div>
          <label className="sr-only" htmlFor="textTop">{text.topText}</label>
          <input id="textTop" className="text-field" type="text" placeholder={text.topText}
            onChange={(e) => this.props.changeTextTop(e.target.value)}
          />
          <label className="sr-only" htmlFor="textBottom">{text.bottomText}</label>
          <input id="textBottom" className="text-field" type="text" placeholder={text.bottomText}
            onChange={(e) => this.props.changeTextBottom(e.target.value)}
          />
        </div>

        <div className="control-section size-section">
          <div className="control-label"><AiOutlineFontSize /> <span>{text.textSize}</span></div>
          <div className="slider-row">
            <label htmlFor="text-size-top">{text.top}</label>
            <Slider id="text-size-top" value={this.props.textSizeTop}
              onChange={this.props.changeSizeTextTop}
              aria-label={text.topSize}
              valueLabelDisplay="auto" max={30} min={2}
            />
          </div>
          <div className="slider-row">
            <label htmlFor="text-size-bottom">{text.bottom}</label>
            <Slider id="text-size-bottom" value={this.props.textSizeBottom}
              onChange={this.props.changeSizeTextBottom}
              aria-label={text.bottomSize}
              valueLabelDisplay="auto" max={30} min={2}
            />
          </div>
        </div>

        <button className="download-button" type="button" onClick={this.downloadMeme}>
          <FaDownload /> <span>{text.download}</span>
        </button>
        <button className="share-button" type="button" onClick={this.shareMeme}>
          <FaShareAlt /> <span>{text.share}</span>
        </button>
        {this.state.shareMessage && (
          <p className="share-message" role="status">{text[this.state.shareMessage]}</p>
        )}
      </aside>
    );
  }
}

export default MemeOptions;
