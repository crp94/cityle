import type { StyleSpecification } from 'maplibre-gl';

/**
 * A street map with no text at all, because any label would give the city away.
 * Tiles: OpenFreeMap (no key needed), OpenMapTiles schema, OpenStreetMap data.
 */
export const LABEL_FREE_STYLE: StyleSpecification = {
  version: 8,
  sources: { map: { type: 'vector', url: 'https://tiles.openfreemap.org/planet' } },
  layers: [
    { id: 'land', type: 'background', paint: { 'background-color': '#141a22' } },
    {
      id: 'built-up',
      type: 'fill',
      source: 'map',
      'source-layer': 'landuse',
      filter: ['match', ['get', 'class'], ['residential', 'commercial', 'industrial', 'retail'], true, false],
      paint: { 'fill-color': '#2b3542' },
    },
    {
      id: 'green',
      type: 'fill',
      source: 'map',
      'source-layer': 'landcover',
      filter: ['match', ['get', 'class'], ['wood', 'grass', 'farmland', 'wetland'], true, false],
      paint: { 'fill-color': '#1d3328', 'fill-opacity': 0.8 },
    },
    {
      id: 'sand',
      type: 'fill',
      source: 'map',
      'source-layer': 'landcover',
      filter: ['==', ['get', 'class'], 'sand'],
      paint: { 'fill-color': '#3a3224' },
    },
    { id: 'water', type: 'fill', source: 'map', 'source-layer': 'water', paint: { 'fill-color': '#12395c' } },
    {
      id: 'rivers',
      type: 'line',
      source: 'map',
      'source-layer': 'waterway',
      paint: { 'line-color': '#1b4f7d', 'line-width': 1.2 },
    },
    {
      id: 'streets',
      type: 'line',
      source: 'map',
      'source-layer': 'transportation',
      filter: ['match', ['get', 'class'], ['tertiary', 'minor'], true, false],
      paint: { 'line-color': '#5b6a7a', 'line-width': ['interpolate', ['linear'], ['zoom'], 10, 0.3, 13, 1] },
    },
    {
      id: 'rail',
      type: 'line',
      source: 'map',
      'source-layer': 'transportation',
      filter: ['==', ['get', 'class'], 'rail'],
      paint: { 'line-color': '#7a6a8f', 'line-width': 0.8 },
    },
    {
      id: 'main-roads',
      type: 'line',
      source: 'map',
      'source-layer': 'transportation',
      filter: ['match', ['get', 'class'], ['primary', 'secondary', 'trunk'], true, false],
      paint: { 'line-color': '#a9b6c3', 'line-width': ['interpolate', ['linear'], ['zoom'], 9, 0.5, 13, 2] },
    },
    {
      id: 'motorways',
      type: 'line',
      source: 'map',
      'source-layer': 'transportation',
      filter: ['==', ['get', 'class'], 'motorway'],
      paint: { 'line-color': '#ffb238', 'line-width': ['interpolate', ['linear'], ['zoom'], 9, 1, 13, 3] },
    },
  ],
};
