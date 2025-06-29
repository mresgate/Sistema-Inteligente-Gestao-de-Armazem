import { useState, useEffect, useCallback } from 'react'
import { 
  TimezoneInfo, 
  getEuropeanTimezones, 
  getBrazilianTimezones, 
  fetchAllTimezones,
  formatTimeInTimezone 
} from '@/utils/timezoneService'

export type TimezoneMode = 'europe' | 'brazil' | 'all'

export const useTimezoneManager = () => {
  const [timezoneMode, setTimezoneMode] = useState<TimezoneMode>('europe')
  const [allTimezones, setAllTimezones] = useState<TimezoneInfo[]>([])
  const [isLoadingTimezones, setIsLoadingTimezones] = useState(false)
  const [currentTime, setCurrentTime] = useState(new Date())
  const [selectedTimezone, setSelectedTimezone] = useState<string>('Europe/Paris')

  // Atualizar hora atual a cada segundo
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentTime(new Date())
    }, 1000)

    return () => clearInterval(interval)
  }, [])

  // Carregar todos os fusos horários quando necessário
  const loadAllTimezones = useCallback(async () => {
    if (allTimezones.length === 0) {
      setIsLoadingTimezones(true)
      try {
        const timezones = await fetchAllTimezones()
        setAllTimezones(timezones)
      } catch (error) {
        console.error('Erro ao carregar fusos horários:', error)
      } finally {
        setIsLoadingTimezones(false)
      }
    }
  }, [allTimezones.length])

  // Obter fusos horários baseado no modo atual
  const getTimezonesForMode = useCallback(() => {
    switch (timezoneMode) {
      case 'europe':
        return getEuropeanTimezones()
      case 'brazil':
        return getBrazilianTimezones()
      case 'all':
        return allTimezones.length > 0 ? allTimezones : getEuropeanTimezones()
      default:
        return getEuropeanTimezones()
    }
  }, [timezoneMode, allTimezones])

  // Obter hora atual no fuso horário selecionado
  const getCurrentTimezoneTime = useCallback(() => {
    return formatTimeInTimezone(selectedTimezone, currentTime)
  }, [selectedTimezone, currentTime])

  // Obter informações do fuso horário selecionado
  const getSelectedTimezoneInfo = useCallback(() => {
    const allTimezonesForMode = getTimezonesForMode()
    return allTimezonesForMode.find(tz => tz.value === selectedTimezone)
  }, [selectedTimezone, getTimezonesForMode])

  // Carregar automaticamente todos os fusos horários quando o modo for 'all'
  useEffect(() => {
    if (timezoneMode === 'all') {
      loadAllTimezones()
    }
  }, [timezoneMode, loadAllTimezones])

  // Função para atualizar o fuso horário selecionado
  const updateSelectedTimezone = useCallback((newTimezone: string) => {
    setSelectedTimezone(newTimezone)
  }, [])

  return {
    timezoneMode,
    setTimezoneMode,
    selectedTimezone,
    setSelectedTimezone: updateSelectedTimezone,
    allTimezones,
    isLoadingTimezones,
    currentTime,
    loadAllTimezones,
    getTimezonesForMode,
    getCurrentTimezoneTime,
    getSelectedTimezoneInfo
  }
} 