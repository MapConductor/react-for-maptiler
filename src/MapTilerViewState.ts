import { useState } from 'react';
import { useObservedMapViewState } from '@mapconductor/js-sdk-react/internal';
import {
  MapTilerViewState,
  type MapTilerViewStateInterface,
  type MapTilerViewStateParams,
} from '@mapconductor/js-for-maptiler/state';

// The view state itself lives in @mapconductor/js-for-maptiler, shared with
// vue-for-maptiler. Only the React hook stays here.
export { MapTilerViewState };
export type { MapTilerViewStateInterface, MapTilerViewStateParams };

export function useMapTilerViewState(params: MapTilerViewStateParams = {}): MapTilerViewStateInterface {
  const [state] = useState(() => new MapTilerViewState(params));
  useObservedMapViewState(state);
  return state;
}
