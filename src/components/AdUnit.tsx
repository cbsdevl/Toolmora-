import React, { useEffect, useRef } from 'react';

type AdFormat = '160x600' | '320x50' | '468x60' | 'native';

interface AdUnitProps {
  format: AdFormat;
  className?: string;
}

interface AdOptions {
  key: string;
  format: 'iframe';
  height: number;
  width: number;
  params: Record<string, never>;
}

declare global {
  interface Window {
    atOptions?: AdOptions;
  }
}

const bannerAds = {
  '160x600': {
    key: '452b8823e197a0ee2be439afc2a8bff2',
    height: 600,
    width: 160,
  },
  '320x50': {
    key: '1de94fbb75bcc3c3a23dc27e9702f61c',
    height: 50,
    width: 320,
  },
  '468x60': {
    key: '37514abd08abd8e28c8224e16b35e63b',
    height: 60,
    width: 468,
  },
} satisfies Record<Exclude<AdFormat, 'native'>, Omit<AdOptions, 'format' | 'params'>>;

const adScriptUrls = {
  '160x600': 'https://bauval.org/22/452b8823e197a0ee2be439afc2a8bff2',
  '320x50': 'https://bauval.org/22/1de94fbb75bcc3c3a23dc27e9702f61c',
  '468x60': 'https://bauval.org/22/37514abd08abd8e28c8224e16b35e63b',
} satisfies Record<Exclude<AdFormat, 'native'>, string>;

let bannerScriptQueue = Promise.resolve();

export const AdUnit: React.FC<AdUnitProps> = ({ format, className = '' }) => {
  const adRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const container = adRef.current;
    if (!container) return;

    if (format === 'native') {
      const nativeContainerId = 'container-59f291e6fc34e99739b2a50745e28144';
      const nativeContainer = document.createElement('div');
      nativeContainer.id = nativeContainerId;
      container.appendChild(nativeContainer);

      const script = document.createElement('script');
      script.async = true;
      script.setAttribute('fetchpriority', 'high');
      script.setAttribute('data-cfasync', 'false');
      script.src = 'https://bauval.org/21/59f291e6fc34e99739b2a50745e28144';
      script.onerror = () => console.error('Unable to load the native ad script.');
      container.appendChild(script);

      return () => {
        script.remove();
        nativeContainer.remove();
      };
    }

    const ad = bannerAds[format];
    bannerScriptQueue = bannerScriptQueue.then(() => new Promise<void>((resolve) => {
      if (!container.isConnected) {
        resolve();
        return;
      }

      window.atOptions = {
        ...ad,
        format: 'iframe',
        params: {},
      };

      const script = document.createElement('script');
      script.setAttribute('data-cfasync', 'false');
      script.src = adScriptUrls[format];
      script.onload = () => resolve();
      script.onerror = () => {
        console.error(`Unable to load the ${format} banner ad script.`);
        resolve();
      };
      container.appendChild(script);
    }));

    return () => {
      container.replaceChildren();
    };
  }, [format]);

  const adDimensions = format === 'native'
    ? { width: '100%', maxWidth: 468, minHeight: 120 }
    : { width: bannerAds[format].width, height: bannerAds[format].height, maxWidth: '100%' };
  const containerMinHeight = format === 'native' ? 120 : bannerAds[format].height;

  return (
    <div className={`w-full text-center my-4 overflow-hidden ${className}`}>
      <span className="text-[10px] uppercase font-semibold text-gray-400 dark:text-gray-500 tracking-wider block mb-1">
        Advertisement
      </span>
      <div
        className="w-full flex items-center justify-center bg-gray-50/50 dark:bg-gray-900/30 rounded-xl border border-gray-100 dark:border-gray-800/80 p-2"
        style={{ minHeight: containerMinHeight }}
      >
        <div ref={adRef} className="flex items-center justify-center" style={adDimensions} />
      </div>
    </div>
  );
};

export const SmartLinkAd: React.FC = () => (
  <a
    href="https://araplhn.org/4/59c961dab5eefb9024c99c35e7fe67f9"
    target="_blank"
    rel="sponsored noopener noreferrer"
    className="block rounded-xl border border-gray-100 dark:border-gray-800 bg-white dark:bg-gray-900 p-4 text-left shadow-sm transition hover:border-gray-200 dark:hover:border-gray-700"
  >
    <span className="text-[10px] font-bold uppercase tracking-wider text-gray-400 dark:text-gray-500">Sponsored</span>
    <span className="mt-1 block text-sm font-bold text-gray-800 dark:text-gray-100">Explore this sponsored link</span>
    <span className="mt-1 block text-xs text-gray-500 dark:text-gray-400">Opens in a new tab</span>
  </a>
);
