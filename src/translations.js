export const languages = [
  { code: 'pt-BR', flag: '🇧🇷', name: 'Português (Brasil)' },
  { code: 'en-US', flag: '🇺🇸', name: 'English (United States)' },
  { code: 'es-ES', flag: '🇪🇸', name: 'Español (España)' },
];

export const languageStorageKey = 'bmg-language';

export function getSavedLanguage() {
  try {
    const saved = window.localStorage.getItem(languageStorageKey);
    return languages.some(({ code }) => code === saved) ? saved : 'pt-BR';
  } catch {
    return 'pt-BR';
  }
}

export const translations = {
  'pt-BR': {
    seoTitle: 'Gerador de Memes Online | Best Meme Generator',
    description: 'Crie memes personalizados online: envie uma imagem, adicione textos, ajuste a posição e baixe ou compartilhe seu meme.',
    navigation: 'Navegação principal', home: 'início', language: 'Escolher idioma',
    maker: 'Criador', howItWorks: 'Como funciona',
    eyebrow: 'MEMES QUE GANHAM O GRUPO', headline: 'A SUA IDEIA', headlineAccent: 'VIRA MEME',
    heroDescription: 'Escolha uma imagem, escreva o que estiver pensando e transforme em conteúdo compartilhável em segundos.',
    start: 'Começar agora', features: 'Recursos',
    ticker: ['CARREGUE UMA FOTO', 'ADICIONE TEXTO', 'ESCOLHA O TAMANHO', 'BAIXE E COMPARTILHE'],
    stepsEyebrow: 'TRÊS PASSOS. ZERO DIFICULDADES.', stepsTitle: 'Do pensamento ao meme.',
    steps: [
      { title: 'Escolha a imagem', description: 'Use uma foto local ou cole o endereço de uma imagem.' },
      { title: 'Escreva a piada', description: 'Coloque suas frases no topo e na parte inferior.' },
      { title: 'Baixe o resultado', description: 'Ajuste o tamanho do texto e salve sua criação.' },
    ],
    footer: 'Best Meme Generator é um projeto de código aberto criado para ser uma forma rápida e fácil de criar seus próprios memes personalizados.',
    footerTagline: 'Suas ideias, em formato de meme. Crie, baixe e compartilhe em segundos.',
    footerCreate: 'Crie memes', footerLegal: 'Legal', privacy: 'Política de Privacidade', terms: 'Termos de Uso',
    copyright: 'Todos os direitos reservados.', legalEyebrow: 'INFORMAÇÕES IMPORTANTES',
    preview: 'PRÉ-VISUALIZAÇÃO', livePreview: 'PRÉVIA EM TEMPO REAL', canvasLabel: 'Pré-visualização do seu meme',
    dragHint: 'Arraste os textos para posicioná-los na imagem.',
    customize: 'PERSONALIZE', image: 'Imagem', upload: 'Enviar arquivo', imageLink: 'Link da imagem',
    imagePlaceholder: 'Ou cole o link da imagem', yourText: 'Seu texto', topText: 'Texto de cima', bottomText: 'Texto de baixo',
    textSize: 'Tamanho do texto', top: 'Superior', bottom: 'Inferior',
    topSize: 'Tamanho do texto superior', bottomSize: 'Tamanho do texto inferior', download: 'Baixar meme',
    share: 'Compartilhar meme',
    shareUnsupported: 'Seu navegador não permite compartilhar imagens diretamente. Baixe o meme e envie-o pela rede social desejada.',
    shareError: 'Não foi possível compartilhar o meme. Tente novamente ou baixe a imagem para enviá-la.',
  },
  'en-US': {
    seoTitle: 'Online Meme Generator | Best Meme Generator',
    description: 'Create custom memes online: upload an image, add and position captions, then download or share your meme.',
    navigation: 'Main navigation', home: 'home', language: 'Choose language',
    maker: 'Creator', howItWorks: 'How it works',
    eyebrow: 'MEMES THAT WIN THE GROUP CHAT', headline: 'YOUR IDEA', headlineAccent: 'BECOMES A MEME',
    heroDescription: 'Choose an image, write what’s on your mind, and turn it into shareable content in seconds.',
    start: 'Start creating', features: 'Features',
    ticker: ['UPLOAD A PHOTO', 'ADD TEXT', 'CHOOSE THE SIZE', 'DOWNLOAD AND SHARE'],
    stepsEyebrow: 'THREE STEPS. ZERO HASSLE.', stepsTitle: 'From thought to meme.',
    steps: [
      { title: 'Choose an image', description: 'Use a photo from your device or paste an image URL.' },
      { title: 'Write the joke', description: 'Add your captions at the top and bottom.' },
      { title: 'Download the result', description: 'Adjust the text size and save your creation.' },
    ],
    footer: 'Best Meme Generator is an open-source project created to be a fast and easy way to create your own custom memes.',
    footerTagline: 'Your ideas, in meme form. Create, download, and share in seconds.',
    footerCreate: 'Make memes', footerLegal: 'Legal', privacy: 'Privacy Policy', terms: 'Terms of Use',
    copyright: 'All rights reserved.', legalEyebrow: 'THE IMPORTANT STUFF',
    preview: 'PREVIEW', livePreview: 'LIVE PREVIEW', canvasLabel: 'Preview of your meme',
    dragHint: 'Drag the text to position it on the image.',
    customize: 'CUSTOMIZE', image: 'Image', upload: 'Upload file', imageLink: 'Image URL',
    imagePlaceholder: 'Or paste an image URL', yourText: 'Your text', topText: 'Top text', bottomText: 'Bottom text',
    textSize: 'Text size', top: 'Top', bottom: 'Bottom',
    topSize: 'Top text size', bottomSize: 'Bottom text size', download: 'Download meme',
    share: 'Share meme',
    shareUnsupported: 'Your browser cannot share images directly. Download the meme and upload it to your chosen social network.',
    shareError: 'Could not share the meme. Try again or download the image to send it.',
  },
  'es-ES': {
    seoTitle: 'Generador de Memes Online | Best Meme Generator',
    description: 'Crea memes personalizados online: sube una imagen, añade y coloca textos, y descarga o comparte tu meme.',
    navigation: 'Navegación principal', home: 'inicio', language: 'Elegir idioma',
    maker: 'Creador', howItWorks: 'Cómo funciona',
    eyebrow: 'MEMES QUE TRIUNFAN EN EL GRUPO', headline: 'TU IDEA', headlineAccent: 'SE HACE MEME',
    heroDescription: 'Elige una imagen, escribe lo que estás pensando y conviértelo en contenido para compartir en segundos.',
    start: 'Empezar ahora', features: 'Funciones',
    ticker: ['SUBE UNA FOTO', 'AÑADE TEXTO', 'ELIGE EL TAMAÑO', 'DESCARGA Y COMPARTE'],
    stepsEyebrow: 'TRES PASOS. CERO COMPLICACIONES.', stepsTitle: 'De la idea al meme.',
    steps: [
      { title: 'Elige la imagen', description: 'Usa una foto de tu dispositivo o pega la dirección de una imagen.' },
      { title: 'Escribe la broma', description: 'Añade tus frases en la parte superior e inferior.' },
      { title: 'Descarga el resultado', description: 'Ajusta el tamaño del texto y guarda tu creación.' },
    ],
    footer: 'Best Meme Generator es un proyecto de código abierto creado para ofrecer una forma rápida y sencilla de crear tus propios memes personalizados.',
    footerTagline: 'Tus ideas, en formato meme. Crea, descarga y comparte en segundos.',
    footerCreate: 'Crear memes', footerLegal: 'Legal', privacy: 'Política de Privacidad', terms: 'Términos de Uso',
    copyright: 'Todos los derechos reservados.', legalEyebrow: 'INFORMACIÓN IMPORTANTE',
    preview: 'VISTA PREVIA', livePreview: 'VISTA EN TIEMPO REAL', canvasLabel: 'Vista previa de tu meme',
    dragHint: 'Arrastra los textos para colocarlos en la imagen.',
    customize: 'PERSONALIZA', image: 'Imagen', upload: 'Subir archivo', imageLink: 'Enlace de la imagen',
    imagePlaceholder: 'O pega el enlace de la imagen', yourText: 'Tu texto', topText: 'Texto de arriba', bottomText: 'Texto de abajo',
    textSize: 'Tamaño del texto', top: 'Superior', bottom: 'Inferior',
    topSize: 'Tamaño del texto superior', bottomSize: 'Tamaño del texto inferior', download: 'Descargar meme',
    share: 'Compartir meme',
    shareUnsupported: 'Tu navegador no permite compartir imágenes directamente. Descarga el meme y súbelo a la red social que prefieras.',
    shareError: 'No se pudo compartir el meme. Inténtalo de nuevo o descarga la imagen para enviarla.',
  },
};