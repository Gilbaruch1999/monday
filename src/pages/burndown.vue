/* cspell:disable */
<template>

  <v-toolbar class="mt-7" :title="toolBarTitle" color="primary">
    <v-checkbox v-model="detailedgrpah" class="mt-6" label="detailed"
      @update:model-value="onDetaileGraphChanged()"></v-checkbox>
    <v-radio-group v-model="graphType" inline @update:model-value="graphTypeChanged()">
      <v-radio class="mt-6" label="BurnDown" value="BurnDown"></v-radio>
      <v-radio class="mt-6" label="BurnUp" value="BurnUp"></v-radio>
      <v-radio class="mt-6" label="Delta" value="Delta"></v-radio>
      <v-radio class="mt-6" label="All" value="All"></v-radio>
    </v-radio-group>
  </v-toolbar>
  <div class="mx-4" style="display: flex; justify-content: center">
    <v-row>
      <v-card class="ma-4" color="primary">
        <v-card-title>Predictability </v-card-title>
        <v-card-text> {{ predictability }} </v-card-text>
      </v-card>
      <v-card class="ma-4" color="primary">
        <v-card-title>Committed </v-card-title>
        <v-card-text>{{ totalPoints }} </v-card-text>
      </v-card>
      <v-card class="ma-4" color="primary">
        <v-card-title>Velocity </v-card-title>
        <v-card-text>{{ totalDonePoints }} </v-card-text>
      </v-card>
      <v-card class="ma-4" color="primary">
        <v-card-title>Predictability For minimum </v-card-title>
        <v-card-text>{{ minPredictability }} </v-card-text>
      </v-card>
      <v-card class="ma-4" color="primary">
        <v-card-title>Predictability For target </v-card-title>
        <v-card-text>{{ targetPredictability }} </v-card-text>
      </v-card>
      <v-card class="ma-4" color="primary">
        <v-card-title>Predictability For Outstanding </v-card-title>
        <v-card-text>{{ outstandingPredictability }} </v-card-text>
      </v-card>
    </v-row>
  </div>
  <div v-if="((graphType == 'BurnDown') || (graphType == 'All'))">
    <LineChart ref="burndownChartRef" :chart-data="graphData" :options="lineChartOptions" />
  </div>
  <div v-if="((graphType == 'Delta') || (graphType == 'All'))">
    <LineChart ref="deltaChartRef" :chart-data="deltaGraphData" :options="lineChartOptions" />
  </div>
  <div v-if="((graphType == 'BurnUp') || (graphType == 'All'))">
    <LineChart ref="burnUpChartRef" :chart-data="burnUpGraphData" :options="BurnUpChartOptions" />
  </div>
</template>

<script setup lang='ts'>
import { computed, onMounted, ref, watch, type Ref } from "vue";
import { LineChart } from "vue-chart-3";
import { Chart, ChartData, ChartOptions, registerables } from "chart.js";


import ChartDataLabels from 'chartjs-plugin-datalabels';
import { boardItem, CustomIssueTypes } from "@/custom/boarditem";
import { addDays, getDaysdiff, isDateInList } from "@/utils/utils";
import { retroData, useSprintData } from "../stores/sprintData";
import { useUsersData } from "@/stores/usersData";
import { Sprint } from "@/utils/sprintInfo";
import { isDoneState } from "@/custom/states";
import { jsPDF } from 'jspdf';



const props = defineProps({
  graphTypeProp: {
    type: String,
    default: 'BurnDown'
  },
  graphDetailedProp: {
    type: Boolean,
    default: true
  },
  generatePdf: {
    type: Boolean,
    default: false
  }
});

Chart.register(...registerables, ChartDataLabels);

const sprintDataStore = useSprintData();
const userStore = useUsersData();
const idealValues: Ref<number[]> = ref([]);
const actualValues: Ref<number[]> = ref([]);
const burnUpValues: Ref<number[]> = ref([]);
const burnUpGoals: Ref<number[]> = ref([]);
const deltaValues: Ref<number[]> = ref([]);
const dataLabels: Ref<string[]> = ref([]);
const idealcolor = "rgb(0,255,0)"
const actualcolor = "rgb(255,165,0)"
const deltacolor = "rgb(255,0,0)"
const burnupcolor = "rgb(0,255,0)"
const predictability = ref("")
const minPredictability = ref("")
const targetPredictability = ref("")
const outstandingPredictability = ref("")
const throughPut = ref(0)
const cycleTime = ref(0)
const leadTime = ref(0)
const itemsList: Ref<boardItem[]> = ref([]);
const totalPoints = ref(0)
const totalDonePoints = ref(0)
const detailedgrpah = ref(true)
const graphType = ref("BurnDown")
const getBtnHeader = ref("get API Data")
const curSprint: Ref<Sprint> = ref(new Sprint());
const burndownStep = ref(0)
const filterByName = ref(false)

const toolBarTitle = ref("")
const lineChartText = ref("BurnDown")
const burndownChartRef = ref(null)
const burnUpChartRef = ref(null)
const deltaChartRef = ref(null)
let chartInstance: string;



const graphData = computed<ChartData<"line">>(() => ({
  labels: dataLabels.value,
  datasets: [
    {
      label: "actual",
      data: actualValues.value,
      backgroundColor: actualcolor,
      borderColor: actualcolor,
      pointStyle: "circle",
      pointRadius: 12,
      pointHoverRadius: 14,
      datalabels: {
        color: 'black',
        labels: {
          title: {
            font: {
              weight: 'bold'
            }
          },
        }
      }
    },
    {
      label: "ideal",
      data: idealValues.value,
      backgroundColor: idealcolor,
      borderColor: idealcolor,
      borderWidth: 2,
      borderDash: [10, 5], // 10px dash, 5px gap
      fill: false,
      pointStyle: "circle",
      pointRadius: 12,
      pointHoverRadius: 14,
      datalabels: {
        color: 'black',
        labels: {
          title: {
            font: {
              weight: 'bold'
            }
          },
        }
      }
    },
  ],
}));


const deltaGraphData = computed<ChartData<"line">>(() => ({
  labels: dataLabels.value,
  datasets: [
    {
      label: "Delta",
      data: deltaValues.value,
      backgroundColor: deltacolor,
      borderColor: deltacolor,
      pointStyle: "circle",
      pointRadius: 12,
      pointHoverRadius: 14,
      datalabels: {
        color: 'black',
        labels: {
          title: {
            font: {
              weight: 'bold'
            }
          },
        }
      }
    },
  ],
}));

const burnUpGraphData = computed<ChartData<"line">>(() => ({
  labels: dataLabels.value,
  datasets: [
    {
      label: "BurnUp",
      data: burnUpValues.value,
      backgroundColor: burnupcolor,
      borderColor: burnupcolor,
      pointStyle: "circle",
      pointRadius: 12,
      pointHoverRadius: 14,
      datalabels: {
        color: 'black',
        labels: {
          title: {
            font: {
              weight: 'bold'
            }
          },
        }
      }
    },
    {
      label: "Daily Goal",
      data: burnUpGoals.value,
      backgroundColor: deltacolor,
      borderColor: deltacolor,
      borderDash: [5, 5],
      pointStyle: "circle",
      pointRadius: 12,
      pointHoverRadius: 14,
      datalabels: {
        color: 'white',
        labels: {
          title: {
            font: {
              weight: 'bold'
            }
          },
        }
      }
    },
  ],
}));



function getCompletedOnDate(index: number): boardItem[] {
  const compdate = new Date(addDays(curSprint.value.startDate, index))
  compdate.setHours(0, 0, 0, 0);
  let items = itemsList.value.filter(x => (x.numOfSubitems == 0) && (isDoneState(x.status)) && (x.DoneDate.getTime() == compdate.getTime()))
  if (filterByName.value)
    items = items.filter(x => x.assignedTo == userStore.getCurrentUser().name)
  return items
}


const BurnUpChartOptions = computed<ChartOptions<"line">>(() => ({
  animation: {
    onComplete: () => {
      console.log('Chart finished rendering and animating');
      if (props.generatePdf)
        exportPDF()
    }
  },
  responsive: true,
  maintainAspectRatio: true,
  plugins: {
    tooltip: {
      callbacks: {
        label: function (context) {
          //console.log("Tool tip " + JSON.stringify(context.dataIndex))
          const labels: string[] = []
          const arr = getCompletedOnDate(context.dataIndex)
          arr.forEach(element => {
            labels.push("Size " + (element.sizeEstimation + " Owner " + element.assignedTo) + " Title: " + element.title + " Parent: " + element.parent + " Type " + element.type)
          });
          return labels;
        }
      }
    },
    legend: {
    },
    title: {
      display: true,
      text: lineChartText.value,
    },
  },
}));


const lineChartOptions = computed<ChartOptions<"line">>(() => ({
  responsive: true,
  maintainAspectRatio: true,
  plugins: {

    legend: {
    },
    title: {
      display: true,
      text: lineChartText.value,
    },
  },
}));



onMounted(async () => {
  //console.log("On mounted burndown ")

  initData()



})

function initData() {
  graphType.value = props.graphTypeProp
  detailedgrpah.value = props.graphDetailedProp
  filterByName.value = false
  itemsList.value = sprintDataStore.getsprintData()
  curSprint.value = sprintDataStore.getCursprintConfig()
  //console.log("burndown Current sprint " + JSON.stringify(curSprint.value))
  createGraph()
  toolBarTitle.value = sprintDataStore.getAppContext().boardDisplayName + " " + curSprint.value.name + " burnDown chart"
  lineChartText.value = sprintDataStore.getAppContext().boardDisplayName + " " + curSprint.value.name + " " + graphType.value + " chart"
}

async function createGraph() {
  getBtnHeader.value = "Update data"
  let index = 0;
  for (let i = 1; i < (Math.round(curSprint.value.duration / 7) + 1); i++) {
    for (let j = 1; j < 8; j++) {
      dataLabels.value[index] = i + "." + j
      index++;
    }
  }
  prepareGraph();
  calcBurnUpDonw();
}


function resetData() {
  const currentIndex = getDaysdiff(new Date(), curSprint.value.startDate)
  burnUpValues.value = new Array(currentIndex + 1).fill(0)
  burnUpGoals.value = new Array(currentIndex + 1).fill(0)
  actualValues.value = new Array(currentIndex + 1).fill(0)
  totalPoints.value = 0;
  totalDonePoints.value = 0;
  throughPut.value = 0;
  cycleTime.value = 0;
  leadTime.value = 0;

}


function prepareGraph() {
  resetData()
  const [tot, done, pred] = calcPredicatbility("All")
  totalPoints.value = tot;
  totalDonePoints.value = done
  console.log("Total done points " + done)
  predictability.value = pred
  // eslint-disable-next-line @typescript-eslint/no-unused-vars
  const [mintot, mindone, minPred] = calcPredicatbility("Minimum")
  minPredictability.value = minPred
  // eslint-disable-next-line @typescript-eslint/no-unused-vars
  const [targettot, targetdone, targetPred] = calcPredicatbility("Target")
  targetPredictability.value = targetPred
  // eslint-disable-next-line @typescript-eslint/no-unused-vars
  const [outtot, outdone, outPred] = calcPredicatbility("Outstanding")
  outstandingPredictability.value = outPred
  const retro: retroData = new retroData()

  retro.velocity = totalDonePoints.value
  retro.predictability = pred
  retro.minPredictability = minPred
  retro.targetPredictability = targetPred
  retro.outstandingPredictability = outPred
  sprintDataStore.setRetroInfo(retro)
  let curDate: Date = curSprint.value.startDate;
  burndownStep.value = totalPoints.value / ((curSprint.value.workingDays))
  console.log("Step is " + burndownStep.value)
  //console.log("working days " + curSprint.value.workingDays)

  for (let index = 0; index < dataLabels.value.length; index++) {
    const nonworkingday: boolean = isDateInList(curDate, curSprint.value.nonWorkingDays);
    //console.log(" Index is " + index + " Cur date " + curDate.toLocaleString() + " Non working day " + nonworkingday)
    if (index == 0) {
      if (!isDateInList(curDate, curSprint.value.nonWorkingDays))
        idealValues.value[index] = totalPoints.value - burndownStep.value
      else
        idealValues.value[index] = totalPoints.value
    }
    else {

      if (nonworkingday) {
        // console.log("Date in list " + curDate.toLocaleDateString())
        idealValues.value[index] = idealValues.value[index - 1]
      }
      else {
        idealValues.value[index] = idealValues.value[index - 1] - burndownStep.value
      }

    }
    //console.log(" before add " + curDate.toLocaleString())
    curDate = new Date(addDays(curDate, 1))
    //console.log(" after add day Index is " + index + " Cur date " + curDate.toLocaleString() + " Non working day " + nonworkingday)

  }
  for (let index = 0; index < idealValues.value.length; index++) {
    const tmp = Math.round(idealValues.value[index] * 100) / 100
    idealValues.value[index] = Math.round(tmp)
  }

}

function calcPredicatbility(goalCategory: string): [number, number, string] {
  let pred: string;
  let total: number
  let done: number
  let arr = itemsList.value.filter(x => ((x.status != 'Removed') && x.doneInCurrentSprint))
  //console.log("Goal category " + goalCategory)
  if (goalCategory != "All") {

    arr = arr.filter(x => x.goalCategory == goalCategory)
  }

  if (detailedgrpah.value) {
    arr = arr.filter(x => (x.type == CustomIssueTypes.Level_3) || (x.type == CustomIssueTypes.Bug) || ((x.type == CustomIssueTypes.Level_2) && x.numOfSubitems == 0) || ((x.type == CustomIssueTypes.Level_1) && x.numOfSubitems == 0))
    total = arr.reduce((accumulator, object) => {
      return accumulator + object.storyPoints;
    }, 0);
    done = arr.filter(x => isDoneState(x.status)).reduce((accumulator, object) => {
      return accumulator + object.storyPoints;
    }, 0);

  }
  else {
    arr = arr.filter(x => ((x.type == CustomIssueTypes.Level_3) || (x.type == CustomIssueTypes.Bug)))
    total = arr.reduce((accumulator, object) => {
      return accumulator + object.storyPoints;
    }, 0);
    done = arr.filter(x => isDoneState(x.status)).reduce((accumulator, object) => {
      return accumulator + object.storyPoints;
    }, 0);
  }

  if (total > 0)
    pred = ((100 * (done / total))).toFixed(0) + " %"
  else
    pred = "NA"
  //console.log("category " + goalCategory + " total  " + JSON.stringify(total) + " Done " + done)
  return [total, done, pred];

}

function addBurnUpValues(itemsList: boardItem[], curindex: number) {
  itemsList.forEach(element => {
    if (isDoneState(element.status)) {
      //console.log("Done item " + JSON.stringify(element.title ) + " date " + element.DoneDate.toLocaleDateString() + " Points " + element.storyPoints)
      const index = getDaysdiff(element.DoneDate, curSprint.value.startDate)
      if (index < 0)
        console.log("Done date not in sprint " + element.title)
      if (filterByName.value) {

        if ((index >= 0) && (index <= curindex) && (element.assignedTo.includes(userStore.getCurrentUser().name))) {
          burnUpValues.value[index] = burnUpValues.value[index] + element.storyPoints;
        }

      }
      else {
        if ((index >= 0) && (index <= curindex)) {
          burnUpValues.value[index] = burnUpValues.value[index] + element.storyPoints;
        }
      }
      //console.log("Burn up values " + JSON.stringify(burnUpValues.value))
    }
  });
}


function calcBurnUpDonw() {


  const currentIndex = getDaysdiff(new Date(), curSprint.value.startDate)
  // get all items without subitems


  //console.log("No sub items " + JSON.stringify(noSubitems))
  if (detailedgrpah.value) {
    const items = itemsList.value.filter(x => (x.numOfSubitems == 0) && (isDoneState(x.status)))
    addBurnUpValues(items, currentIndex)
  }
  else {
    const features = itemsList.value.filter(x => isDoneState(x.status) && x.type == CustomIssueTypes.Level_1)
    //console.log("Burn up not detailed " + JSON.stringify(features))
    addBurnUpValues(features, currentIndex)
  }
  actualValues.value[0] = totalPoints.value
  let curDate = curSprint.value.startDate;
  curDate.setHours(0, 0, 0, 0)
  for (let index = 0; index < actualValues.value.length; index++) {
    actualValues.value[index] = actualValues.value[index] - burnUpValues.value[index]
    if ((index + 1) < actualValues.value.length)
      actualValues.value[index + 1] = actualValues.value[index]
    deltaValues.value[index] = actualValues.value[index] - idealValues.value[index]
    if (isDateInList(curDate, curSprint.value.nonWorkingDays)) {
      burnUpGoals.value[index] = 0
    }
    else
      burnUpGoals.value[index] = Math.round(burndownStep.value)
    //console.log("Burnup goals " + JSON.stringify(burnUpGoals.value))
    curDate = new Date(addDays(curDate, 1))
  }

}


function onDetaileGraphChanged() {
  prepareGraph();
  calcBurnUpDonw()
}

function graphTypeChanged() {

  lineChartText.value = sprintDataStore.getAppContext().boardDisplayName + " Team " + curSprint.value.name + " " + graphType.value + " chart"

}

function exportPDF() {
  const doc = new jsPDF({ orientation: 'landscape' });


  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  chartInstance = (burndownChartRef as any).value?.chartInstance
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  let chartImage = (chartInstance as any).toBase64Image('image/png', 1.0);
  const filename = curSprint.value.name + " burndown graphs" + '.pdf'
  const sheader =  curSprint.value.name
  let header = sheader + " BurnDown Grpah"
  doc.text(header, 10, 8);
  doc.addImage(chartImage, 'PNG', 10, 10, 260, 130);

  doc.addPage()
  header = sheader + " BurnUp Grpah";
  doc.text(header, 10, 8);
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  chartInstance = (burnUpChartRef as any).value?.chartInstance
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  chartImage = (chartInstance as any).toBase64Image('image/png', 1.0);
  doc.addImage(chartImage, 'PNG', 10, 10, 260, 130);


  doc.addPage()
  header = sheader + " Delta Grpah";
  doc.text(header, 10, 8);
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  chartInstance = (burnUpChartRef as any).value?.chartInstance
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  chartImage = (chartInstance as any).toBase64Image('image/png', 1.0);
  doc.addImage(chartImage, 'PNG', 10, 10, 260, 130);

  // 4. Trigger download
  doc.save(filename);
}

watch(
  () => sprintDataStore.getCursprintConfig().name,
  // eslint-disable-next-line @typescript-eslint/no-unused-vars
  (newValue, oldValue) => {
    console.log("Burndown page Sprint data changed !!!!!!" + JSON.stringify(newValue))
    initData();

  }, { deep: true }
);




watch(
  () => userStore.getCurrentUser(),
  // eslint-disable-next-line @typescript-eslint/no-unused-vars
  (newValue, oldValue) => {
    filterByName.value = true
    initData();

  }
);

</script>

<style></style>
