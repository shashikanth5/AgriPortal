import { createContext, useContext, useEffect, useState } from 'react';
import { createId } from '../utils/formatters';

const STORAGE_KEY = 'agriportal_portal';

const defaultState = {
  location: {
    state: 'Telangana',
    district: 'Warangal',
    mandal: 'Geesukonda',
    village: 'Enumamula',
    pincode: '',
  },
  applications: [],
  sellListings: [],
  buyRequests: [],
  inquiries: [],
  warehouses: [],
  mandis: [],
};

function readState() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    return raw ? { ...defaultState, ...JSON.parse(raw) } : defaultState;
  } catch {
    return defaultState;
  }
}

const PortalContext = createContext(null);

export function PortalProvider({ children }) {
  const [state, setState] = useState(readState);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  }, [state]);

  function setLocation(location) {
    setState((current) => ({ ...current, location }));
  }

  function addApplication(entry) {
    const record = { id: createId('APP'), status: 'Submitted', createdAt: new Date().toISOString(), ...entry };
    setState((current) => ({ ...current, applications: [record, ...current.applications] }));
    return record;
  }

  function addSellListing(entry) {
    const record = { id: createId('SELL'), type: 'sell', createdAt: new Date().toISOString(), ...entry };
    setState((current) => ({ ...current, sellListings: [record, ...current.sellListings] }));
    return record;
  }

  function addBuyRequest(entry) {
    const record = { id: createId('BUY'), type: 'buy', createdAt: new Date().toISOString(), ...entry };
    setState((current) => ({ ...current, buyRequests: [record, ...current.buyRequests] }));
    return record;
  }

  function addWarehouse(entry) {
    const record = { id: createId('WHR'), createdAt: new Date().toISOString(), ...entry };
    setState((current) => ({ ...current, warehouses: [record, ...(current.warehouses || [])] }));
    return record;
  }

  function addMandi(entry) {
    const record = { id: createId('MND'), createdAt: new Date().toISOString(), ...entry };
    setState((current) => ({ ...current, mandis: [record, ...(current.mandis || [])] }));
    return record;
  }

  function addInquiry(entry) {
    const record = { id: createId('INQ'), createdAt: new Date().toISOString(), ...entry };
    setState((current) => ({ ...current, inquiries: [record, ...current.inquiries] }));
    return record;
  }

  return (
    <PortalContext.Provider value={{ ...state, setLocation, addApplication, addSellListing, addBuyRequest, addInquiry, addWarehouse, addMandi }}>
      {children}
    </PortalContext.Provider>
  );
}

export function usePortal() {
  return useContext(PortalContext);
}
