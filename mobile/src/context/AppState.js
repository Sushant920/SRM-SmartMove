import React, { createContext, useContext, useReducer, useCallback, useEffect } from 'react';
import * as trafficService from '../services/trafficService';
import * as parkingService from '../services/parkingService';
import * as recommendationService from '../services/recommendationService';
import * as analyticsService from '../services/analyticsService';

const REFRESH_INTERVAL_MS = 30000;

const initialState = {
  gates: [],
  parking: [],
  recommendation: null,
  trends: [],
  peaks: [],
  gateComparison: [],
  loading: { gates: false, parking: false, recommendation: false, analytics: false },
  error: null,
};

function reducer(state, action) {
  switch (action.type) {
    case 'SET_GATES':
      return { ...state, gates: action.payload, loading: { ...state.loading, gates: false }, error: null };
    case 'SET_PARKING':
      return { ...state, parking: action.payload, loading: { ...state.loading, parking: false }, error: null };
    case 'SET_RECOMMENDATION':
      return { ...state, recommendation: action.payload, loading: { ...state.loading, recommendation: false }, error: null };
    case 'SET_ANALYTICS':
      return {
        ...state,
        trends: action.payload.trends || state.trends,
        peaks: action.payload.peaks || state.peaks,
        gateComparison: action.payload.gateComparison || state.gateComparison,
        loading: { ...state.loading, analytics: false },
        error: null,
      };
    case 'SET_LOADING':
      return { ...state, loading: { ...state.loading, [action.key]: true } };
    case 'SET_ERROR':
      return { ...state, error: action.payload, loading: { gates: false, parking: false, recommendation: false, analytics: false } };
    default:
      return state;
  }
}

const AppStateContext = createContext(null);

export function AppStateProvider({ children }) {
  const [state, dispatch] = useReducer(reducer, initialState);

  const fetchGates = useCallback(async () => {
    dispatch({ type: 'SET_LOADING', key: 'gates' });
    try {
      const data = await trafficService.getGates();
      dispatch({ type: 'SET_GATES', payload: data });
    } catch (e) {
      dispatch({ type: 'SET_ERROR', payload: e.message });
    }
  }, []);

  const fetchParking = useCallback(async () => {
    dispatch({ type: 'SET_LOADING', key: 'parking' });
    try {
      const data = await parkingService.getParkingZones();
      dispatch({ type: 'SET_PARKING', payload: data });
    } catch (e) {
      dispatch({ type: 'SET_ERROR', payload: e.message });
    }
  }, []);

  const fetchRecommendation = useCallback(async () => {
    dispatch({ type: 'SET_LOADING', key: 'recommendation' });
    try {
      const data = await recommendationService.getRecommendations();
      dispatch({ type: 'SET_RECOMMENDATION', payload: data });
    } catch (e) {
      dispatch({ type: 'SET_ERROR', payload: e.message });
    }
  }, []);

  const fetchAnalytics = useCallback(async () => {
    dispatch({ type: 'SET_LOADING', key: 'analytics' });
    try {
      const [trends, peaks, gateComparison] = await Promise.all([
        analyticsService.getTrends(),
        analyticsService.getPeaks(),
        analyticsService.getGateComparison(),
      ]);
      dispatch({ type: 'SET_ANALYTICS', payload: { trends, peaks, gateComparison } });
    } catch (e) {
      dispatch({ type: 'SET_ERROR', payload: e.message });
    }
  }, []);

  const refreshAll = useCallback(async () => {
    dispatch({ type: 'SET_ERROR', payload: null });
    await Promise.all([fetchGates(), fetchParking(), fetchRecommendation(), fetchAnalytics()]);
  }, [fetchGates, fetchParking, fetchRecommendation, fetchAnalytics]);

  useEffect(() => {
    refreshAll();
    const id = setInterval(refreshAll, REFRESH_INTERVAL_MS);
    return () => clearInterval(id);
  }, [refreshAll]);

  const value = {
    ...state,
    refreshAll,
    fetchGates,
    fetchParking,
    fetchRecommendation,
    fetchAnalytics,
  };

  return <AppStateContext.Provider value={value}>{children}</AppStateContext.Provider>;
}

export function useAppState() {
  const ctx = useContext(AppStateContext);
  if (!ctx) throw new Error('useAppState must be used within AppStateProvider');
  return ctx;
}
