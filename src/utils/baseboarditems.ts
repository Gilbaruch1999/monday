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
  planningCheckErrors: string = "";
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

    /* this.planningCheckErrors = new Array(
      Object.keys(PlanningErrorsIndex).filter((key) => isNaN(Number(key)))
        .length,
    ).fill(false);*/
    this.updateFields(item.column_values);
  }

  calcPercentDone() {
    if (isDoneState(this.status)) return 100;
    if (this.storyPoints == 0) return 0;
    else return Math.round((100 * this.doneStoryPoints) / this.storyPoints);
  }

  setErrorIndication(errText: string) {
    this.planningCheck = false;
    if (this.planningCheckErrors.length > 2)
      this.planningCheckErrors = this.planningCheckErrors + " , " + errText;
    else this.planningCheckErrors = errText;
  }

  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  protected abstract updateFields(data: any): void;
  protected abstract getPointsFromSize(): number;
  protected abstract checkForPlanningIssues(): void;
}
