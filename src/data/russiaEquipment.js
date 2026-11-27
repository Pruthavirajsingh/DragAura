import catalogue from './russiaEquipment.json'
import { createEquipmentSections } from './indiaEquipment.js'

export const RUSSIA_EQUIPMENT_SECTIONS = createEquipmentSections(catalogue)
