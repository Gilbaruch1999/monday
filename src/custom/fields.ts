import { fieldsIDs } from '@/utils/baseboarditems'

export const statusColId = 'color_mm5fb7mm'

export const fieldsMap: Map<string, number> = new Map()

export function initFieldsMap () {
  fieldsMap.set('person', fieldsIDs.assignedToID)
  fieldsMap.set(statusColId, fieldsIDs.planningStatusID)
  fieldsMap.set('color_mm5fx8bd', fieldsIDs.issueTypeID)
  fieldsMap.set('color_mm5fj7av', fieldsIDs.domainID)
  fieldsMap.set('color_mm5fqavz', fieldsIDs.strategicCategoryID)
  fieldsMap.set('color_mm5k7m7a', fieldsIDs.goalCategoryID)
  fieldsMap.set('color_mm5fnp1x', fieldsIDs.sizeEstimationID)
}

export enum issueTypes
{
  Level_1 = 'Feature',
  Level_2 = 'Epic',
  Level_3 = 'Story',
  Level_4 = 'Task'
}

