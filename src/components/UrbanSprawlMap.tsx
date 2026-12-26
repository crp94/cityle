'use client';

import React, { useEffect, useRef, useState } from 'react';
import type { Map as MapLibreMap } from 'maplibre-gl';
import 'maplibre-gl/dist/maplibre-gl.css';
import { City } from '../lib/types';
import { Translations } from '../lib/i18n';
import { LABEL_FREE_STYLE } from '../lib/mapStyle';
import { Lock, ZoomIn, ZoomOut, RotateCcw, MapPin, Compass } from 'lucide-react';

const START_ZOOM = 10;

interface UrbanSprawlMapProps {
  city: City;
  isUnlocked: boolean;
  guessCount: number;
  unlockedAtGuess?: number;
  t: Translations;
}

export const UrbanSprawlMap: React.FC<UrbanSprawlMapProps> = ({
  city,
  isUnlocked,
  guessCount,
  unlockedAtGuess = 4,
  t,
}) => {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const mapRef = useRef<MapLibreMap | null>(null);
  const [zoomLevel, setZoomLevel] = useState(START_ZOOM);
  const [hasFailed, setHasFailed] = useState(false);

  useEffect(() => {
    const container = containerRef.current;
    if (!isUnlocked || !container) return;
    let isCancelled = false;

    // The map library is large, so it only loads once a player opens this clue.
    import('maplibre-gl')
      .then(({ Map, setWorkerUrl }) => {
        if (isCancelled) return;
        // The library looks for its worker beside its own file, which bundling moves.
        setWorkerUrl(new URL('maplibre-gl/dist/maplibre-gl-worker.mjs', import.meta.url).href);
        const map = new Map({
          container,
          style: LABEL_FREE_STYLE,
          center: [city.lng, city.lat],
          zoom: START_ZOOM,
          minZoom: 9,
          maxZoom: 13,
          attributionControl: false,
          dragRotate: false,
          pitchWithRotate: false,
          touchPitch: false,
          scrollZoom: false,
        });
        map.touchZoomRotate.disableRotation();
        map.on('zoom', () => setZoomLevel(map.getZoom()));
        map.on('error', () => {
          if (!map.isStyleLoaded()) setHasFailed(true);
        });
        map.on('load', () => setHasFailed(false));
        mapRef.current = map;
      })
      .catch(() => {
        if (!isCancelled) setHasFailed(true);
      });

    return () => {
      isCancelled = true;
      mapRef.current?.remove();
      mapRef.current = null;
    };
  }, [city.lat, city.lng, isUnlocked]);

  // MapLibre zoom levels count 512 px tiles, hence 78,271.5 m per pixel at zoom 0.
  const metersPerPixel = (78271.516 * Math.cos((city.lat * Math.PI) / 180)) / Math.pow(2, zoomLevel);
  const scaleBarWidthPx = Math.round(5000 / metersPerPixel);

  const zoomBy = (delta: number) => mapRef.current?.zoomTo(mapRef.current.getZoom() + delta);
  const resetView = () => mapRef.current?.flyTo({ center: [city.lng, city.lat], zoom: START_ZOOM });

  return (
    <div className="nothing-widget p-3 sm:p-4 flex flex-col gap-2.5 relative overflow-hidden">
      {/* Top Banner / Clue Indicator */}
      <div className="flex items-center justify-between border-b border-[rgba(232,236,240,0.06)] pb-2">
        <div className="flex items-center gap-2">
          <MapPin className="w-4 h-4 text-[#3FD17C]" />
          <h3 className="text-sm font-semibold text-[#F4F6F8]">
            05 · {t.visualClueTitle}
          </h3>
        </div>
        <div>
          {isUnlocked ? (
            <span className="stamp text-[0.65rem] text-[#34D67E] mono">
              {t.mapUnlocked}
            </span>
          ) : (
            <span className="stamp text-[0.65rem] text-[#FFB238] mono flex items-center gap-1">
              <Lock className="w-3 h-3" /> {t.unlocksOnGuessN.replace('{n}', String(unlockedAtGuess))}
            </span>
          )}
        </div>
      </div>

      {/* Map Viewport Area */}
      <div className="relative aspect-video w-full overflow-hidden rounded border border-[rgba(232,236,240,0.1)] bg-[#090d12] select-none">
        {isUnlocked ? (
          <>
            <div ref={containerRef} role="img" aria-label={t.visualClueTitle} className="h-full w-full" />
            {hasFailed && (
              <p className="absolute inset-0 flex items-center justify-center p-6 text-center text-sm text-[#aab6c2]">
                {t.mapUnavailable}
              </p>
            )}

            {/* Interactive Zoom Controls */}
            <div className="absolute top-2 right-2 flex flex-col gap-1 z-10">
              <button
                type="button"
                onClick={() => zoomBy(1)}
                title={t.zoomIn}
                aria-label={t.zoomIn}
                className="flex min-h-11 min-w-11 items-center justify-center rounded bg-[#10141C]/90 border border-[#2a3340] text-[#93a4b6] hover:text-[#F4F6F8] hover:bg-[#18212e] transition-colors"
              >
                <ZoomIn className="w-3.5 h-3.5" />
              </button>
              <button
                type="button"
                onClick={() => zoomBy(-1)}
                title={t.zoomOut}
                aria-label={t.zoomOut}
                className="flex min-h-11 min-w-11 items-center justify-center rounded bg-[#10141C]/90 border border-[#2a3340] text-[#93a4b6] hover:text-[#F4F6F8] hover:bg-[#18212e] transition-colors"
              >
                <ZoomOut className="w-3.5 h-3.5" />
              </button>
              <button
                type="button"
                onClick={resetView}
                title={t.resetView}
                aria-label={t.resetView}
                className="flex min-h-11 min-w-11 items-center justify-center rounded bg-[#10141C]/90 border border-[#2a3340] text-[#93a4b6] hover:text-[#F4F6F8] hover:bg-[#18212e] transition-colors"
              >
                <RotateCcw className="w-3.5 h-3.5" />
              </button>
            </div>

            {/* Real Scale Bar (5 km) */}
            <div className="absolute bottom-2 left-2 flex items-center gap-2 px-2 py-1 rounded bg-[#10141C]/90 border border-[#2a3340] text-[0.65rem] mono text-[#9aa7b3] backdrop-blur-xs">
              <div className="flex items-center gap-1">
                <span
                  className="inline-block h-1 bg-[#F4F6F8] border-l border-r border-[#3FD17C]"
                  style={{ width: `${scaleBarWidthPx}px` }}
                />
                <span className="font-bold text-[#F4F6F8]">5 km</span>
              </div>
            </div>

            {/* North Compass Indicator */}
            <div className="absolute bottom-2 right-2 px-1.5 py-1 rounded bg-[#10141C]/90 border border-[#2a3340] text-[0.68rem] mono text-[#9aa7b3] flex items-center gap-1 backdrop-blur-xs">
              <Compass className="w-3 h-3 text-[#3FD17C]" />
              <span>N</span>
            </div>
          </>
        ) : (
          /* Locked State Frosted Overlay */
          <div className="absolute inset-0 bg-[#0A0C10]/85 backdrop-blur-md flex flex-col items-center justify-center p-6 text-center z-20">
            <div className="w-10 h-10 rounded-full border border-[#FFB238]/40 bg-[#FFB238]/10 flex items-center justify-center text-[#FFB238] mb-2 shadow-xs">
              <Lock className="w-5 h-5" />
            </div>
            <h4 className="text-xs sm:text-sm font-semibold text-[#F4F6F8] mono mb-1">
              {t.urbanMapLocked}
            </h4>
            <p className="text-[0.72rem] text-[#8a97a5] max-w-xs mb-3">
              {t.urbanMapLockedDesc}
            </p>
            <div className="flex items-center gap-2">
              <div className="flex gap-1">
                {[1, 2, 3, 4].map((step) => (
                  <div
                    key={step}
                    className={`w-6 h-1.5 rounded-xs ${
                      guessCount >= step ? 'bg-[#3FD17C]' : 'bg-[#2a3340]'
                    }`}
                  />
                ))}
              </div>
              <span className="stamp text-[0.6rem] text-[#FFB238]">
                {guessCount >= unlockedAtGuess
                  ? t.readyBadge
                  : t.unlocksOnGuessN.replace('{n}', String(unlockedAtGuess))}
              </span>
            </div>
          </div>
        )}
      </div>
      {isUnlocked && (
        <p className="text-[0.68rem] text-[#8f9dac]">
          <a href="https://openfreemap.org" target="_blank" rel="noopener noreferrer" className="underline underline-offset-2">
            OpenFreeMap
          </a>{' '}
          © OpenMapTiles ·{' '}
          <a
            href="https://www.openstreetmap.org/copyright"
            target="_blank"
            rel="noopener noreferrer"
            className="underline underline-offset-2"
          >
            © OpenStreetMap
          </a>
        </p>
      )}
    </div>
  );
};
