import { fieldsMap } from "@/custom/fields";
import { isDoneState } from "@/custom/states";
import { baseBoardItem, fieldsIDs } from "../utils/baseboarditems";

export enum PlanningErrors {
  noEstimationError = "No Estimation ",
  tooManyOwners = " Too many owners",
  subItemError = " Sun item error",
  itemNotBroken = "Item not broken ",
  parentSizeError = "Parent Size Error",
  noCompletionDate = "No completion date",
  subitemNotDone = "Subitem not done",
}


export enum CustomIssueTypes
{
  Level_1 = 'Feature',
  Level_2 = 'Epic',
  Level_3 = 'Story',
}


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

  getPointsFromSize(): number {
    let ret_val: number;
    switch (this.sizeEstimation) {
      case "xS":
        ret_val = 1;
        break;
      case "S":
        ret_val = 2;
        break;
      case "M":
        ret_val = 4;
        break;
      case "L":
        ret_val = 8;
        break;
      case "xL":
        ret_val = 16;
        break;
      default:
        ret_val = 0;
    }

    return ret_val;
  }

  checkPlanningStatusTask() {
    if (this.assignedTo.includes(",")) {
      this.setErrorIndication(PlanningErrors.tooManyOwners);
    }
    if (this.storyPoints == 0 && this.sizeEstimation != "No Effort") {
      this.setErrorIndication(PlanningErrors.noEstimationError);
    }
    if (this.storyPoints >= 4) {
      this.setErrorIndication(PlanningErrors.itemNotBroken);
    }
  }

  checkPlanningStatusStory() {
    this.planningCheckErrors = "";
    if (this.storyPoints == 0 && this.sizeEstimation != "No Effort") {
      this.setErrorIndication(PlanningErrors.noEstimationError);
    }

    if (this.storyPoints >= 4 && this.numOfSubitems == 0) {
      this.setErrorIndication(PlanningErrors.itemNotBroken);
    }
  }

  checkSizeEstimation() {
    // check that story size is correct compare to size estimation

    const points = this.getPointsFromSize();
    if (points > this.storyPoints * 1.75 || points < this.storyPoints * 0.75) {
      this.setErrorIndication(PlanningErrors.parentSizeError);
    }
  }

  checkPlanningStatusEpic() {}
  checkPlanningStatusFeature() {}

  checkForPlanningIssues() {
    this.planningCheck = true;
    switch (this.type) {
      case "Task":
        this.checkPlanningStatusTask();
        break;
      case "Story":
        this.checkPlanningStatusStory();
        this.checkSizeEstimation();
        break;
      case "Epic":
        this.checkPlanningStatusEpic();
        break;
      case "Feature":
        this.checkPlanningStatusFeature();
        break;
    }
  }
}
