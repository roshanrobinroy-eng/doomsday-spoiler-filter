# Doomsday Spoiler Filter

A free Avengers: Doomsday spoiler blocker. This browser extension hides Marvel and *Avengers: Doomsday* spoilers. Unofficial fan project, not affiliated with Marvel or Disney.

## Install

Downloads and steps: **https://roshanrobinroy-eng.github.io/doomsday-spoiler-filter/**

**Chrome, Brave, Edge, Opera, Arc**
1. Open `chrome://extensions` (Brave: `brave://extensions`).
2. Turn on **Developer mode**, click **Load unpacked**, choose the `extension` folder.
3. In the extension's **Details**, turn on **Allow in Incognito** if you use private windows.
4. Reload any tabs that were already open. Do not move or delete this folder.

**Firefox**
Open `about:debugging#/runtime/this-firefox`, click **Load Temporary Add-on**, pick `extension/manifest.json`.
Firefox removes temporary add-ons on restart. A permanent install needs signing at addons.mozilla.org.

**Safari (Mac, iPhone, iPad)**
Install the free **Userscripts** app, enable its Safari extension and allow it on all sites,
then put `docs/spoiler-shield.user.js` in its scripts folder. This version has no settings popup.

## Limits
- Native phone apps (YouTube, Instagram, X) cannot be filtered. Use the websites, or log out of the apps.
- It reads text (titles, captions, channel names, image descriptions). It cannot see inside images or videos,
  or hear audio. Turn on "Blur all thumbnails and images" for more cover.
- Phone notifications and messaging apps are not covered.

## Changing the word lists
Use the popup, or edit `extension/terms.js` and reload the extension.
Run `node --test tests/matcher.test.js`, then `python3 build.py`.
