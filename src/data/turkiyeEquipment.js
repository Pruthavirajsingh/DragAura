import catalogue from './turkiyeEquipment.json'
import { createEquipmentSections } from './indiaEquipment.js'

export const TURKIYE_EQUIPMENT_SECTIONS = createEquipmentSections(catalogue)
