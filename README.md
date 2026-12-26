# Best Meme Generator App

Allow users to generate custom memes by adding text over an image.

## User Stories

-   [x] User can upload an image that will appear in a canvas
-   [x] User can add text in the top part of the image
-   [x] User can add text in the bottom part of the image
-   [ ] User can select the color of the text
-   [x] User can select the size of the text
-   [x] User can save the resulting meme
-   [ ] User san export the resulting meme

## Bonus features

-   [x] User can share the meme on social media (twitter, whatsapp, facebook, etc)
-   [x] User can drag the text around and place it wherever he wants on the image

Sharing uses the device's native share sheet to send the PNG to supported apps.
It requires a secure context and a browser that supports sharing files; otherwise,
download the meme and upload it manually to the social network of your choice.

## Setup
Use Node.js 24.15.0 and Yarn 4.19.0. The included `.tool-versions` and `.nvmrc`
select the project's Node version when using asdf or nvm, respectively. Install
Corepack if necessary, then run `corepack enable` to activate the Yarn version
specified in `package.json`.

```
yarn install
```

## Run
```
yarn start
```
