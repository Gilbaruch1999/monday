import { fieldsMap } from "@/custom/fields";
import { isDoneState } from "@/custom/states";
import { baseBoardItem, fieldsIDs } from "../utils/baseboarditems";


export class boardItem extends baseBoardItem {


  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  updateFields(column_values: any) {
    //console.log('Columns ' + JSON.stringify(column_values))
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    column_values.forEach((column: any) => {
      const internalId = fieldsMap.get(column.column.id);
      switch (internalId) {
        case fieldsIDs.planningStatusID:
          this.status = column.text;
          if (isDoneState(this.status)) {
            const donedate = new Date(column.updated_at);
            donedate.setHours(0, 0, 0, 0);
            this.DoneDate = donedate;
            //console.log("Found done item " + JSON.stringify(this))
          }
          break;
        case fieldsIDs.domainID:
          this.domain = column.text;
          break;
        case fieldsIDs.strategicCategoryID:
          this.strategicCategory = column.text;
          break;
        case fieldsIDs.goalCategoryID:
          this.goalCategory = column.text;
          break;
        case fieldsIDs.sizeEstimationID:
          this.sizeEstimation = column.text;
          //console.log("Size is " + this.sizeEstimation)
          break;
        case fieldsIDs.assignedToID:
          this.assignedTo = column.text;
          break;
        case fieldsIDs.issueTypeID:
          this.type = column.text;
          break;
        default:
          //console.log("undefined column " + JSON.stringify(column.column.id));
          //console.log("undefined internal id " + JSON.stringify(internalId));
      }
    });

    if (this.type == "Task") this.storyPoints = this.getPointsFromSize();
  }
}


