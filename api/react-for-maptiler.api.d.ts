import { MapTilerViewStateInterface } from '@mapconductor/js-for-maptiler';
export { MapTilerConfig, MapTilerDesign, MapTilerMapDesignType, MapTilerProvider, MapTilerViewController, ZoomAltitudeConverter } from '@mapconductor/js-for-maptiler';
import React from 'react';
import { MapViewBaseProps, GeoRectBounds, MarkerTilingOptions, PolylineTilingOptions, CircleTilingOptions, MapProjection } from '@mapconductor/js-sdk-core';
export { useMapTilerViewState } from './state.js';
export { setWorkerUrl as setMapTilerWorkerUrl } from 'maplibre-gl';
export { MapTilerViewState, MapTilerViewStateInterface } from '@mapconductor/js-for-maptiler/state';

interface MapTilerMapViewProps extends MapViewBaseProps<MapTilerViewStateInterface> {
    maxZoom?: number;
    minZoom?: number;
    /** Restricts panning/zooming so the viewport cannot leave this rectangle. */
    restrictBounds?: GeoRectBounds;
    containerStyle?: React.CSSProperties;
    onError?: (error: Error) => void;
    children?: React.ReactNode;
    markerTilingOptions?: MarkerTilingOptions;
    /**
     * When to draw polylines as raster tiles ({@link PolylineTilingOptions.Default} if omitted).
     * Read when the map is created; a later value applies from the next time the polylines are
     * handed to the map.
     */
    polylineTilingOptions?: PolylineTilingOptions;
    /**
     * When to draw circles as raster tiles ({@link CircleTilingOptions.Default} if omitted).
     * Read when the map is created; a later value applies from the next time the circles are
     * handed to the map.
     */
    circleTilingOptions?: CircleTilingOptions;
    /**
     * 投影法。省略時は 3D 版が Globe、2D 版が Mercator。
     * android-sdk / ios-sdk の `projection: MapProjection` と同じ役割で、
     * 変更すると実行時に切り替わる。
     */
    projection?: MapProjection;
}
declare function MapTilerMapView(props: MapTilerMapViewProps): React.JSX.Element;
declare function MapTilerMapView2D(props: MapTilerMapViewProps): React.JSX.Element;

export { MapTilerMapView, MapTilerMapView2D };
export type { MapTilerMapViewProps };
