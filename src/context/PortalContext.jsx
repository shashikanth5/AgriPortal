import { createContext, useContext, useEffect, useState } from 'react';
import { createId } from '../utils/formatters';
import { APPLICATION_MODULES, moduleByPrefix } from '../data/applicationPrefixes';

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

function upsert(list, record) {
  const index = list.findIndex((item) => item.id === record.id);
  if (index === -1) return [record, ...list];
  const next = [...list];
  next[index] = record;
  return next;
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
    const record = {
      id: createId('APP'),
      status: 'Submitted',
      applicationType: 'Crop Cultivation',
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
      ...entry,
    };
    setState((current) => ({ ...current, applications: upsert(current.applications, record) }));
    return record;
  }

  function updateApplication(id, partial) {
    let updated = null;
    setState((current) => {
      const applications = current.applications.map((item) => {
        if (item.id !== id) return item;
        updated = {
          ...item,
          ...partial,
          id: item.id,
          updatedAt: new Date().toISOString(),
          status: partial.status || 'Updated',
        };
        return updated;
      });
      return { ...current, applications };
    });
    return updated;
  }

  function addSellListing(entry) {
    const record = {
      id: createId('SELL'),
      type: 'sell',
      status: 'Submitted',
      applicationType: 'Crop Selling',
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
      ...entry,
    };
    setState((current) => ({ ...current, sellListings: upsert(current.sellListings, record) }));
    return record;
  }

  function updateSellListing(id, partial) {
    let updated = null;
    setState((current) => {
      const sellListings = current.sellListings.map((item) => {
        if (item.id !== id) return item;
        updated = {
          ...item,
          ...partial,
          id: item.id,
          type: 'sell',
          updatedAt: new Date().toISOString(),
          status: partial.status || 'Updated',
        };
        return updated;
      });
      return { ...current, sellListings };
    });
    return updated;
  }

  function addBuyRequest(entry) {
    const record = { id: createId('BUY'), type: 'buy', createdAt: new Date().toISOString(), ...entry };
    setState((current) => ({ ...current, buyRequests: [record, ...current.buyRequests] }));
    return record;
  }

  function addWarehouse(entry) {
    const record = {
      id: createId('WHR'),
      status: 'Submitted',
      applicationType: 'Warehouse / Cold Storage',
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
      ...entry,
    };
    setState((current) => ({ ...current, warehouses: upsert(current.warehouses || [], record) }));
    return record;
  }

  function updateWarehouse(id, partial) {
    let updated = null;
    setState((current) => {
      const warehouses = (current.warehouses || []).map((item) => {
        if (item.id !== id) return item;
        updated = {
          ...item,
          ...partial,
          id: item.id,
          updatedAt: new Date().toISOString(),
          status: partial.status || 'Updated',
        };
        return updated;
      });
      return { ...current, warehouses };
    });
    return updated;
  }

  function addMandi(entry) {
    const record = {
      id: createId('MND'),
      status: 'Submitted',
      applicationType: 'Mandi',
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
      ...entry,
    };
    setState((current) => ({ ...current, mandis: upsert(current.mandis || [], record) }));
    return record;
  }

  function updateMandi(id, partial) {
    let updated = null;
    setState((current) => {
      const mandis = (current.mandis || []).map((item) => {
        if (item.id !== id) return item;
        updated = {
          ...item,
          ...partial,
          id: item.id,
          updatedAt: new Date().toISOString(),
          status: partial.status || 'Updated',
        };
        return updated;
      });
      return { ...current, mandis };
    });
    return updated;
  }

  function addInquiry(entry) {
    const record = { id: createId('INQ'), createdAt: new Date().toISOString(), ...entry };
    setState((current) => ({ ...current, inquiries: [record, ...current.inquiries] }));
    return record;
  }

  function findApplicationByNumber(applicationNumber) {
    const id = String(applicationNumber || '').trim();
    if (!id) return null;
    const module = moduleByPrefix(id);
    const collections = {
      applications: state.applications,
      mandis: state.mandis || [],
      warehouses: state.warehouses || [],
      sellListings: state.sellListings || [],
    };
    if (module) {
      const record = (collections[module.collection] || []).find((item) => item.id === id);
      return record ? { record, module } : null;
    }
    for (const item of APPLICATION_MODULES) {
      const record = (collections[item.collection] || []).find((row) => row.id === id);
      if (record) return { record, module: item };
    }
    return null;
  }

  return (
    <PortalContext.Provider
      value={{
        ...state,
        setLocation,
        addApplication,
        updateApplication,
        addSellListing,
        updateSellListing,
        addBuyRequest,
        addInquiry,
        addWarehouse,
        updateWarehouse,
        addMandi,
        updateMandi,
        findApplicationByNumber,
      }}
    >
      {children}
    </PortalContext.Provider>
  );
}

export function usePortal() {
  return useContext(PortalContext);
}
