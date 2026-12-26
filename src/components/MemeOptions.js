import React, { Component } from 'react';
import Slider from '@material-ui/core/Slider';
import { FaDownload, FaUpload, FaFont } from 'react-icons/fa';
import { AiOutlinePicture, AiOutlineFontSize } from 'react-icons/ai';

class MemeOptions extends Component {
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

  render () {
    return (
      <aside className="control-panel">
        <div className="panel-heading">
          <span>PERSONALIZE</span>
        </div>

        <div className="control-section">
          <label className="control-label" htmlFor="imgFile">
            <AiOutlinePicture /> <span>Imagem</span>
          </label>
          <div className="image-actions">
            <label className="upload-button" htmlFor="imgFile">
              <FaUpload /> <span>Enviar arquivo</span>
            </label>
            <input id="imgFile" className="file-input" type="file" accept="image/*" onChange={this.changeImageFromLocalDisk} />
          </div>
          <label className="sr-only" htmlFor="imgURL">Link da imagem</label>
          <input id="imgURL" className="text-field url-field" type="text" placeholder="Ou cole o link da imagem"
            onChange={(e) => this.props.changeImage(e.target.value)}
          />
        </div>

        <div className="control-section">
          <label className="control-label"><FaFont /> <span>Seu texto</span></label>
          <input id="textTop" className="text-field" type="text" placeholder="Texto de cima"
            onChange={(e) => this.props.changeTextTop(e.target.value)}
          />
          <input id="textBottom" className="text-field" type="text" placeholder="Texto de baixo"
            onChange={(e) => this.props.changeTextBottom(e.target.value)}
          />
        </div>

        <div className="control-section size-section">
          <div className="control-label"><AiOutlineFontSize /> <span>Tamanho do texto</span></div>
          <div className="slider-row">
            <label htmlFor="text-size-top">Superior</label>
            <Slider id="text-size-top" value={this.props.textSizeTop}
              onChange={this.props.changeSizeTextTop}
              aria-label="Tamanho do texto superior"
              valueLabelDisplay="auto" max={30} min={2}
            />
          </div>
          <div className="slider-row">
            <label htmlFor="text-size-bottom">Inferior</label>
            <Slider id="text-size-bottom" value={this.props.textSizeBottom}
              onChange={this.props.changeSizeTextBottom}
              aria-label="Tamanho do texto inferior"
              valueLabelDisplay="auto" max={30} min={2}
            />
          </div>
        </div>

        <button className="download-button" type="button" onClick={this.downloadMeme}>
          <FaDownload /> <span>Baixar meme</span>
        </button>
      </aside>
    );
  }
}

export default MemeOptions;
