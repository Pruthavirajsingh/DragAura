import catalogue from './usaEquipment.json'
import { createEquipmentSections } from './indiaEquipment.js'

export const USA_EQUIPMENT_SECTIONS = createEquipmentSections(catalogue)
