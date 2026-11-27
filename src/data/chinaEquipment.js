import catalogue from './chinaEquipment.json'
import { createEquipmentSections } from './indiaEquipment.js'

export const CHINA_EQUIPMENT_SECTIONS = createEquipmentSections(catalogue)
