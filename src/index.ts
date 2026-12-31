// The map logic (controller, renderers, designs, view state) is
// @mapconductor/js-for-maptiler, shared with vue-for-maptiler. This package adds the
// React map view and the React view-state hook, and re-exports the rest.
export { MapTilerProvider } from '@mapconductor/js-for-maptiler';
export { MapTilerViewController } from '@mapconductor/js-for-maptiler';
export { MapTilerMapView, MapTilerMapView2D } from './MapTilerView.web';
export { MapTilerDesign } from '@mapconductor/js-for-maptiler';
export { MapTilerViewState, useMapTilerViewState } from './MapTilerViewState';
export type { MapTilerMapDesignType } from '@mapconductor/js-for-maptiler';
export type { MapTilerViewStateInterface } from './MapTilerViewState';
export type { MapTilerConfig } from '@mapconductor/js-for-maptiler';
export type { MapTilerMapViewProps } from './MapTilerView.web';
export { ZoomAltitudeConverter } from '@mapconductor/js-for-maptiler';

// MapTiler renders through MapLibre GL JS. MapLibre GL JS v6 ships ESM-only and
// loads its Web Worker from a real URL. With a bundler (Vite, webpack, esbuild,
// Rollup) that URL must be provided once before the first map is created.
// Re-exported here so consumers can configure it without adding `maplibre-gl` as
// a direct dependency. See the README for the per-bundler snippet.
export { setWorkerUrl as setMapTilerWorkerUrl } from 'maplibre-gl';
