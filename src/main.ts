type MobileOs = 'Android' | 'iOS' | 'Mac' | 'unknown';

function getMobileOs(): MobileOs {
  const userAgent = navigator.userAgent || navigator.vendor || (window as any).opera;

  if (/android/i.test(userAgent)) {
    return 'Android';
  }
  if (
    /ipad|iphone|ipod/i.test(userAgent) ||
    (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1)
  ) {
    return 'iOS';
  }

  if (/macintosh|mac os x/i.test(userAgent)) {
    return 'Mac';
  }

  return 'unknown';
}

function redirectToStores(): void {
  const os = getMobileOs();

  const androidPackageName = 'com.oasishotels.otlc';
  const iosAppId = '6673919149';

  const androidAppUrl = `market://details?id=${androidPackageName}`;
  const androidWebUrl = `https://play.google.com/store/apps/details?id=${androidPackageName}`;

  const iosAppUrl = `itms-apps://apps.apple.com/app/id${iosAppId}`;
  const iosWebUrl = `https://apps.apple.com/app/id${iosAppId}`;

  if (os === 'Android') {
    window.location.href = androidAppUrl;
    setTimeout(() => {
      window.location.href = androidWebUrl;
    }, 1200);
    return;
  }

  if (os === 'iOS') {
    window.location.href = iosAppUrl;
    setTimeout(() => {
      window.location.href = iosWebUrl;
    }, 1200);
    return;
  }
 if (os === 'unknown') {
  window.location.href = androidWebUrl;
  return;
 }

 if (os === 'Mac') {
    window.location.href = iosWebUrl;
    return;
 }

}

redirectToStores();
