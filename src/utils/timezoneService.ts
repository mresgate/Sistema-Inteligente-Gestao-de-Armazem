export interface TimezoneInfo {
  value: string
  label: string
  offset: string
  region: string
  country?: string
}

// Fusos horários da Europa (principais)
const europeanTimezones: TimezoneInfo[] = [
  { value: "Europe/London", label: "Londres (GMT+0)", offset: "+00:00", region: "Europa", country: "Reino Unido" },
  { value: "Europe/Paris", label: "Paris (GMT+1)", offset: "+01:00", region: "Europa", country: "França" },
  { value: "Europe/Berlin", label: "Berlim (GMT+1)", offset: "+01:00", region: "Europa", country: "Alemanha" },
  { value: "Europe/Rome", label: "Roma (GMT+1)", offset: "+01:00", region: "Europa", country: "Itália" },
  { value: "Europe/Madrid", label: "Madrid (GMT+1)", offset: "+01:00", region: "Europa", country: "Espanha" },
  { value: "Europe/Amsterdam", label: "Amsterdã (GMT+1)", offset: "+01:00", region: "Europa", country: "Países Baixos" },
  { value: "Europe/Brussels", label: "Bruxelas (GMT+1)", offset: "+01:00", region: "Europa", country: "Bélgica" },
  { value: "Europe/Vienna", label: "Viena (GMT+1)", offset: "+01:00", region: "Europa", country: "Áustria" },
  { value: "Europe/Zurich", label: "Zurique (GMT+1)", offset: "+01:00", region: "Europa", country: "Suíça" },
  { value: "Europe/Stockholm", label: "Estocolmo (GMT+1)", offset: "+01:00", region: "Europa", country: "Suécia" },
  { value: "Europe/Oslo", label: "Oslo (GMT+1)", offset: "+01:00", region: "Europa", country: "Noruega" },
  { value: "Europe/Copenhagen", label: "Copenhague (GMT+1)", offset: "+01:00", region: "Europa", country: "Dinamarca" },
  { value: "Europe/Helsinki", label: "Helsinque (GMT+2)", offset: "+02:00", region: "Europa", country: "Finlândia" },
  { value: "Europe/Athens", label: "Atenas (GMT+2)", offset: "+02:00", region: "Europa", country: "Grécia" },
  { value: "Europe/Prague", label: "Praga (GMT+1)", offset: "+01:00", region: "Europa", country: "República Tcheca" },
  { value: "Europe/Budapest", label: "Budapeste (GMT+1)", offset: "+01:00", region: "Europa", country: "Hungria" },
  { value: "Europe/Warsaw", label: "Varsóvia (GMT+1)", offset: "+01:00", region: "Europa", country: "Polônia" },
  { value: "Europe/Bucharest", label: "Bucareste (GMT+2)", offset: "+02:00", region: "Europa", country: "Romênia" },
  { value: "Europe/Sofia", label: "Sofia (GMT+2)", offset: "+02:00", region: "Europa", country: "Bulgária" },
  { value: "Europe/Belgrade", label: "Belgrado (GMT+1)", offset: "+01:00", region: "Europa", country: "Sérvia" },
  { value: "Europe/Zagreb", label: "Zagreb (GMT+1)", offset: "+01:00", region: "Europa", country: "Croácia" },
  { value: "Europe/Ljubljana", label: "Liubliana (GMT+1)", offset: "+01:00", region: "Europa", country: "Eslovênia" },
  { value: "Europe/Bratislava", label: "Bratislava (GMT+1)", offset: "+01:00", region: "Europa", country: "Eslováquia" },
  { value: "Europe/Vilnius", label: "Vilnius (GMT+2)", offset: "+02:00", region: "Europa", country: "Lituânia" },
  { value: "Europe/Riga", label: "Riga (GMT+2)", offset: "+02:00", region: "Europa", country: "Letônia" },
  { value: "Europe/Tallinn", label: "Tallinn (GMT+2)", offset: "+02:00", region: "Europa", country: "Estônia" },
  { value: "Europe/Dublin", label: "Dublin (GMT+0)", offset: "+00:00", region: "Europa", country: "Irlanda" },
  { value: "Europe/Lisbon", label: "Lisboa (GMT+0)", offset: "+00:00", region: "Europa", country: "Portugal" },
  { value: "Europe/Istanbul", label: "Istambul (GMT+3)", offset: "+03:00", region: "Europa", country: "Turquia" },
  { value: "Europe/Moscow", label: "Moscou (GMT+3)", offset: "+03:00", region: "Europa", country: "Rússia" },
  { value: "Europe/Kiev", label: "Kiev (GMT+2)", offset: "+02:00", region: "Europa", country: "Ucrânia" },
  { value: "Europe/Minsk", label: "Minsk (GMT+3)", offset: "+03:00", region: "Europa", country: "Bielorrússia" },
  { value: "Europe/Chisinau", label: "Chisinau (GMT+2)", offset: "+02:00", region: "Europa", country: "Moldávia" },
  { value: "Europe/Tirane", label: "Tirana (GMT+1)", offset: "+01:00", region: "Europa", country: "Albânia" },
  { value: "Europe/Skopje", label: "Skopje (GMT+1)", offset: "+01:00", region: "Europa", country: "Macedônia do Norte" },
  { value: "Europe/Podgorica", label: "Podgorica (GMT+1)", offset: "+01:00", region: "Europa", country: "Montenegro" },
  { value: "Europe/Sarajevo", label: "Sarajevo (GMT+1)", offset: "+01:00", region: "Europa", country: "Bósnia e Herzegovina" },
  { value: "Europe/Luxembourg", label: "Luxemburgo (GMT+1)", offset: "+01:00", region: "Europa", country: "Luxemburgo" },
  { value: "Europe/Monaco", label: "Mônaco (GMT+1)", offset: "+01:00", region: "Europa", country: "Mônaco" },
  { value: "Europe/Vaduz", label: "Vaduz (GMT+1)", offset: "+01:00", region: "Europa", country: "Liechtenstein" },
  { value: "Europe/San_Marino", label: "San Marino (GMT+1)", offset: "+01:00", region: "Europa", country: "San Marino" },
  { value: "Europe/Vatican", label: "Vaticano (GMT+1)", offset: "+01:00", region: "Europa", country: "Vaticano" },
  { value: "Europe/Andorra", label: "Andorra (GMT+1)", offset: "+01:00", region: "Europa", country: "Andorra" },
  { value: "Europe/Malta", label: "Malta (GMT+1)", offset: "+01:00", region: "Europa", country: "Malta" },
  { value: "Europe/Cyprus", label: "Nicósia (GMT+2)", offset: "+02:00", region: "Europa", country: "Chipre" },
  { value: "Europe/Reykjavik", label: "Reykjavik (GMT+0)", offset: "+00:00", region: "Europa", country: "Islândia" },
  { value: "Atlantic/Reykjavik", label: "Reykjavik (GMT+0)", offset: "+00:00", region: "Europa", country: "Islândia" },
  { value: "Europe/Guernsey", label: "Guernsey (GMT+0)", offset: "+00:00", region: "Europa", country: "Guernsey" },
  { value: "Europe/Jersey", label: "Jersey (GMT+0)", offset: "+00:00", region: "Europa", country: "Jersey" },
  { value: "Europe/Isle_of_Man", label: "Ilha de Man (GMT+0)", offset: "+00:00", region: "Europa", country: "Ilha de Man" },
  { value: "Europe/Gibraltar", label: "Gibraltar (GMT+1)", offset: "+01:00", region: "Europa", country: "Gibraltar" },
  { value: "Europe/Kaliningrad", label: "Kaliningrado (GMT+2)", offset: "+02:00", region: "Europa", country: "Rússia" },
  { value: "Europe/Volgograd", label: "Volgogrado (GMT+3)", offset: "+03:00", region: "Europa", country: "Rússia" },
  { value: "Europe/Samara", label: "Samara (GMT+4)", offset: "+04:00", region: "Europa", country: "Rússia" },
  { value: "Europe/Ulyanovsk", label: "Ulyanovsk (GMT+4)", offset: "+04:00", region: "Europa", country: "Rússia" },
  { value: "Europe/Astrakhan", label: "Astrakhan (GMT+4)", offset: "+04:00", region: "Europa", country: "Rússia" },
  { value: "Europe/Saratov", label: "Saratov (GMT+4)", offset: "+04:00", region: "Europa", country: "Rússia" },
  { value: "Europe/Kirov", label: "Kirov (GMT+3)", offset: "+03:00", region: "Europa", country: "Rússia" },
  { value: "Europe/Uzhgorod", label: "Uzhgorod (GMT+2)", offset: "+02:00", region: "Europa", country: "Ucrânia" },
  { value: "Europe/Zaporozhye", label: "Zaporozhye (GMT+2)", offset: "+02:00", region: "Europa", country: "Ucrânia" },
  { value: "Europe/Simferopol", label: "Simferopol (GMT+3)", offset: "+03:00", region: "Europa", country: "Ucrânia" },
  { value: "Europe/Mariehamn", label: "Mariehamn (GMT+2)", offset: "+02:00", region: "Europa", country: "Finlândia" },
  { value: "Europe/Busingen", label: "Busingen (GMT+1)", offset: "+01:00", region: "Europa", country: "Alemanha" },
  { value: "Europe/Campione", label: "Campione (GMT+1)", offset: "+01:00", region: "Europa", country: "Itália" },
  { value: "Europe/Vatican", label: "Vaticano (GMT+1)", offset: "+01:00", region: "Europa", country: "Vaticano" },
]

// Fusos horários brasileiros
const brazilianTimezones: TimezoneInfo[] = [
  { value: "America/Sao_Paulo", label: "Brasília (GMT-3)", offset: "-03:00", region: "América do Sul", country: "Brasil" },
  { value: "America/Manaus", label: "Manaus (GMT-4)", offset: "-04:00", region: "América do Sul", country: "Brasil" },
  { value: "America/Belem", label: "Belém (GMT-3)", offset: "-03:00", region: "América do Sul", country: "Brasil" },
  { value: "America/Fortaleza", label: "Fortaleza (GMT-3)", offset: "-03:00", region: "América do Sul", country: "Brasil" },
  { value: "America/Recife", label: "Recife (GMT-3)", offset: "-03:00", region: "América do Sul", country: "Brasil" },
  { value: "America/Noronha", label: "Fernando de Noronha (GMT-2)", offset: "-02:00", region: "América do Sul", country: "Brasil" },
  { value: "America/Araguaina", label: "Araguaína (GMT-3)", offset: "-03:00", region: "América do Sul", country: "Brasil" },
  { value: "America/Maceio", label: "Maceió (GMT-3)", offset: "-03:00", region: "América do Sul", country: "Brasil" },
  { value: "America/Bahia", label: "Salvador (GMT-3)", offset: "-03:00", region: "América do Sul", country: "Brasil" },
  { value: "America/Santarem", label: "Santarém (GMT-3)", offset: "-03:00", region: "América do Sul", country: "Brasil" },
  { value: "America/Porto_Velho", label: "Porto Velho (GMT-4)", offset: "-04:00", region: "América do Sul", country: "Brasil" },
  { value: "America/Boa_Vista", label: "Boa Vista (GMT-4)", offset: "-04:00", region: "América do Sul", country: "Brasil" },
  { value: "America/Cuiaba", label: "Cuiabá (GMT-4)", offset: "-04:00", region: "América do Sul", country: "Brasil" },
  { value: "America/Campo_Grande", label: "Campo Grande (GMT-4)", offset: "-04:00", region: "América do Sul", country: "Brasil" },
  { value: "America/Porto_Acre", label: "Rio Branco (GMT-5)", offset: "-05:00", region: "América do Sul", country: "Brasil" },
]

// Função para buscar todos os fusos horários via API
export const fetchAllTimezones = async (): Promise<TimezoneInfo[]> => {
  try {
    // Usando a API do WorldTimeAPI para obter todos os fusos horários
    const response = await fetch('https://worldtimeapi.org/api/timezone')
    const timezoneList = await response.json()
    
    // Transformar a lista em objetos TimezoneInfo
    const timezones: TimezoneInfo[] = timezoneList.map((tz: string) => {
      const parts = tz.split('/')
      const region = parts[0]
      const city = parts[parts.length - 1].replace(/_/g, ' ')
      
      // Determinar o offset baseado no fuso horário
      let offset = "+00:00"
      if (region === "America") {
        if (tz.includes("Sao_Paulo") || tz.includes("Brasilia")) offset = "-03:00"
        else if (tz.includes("Manaus") || tz.includes("Porto_Velho")) offset = "-04:00"
        else if (tz.includes("Porto_Acre")) offset = "-05:00"
        else if (tz.includes("Noronha")) offset = "-02:00"
        else offset = "-03:00"
      } else if (region === "Europe") {
        if (tz.includes("London") || tz.includes("Dublin") || tz.includes("Lisbon")) offset = "+00:00"
        else if (tz.includes("Helsinki") || tz.includes("Athens") || tz.includes("Kiev")) offset = "+02:00"
        else if (tz.includes("Istanbul") || tz.includes("Moscow")) offset = "+03:00"
        else offset = "+01:00"
      } else if (region === "Asia") {
        offset = "+08:00" // Valor padrão para Ásia
      } else if (region === "Africa") {
        offset = "+01:00" // Valor padrão para África
      } else if (region === "Australia") {
        offset = "+10:00" // Valor padrão para Austrália
      } else if (region === "Pacific") {
        offset = "+12:00" // Valor padrão para Pacífico
      }
      
      return {
        value: tz,
        label: `${city} (GMT${offset})`,
        offset,
        region
      }
    })
    
    return timezones.sort((a, b) => a.label.localeCompare(b.label))
  } catch (error) {
    console.error('Erro ao buscar fusos horários:', error)
    // Retornar lista local em caso de erro
    return [...europeanTimezones, ...brazilianTimezones].sort((a, b) => a.label.localeCompare(b.label))
  }
}

// Função para obter apenas fusos horários da Europa
export const getEuropeanTimezones = (): TimezoneInfo[] => {
  return europeanTimezones.sort((a, b) => a.label.localeCompare(b.label))
}

// Função para obter fusos horários brasileiros
export const getBrazilianTimezones = (): TimezoneInfo[] => {
  return brazilianTimezones.sort((a, b) => a.label.localeCompare(b.label))
}

// Função para obter fusos horários por região
export const getTimezonesByRegion = (region: string): TimezoneInfo[] => {
  switch (region.toLowerCase()) {
    case 'europa':
      return getEuropeanTimezones()
    case 'brasil':
      return getBrazilianTimezones()
    default:
      return [...europeanTimezones, ...brazilianTimezones].sort((a, b) => a.label.localeCompare(b.label))
  }
}

// Função para formatar hora atual em um fuso horário específico
export const formatTimeInTimezone = (timezone: string, date: Date = new Date()): string => {
  try {
    return date.toLocaleString('pt-BR', {
      timeZone: timezone,
      year: 'numeric',
      month: '2-digit',
      day: '2-digit',
      hour: '2-digit',
      minute: '2-digit',
      second: '2-digit'
    })
  } catch (error) {
    console.error('Erro ao formatar hora:', error)
    return date.toLocaleString('pt-BR')
  }
}

// Função para obter offset atual de um fuso horário
export const getTimezoneOffset = (timezone: string): string => {
  try {
    const date = new Date()
    const utc = date.getTime() + (date.getTimezoneOffset() * 60000)
    const targetTime = new Date(utc + (0 * 60000))
    const offset = targetTime.toLocaleString('pt-BR', { timeZone: timezone })
    return offset
  } catch (error) {
    return "+00:00"
  }
} 