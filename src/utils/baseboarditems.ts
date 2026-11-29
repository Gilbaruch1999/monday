
import { isDoneState } from "@/custom/states";

export enum fieldsIDs {
assignedToID = 1,
statusID = 2,
domainID = 3,
strategicCategoryID = 4,
goalCategoryID = 5,
sizeEstimationID = 6,
issueTypeID = 7,
planningStatusID = 8,

}



interface planningAppFields {
  id: string;
  title: string;
  status: string;
  type: string;
  assignedTo: string;
  domain: string;
  strategicCategory: string;
  goalCategory: string;
  sizeEstimation: string;
}

export enum PlanningErrorsIndex {
  noEstimationError = 0,
  tooManyOwners = 1,
  subItemError = 2,
  itemNotBroken = 3,
  parentSizeError = 4,
  noCompletionDate = 5,
  subitemNotDone = 6,
}

export abstract class baseBoardItem implements planningAppFields {
  id: string = "";
  title: string = "";
  status: string = "";
  type: string = "";
  assignedTo: string = "";
  domain: string = "";
  strategicCategory: string = "";
  goalCategory: string = "";
  sizeEstimation: string = "";
  storyPoints: number = 0;
  doneStoryPoints: number;
  percentDone: number = 0;
  numOfSubitems: number = 0;
  DoneDate: Date = new Date(0);
  planningCheck: boolean;
  planningCheckErrors: boolean[] = [];
  parent: string = "";
  rootItemId: string = "";
  sortOrder: number = -1;
  doneInCurrentSprint: boolean = true;
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  constructor(item: any) {
    this.title = item.name;
    this.id = item.id;
    try {
      this.parent = item.parent_item.id;
      //console.log("Parent id " + this.parent)
    } catch {
      /* empty */
    }
    this.storyPoints = 0;
    this.doneStoryPoints = 0;
    this.planningCheck = false;

    this.planningCheckErrors = new Array(
      Object.keys(PlanningErrorsIndex).filter((key) => isNaN(Number(key)))
        .length,
    ).fill(false);
    this.updateFields(item.column_values);
  }

  calcPercentDone() {
    if (isDoneState(this.status)) return 100;
    if (this.storyPoints == 0) return 0;
    else return Math.round((100 * this.doneStoryPoints) / this.storyPoints);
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
      this.setErrorIndication(PlanningErrorsIndex.tooManyOwners);
    }
    if (this.storyPoints == 0 && this.sizeEstimation != "No Effort") {
      this.setErrorIndication(PlanningErrorsIndex.noEstimationError);
    }
    if (this.storyPoints >= 4) {
      this.setErrorIndication(PlanningErrorsIndex.itemNotBroken);
    }
  }

  checkPlanningStatusStory() {
    this.planningCheckErrors = [];
    if (this.storyPoints == 0 && this.sizeEstimation != "No Effort") {
      this.setErrorIndication(PlanningErrorsIndex.noEstimationError);
    }

    if (this.storyPoints >= 4 && this.numOfSubitems == 0) {
      this.setErrorIndication(PlanningErrorsIndex.itemNotBroken);
    }
  }

  checkSizeEstimation() {
    // check that story size is correct compare to size estimation

    const points = this.getPointsFromSize();
    if (points > this.storyPoints * 1.75 || points < this.storyPoints * 0.75) {
      this.setErrorIndication(PlanningErrorsIndex.parentSizeError);
    }
  }

  setErrorIndication(index: PlanningErrorsIndex) {
    this.planningCheck = false;
    this.planningCheckErrors[index] = true;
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

   // eslint-disable-next-line @typescript-eslint/no-explicit-any
   protected abstract updateFields(data: any) : void;
}


