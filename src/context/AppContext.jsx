import React, { createContext, useContext, useReducer } from 'react'
import { mockServices, mockAlerts, mockRunbooks, mockCostData, mockMetrics } from '../data/mockData'

const AppContext = createContext()

const initialState = {
  services: mockServices,
  alerts: mockAlerts,
  runbooks: mockRunbooks,
  costData: mockCostData,
  metrics: mockMetrics,
  selectedService: null,
  loading: false,
  error: null
}

function appReducer(state, action) {
  switch (action.type) {
    case 'SET_LOADING':
      return { ...state, loading: action.payload }
    case 'SET_ERROR':
      return { ...state, error: action.payload }
    case 'SELECT_SERVICE':
      return { ...state, selectedService: action.payload }
    case 'UPDATE_ALERT_STATUS':
      return {
        ...state,
        alerts: state.alerts.map(alert =>
          alert.alert_id === action.payload.id
            ? { ...alert, status: action.payload.status }
            : alert
        )
      }
    case 'ADD_RUNBOOK':
      return {
        ...state,
        runbooks: [...state.runbooks, action.payload]
      }
    default:
      return state
  }
}

export function AppProvider({ children }) {
  const [state, dispatch] = useReducer(appReducer, initialState)

  return (
    <AppContext.Provider value={{ state, dispatch }}>
      {children}
    </AppContext.Provider>
  )
}

export function useApp() {
  const context = useContext(AppContext)
  if (!context) {
    throw new Error('useApp must be used within AppProvider')
  }
  return context
}