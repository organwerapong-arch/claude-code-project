/* "Install on your phone": puts the app on the home screen. A web page cannot do that by itself on an iPhone, and not
   from inside Google's frame on Android, so the button shows the steps for the phone it is pressed on. */
const UA = navigator.userAgent, PHONE = /iPhone|iPad|iPod/.test(UA) || /Macintosh/.test(UA) && navigator.maxTouchPoints > 1 ? 'ios' : /Android/.test(UA) ? 'and' : '';
const INCHAT = !!PHONE && /\bLine\/|FBAN|FBAV|FB_IAB|Instagram|WhatsApp|MicroMessenger|Zalo|TikTok|BytedanceWebview|; wv\)/i.test(UA);
const installed = () => matchMedia('(display-mode: standalone)').matches || navigator.standalone === true;
const phoneBtn = cls => installed() || FRAMED ? '' : btn('phone', PHONE || 'and', ic('device-mobile') + `<span>${t('instT')}</span>`, cls);
/** Steps as [what to press, text]. */
const STEPS = {
  and: () => /SamsungBrowser/.test(UA) ? [['menu-2', 'instG1'], ['plus', 'instG2'], ['check', 'instG3']] : [['dots-vertical', 'instA1'], ['device-mobile', 'instA2'], ['check', 'instA3']],
  ios: () => [['share-ios', 'instI1'], ['square-plus', 'instI2'], ['check', 'instI3']],
};
A.phone = os => dlg(t('instT'), `<div class="instp">${appIcon('appi')}<p>${t('instS')}</p></div>
  <div class="seg seg2" role="group" aria-label="${t('instWhich')}">${[['and', 'Android'], ['ios', 'iPhone / iPad']].map(([k, n]) => `<button type="button" data-a="phone" data-x="${k}" aria-pressed="${k === os}">${n}</button>`).join('')}</div>
  ${INCHAT ? `<p class="tip bad">${ic('alert-triangle')}<span>${t('instChat')}</span></p>` : PHONE ? '' : `<p class="tip">${ic('device-mobile')}<span>${t('instPc')}</span></p>`}
  <ol class="inst3">${STEPS[os]().map(([i, k]) => `<li><span>${t(k)}</span><i class="key">${ic(i)}</i></li>`).join('')}</ol><p class="mut">${t('instName')}</p>`, btn('close', '', t('close'), 'btn pri'));
