/* Where the app is shown, and the way to install it. Google's page cannot carry the file a phone needs for installing,
   so the button leads to our own small page (app/ in this repository), which shows the app full screen once installed. */
const HOME = 'organwerapong-arch.github.io', HOST = (o => o && o.length ? o[o.length - 1].split('/').pop().split(':')[0] : '')(location.ancestorOrigins);   /* the outermost page, '' when it is this one */
const GOOG = /(^|\.)google(usercontent)?\.com$/.test(HOST), OURS = !GS || !HOST || GOOG || HOST === HOME || HOST === location.hostname;
const phoneBtn = cls => HOST && !GOOG || FRAMED ? '' : `<a class="${cls}" href="https:/${'/'}${HOME}/claude-code-project/app/?openExternalBrowser=1" target="_top">${ic('device-mobile')}<span>${t('instT')}</span></a>`;
