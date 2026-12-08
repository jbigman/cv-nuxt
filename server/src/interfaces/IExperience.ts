export interface IExperience {
  title?: string
  description?: string
  company?: string
  link?: string
  duration?: string
  tasks?: string[]
  stack?: string[]
  dateStart?: number | string
  dateEnd?: number | string
  // En-tête d'un groupe : les postes suivants du bloc sont décalés
  group?: boolean
  // À l'impression, ce bloc commence une nouvelle page
  pageBreakBefore?: boolean
}
