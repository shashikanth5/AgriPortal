import { useCallback } from 'react';
import { formatCropName } from '../data/crops';
import { usePortal } from '../context/PortalContext';

/** Formats crop labels using the portal's selected location language. */
export function useCropName() {
  const { location } = usePortal();
  return useCallback((cropOrName) => formatCropName(cropOrName, location), [location]);
}
