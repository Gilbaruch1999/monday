/* cspell:disable */
<template>
  <v-container fluid class="ma-0">

    <div v-if="showFeatures">
      <v-toolbar color="primary">
        <v-toolbar-title>{{ level1Title }}</v-toolbar-title>
      </v-toolbar>
      <v-data-table :items="featureList" items-per-page="60" class="datatable" hide-default-footer desity="compact"
        item-key="id" :headers="issuesheaders" :row-props="rowProps" @click:row="featureRowClicked">
        <template #item.percentDone="{ item }">
          <!-- @vue-ignore -->
          <v-progress-linear v-model="item.percentDone" height="25" style="color: blue; background-color: darkcyan">
            <!-- @vue-ignore -->
            <span style="color:white"> {{ item.calcPercentDone() }} % </span>
          </v-progress-linear>
        </template>
        <template #item.planningCheckErrors="item">
          <!-- @vue-ignore -->
          <span> {{ item.item.planningCheckErrors }}</span>
        </template>
      </v-data-table>
    </div>

    <div v-if="showEpics">
      <v-toolbar  class="mt-10" color="primary">
        <v-toolbar-title>{{ level2Title }}</v-toolbar-title>
      </v-toolbar>
      <v-data-table :items="epicList" items-per-page="60" class="datatable" hide-default-footer desity="compact"
        item-key="id" :headers="issuesheaders" :row-props="rowProps" @click:row="epicRowClicked">
        <template #item.percentDone="{ item }">
          <!-- @vue-ignore -->
          <v-progress-linear v-model="item.percentDone" height="25" style="color: blue; background-color: darkcyan">
            <!-- @vue-ignore -->
            <span style="color:white"> {{ item.calcPercentDone() }} % </span>
          </v-progress-linear>
        </template>
        <template #item.planningCheckErrors="item">
          <!-- @vue-ignore -->
          <span> {{ item.item.planningCheckErrors }}</span>
        </template>
      </v-data-table>
    </div>

    <div v-if="showEpicDetails">
      <v-toolbar  class="mt-10" color="primary">
        <v-toolbar-title>{{ level3Title }}</v-toolbar-title>
      </v-toolbar>
      <v-data-table :items="storyList" items-per-page="60" class="datatable" hide-default-footer desity="compact"
        item-key="id" :headers="issuesheaders" :row-props="rowProps">
        <template #item.percentDone="{ item }">
          <!-- @vue-ignore -->
          <v-progress-linear v-model="item.percentDone" height="25" style="color: blue; background-color: darkcyan">
            <!-- @vue-ignore -->
            <span style="color:white"> {{ item.calcPercentDone() }} % </span>
          </v-progress-linear>
        </template>
        <template #item.planningCheckErrors="item">
          <!-- @vue-ignore -->
          <span> {{ item.item.planningCheckErrors }}</span>
        </template>
      </v-data-table>
    </div>

  </v-container>
</template>



<script setup lang='ts'>

import { boardItem, CustomIssueTypes } from '@/custom/boarditem';
import { onMounted, Ref, ref, watch } from 'vue';
import { useSprintData } from "../stores/sprintData";
import { getRowTableColorClass } from '@/custom/states';


const showEpicDetails = ref(false)
const level1Title = ref("Sprint " + CustomIssueTypes.Level_1 + 's')
const level2Title = ref("Sprint " + CustomIssueTypes.Level_2 + 's')
const level3Title = ref("Sprint " + CustomIssueTypes.Level_3 + 's')
const featureList: Ref<boardItem[]> = ref([]);
const epicList: Ref<boardItem[]> = ref([]);
const lastEpicList: Ref<boardItem[]> = ref([]);
const storyList: Ref<boardItem[]> = ref([]);
const showEpics = ref(false)
const showFeatures = ref(true)
const sprintDataStore = useSprintData();

const issuesheaders = [

  { title: 'Id', key: 'id' },
  { title: 'Title', key: 'title' },
  { title: 'Type', key: "type" },
  { title: 'Goal Category', key: "goalCategory" },
  { title: "Status", key: "status" },
  { title: "Plan Errors", key: "planningCheckErrors" },
  { title: "Estimated Effort", key: "sizeEstimation" },
  { title: "Story Points", key: "storyPoints" },
  { title: "Percent Done", key: "percentDone" },
  { title: "Owner", key: "assignedTo" },
  { title: "Domain", key: "domain" },
  { title: "Category", key: "strategicCategory" },
  { title: "items", key: "numOfSubitems" },

]


onMounted(async () => {
  //console.log("On mounted burndown ")
  getItems()


})


function getItems() {


  storyList.value = sprintDataStore.getsprintData().filter(x => (x.type == CustomIssueTypes.Level_3))
  epicList.value = sprintDataStore.getsprintData().filter(x => (x.type == CustomIssueTypes.Level_2))
  featureList.value = sprintDataStore.getsprintData().filter(x => ((x.type == CustomIssueTypes.Level_1) || (x.type == CustomIssueTypes.Bug))).sort((a, b) => a.sortOrder - b.sortOrder)
  lastEpicList.value = epicList.value
}

// eslint-disable-next-line @typescript-eslint/no-explicit-any
function rowProps(data: any) {
  return getRowTableColorClass(data.item.status)

}


// eslint-disable-next-line @typescript-eslint/no-explicit-any
function featureRowClicked(event: any, row: any) {
  if (showEpics.value == true) {
    showEpics.value = false;
    showEpicDetails.value = false;
    level2Title.value = "Sprint " + CustomIssueTypes.Level_2 + 's'
    getItems()
  }
  else {
    showEpics.value = true;
    level2Title.value = "Children of " + CustomIssueTypes.Level_1 + " " + row.item.title
    featureList.value = sprintDataStore.getsprintData().filter(x => x.id == row.item.id)
    epicList.value = sprintDataStore.getsprintData().filter(x => x.parent == row.item.id)

  }
}

// eslint-disable-next-line @typescript-eslint/no-explicit-any
function epicRowClicked(event: any, row: any) {
  showEpicDetails.value = true;
  level3Title.value = "childrent of " + CustomIssueTypes.Level_2 + " " + row.item.title
  storyList.value = sprintDataStore.getsprintData().filter(x => x.parent == row.item.id)
}


watch(
  () => sprintDataStore.getsprintData(),
  // eslint-disable-next-line @typescript-eslint/no-unused-vars
  (newValue, oldValue) => {
    getItems()

  }
);



</script>
