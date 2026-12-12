/* cspell:disable */
<template>
  <v-container fluid class="ma-0">

    <div >
      <v-toolbar color="primary">
        <v-toolbar-title>{{ level1Title }}</v-toolbar-title>
      </v-toolbar>
      <v-data-table :items="level1List" items-per-page="60" class="datatable" hide-default-footer density="compact"
        item-key="id" :headers="issuesheaders" :row-props="rowProps" @click:row="level1RowClicked">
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

    <div v-if="showLevel2">
      <v-toolbar  class="mt-10" color="primary">
        <v-toolbar-title>{{ level2Title }}</v-toolbar-title>
      </v-toolbar>
      <v-data-table :items="level2List" items-per-page="60" class="datatable" hide-default-footer density="compact"
        item-key="id" :headers="issuesheaders" :row-props="rowProps" @click:row="level2RowClicked">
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

    <div v-if="showLevel3">
      <v-toolbar  class="mt-10" color="primary">
        <v-toolbar-title>{{ level3Title }}</v-toolbar-title>
      </v-toolbar>
      <v-data-table :items="level3List" items-per-page="60" class="datatable" hide-default-footer density="compact"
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



const level1Title = ref("Sprint " + CustomIssueTypes.Level_1 + 's')
const level2Title = ref("Sprint " + CustomIssueTypes.Level_2 + 's')
const level3Title = ref("Sprint " + CustomIssueTypes.Level_3 + 's')

const level1List: Ref<boardItem[]> = ref([]);
const level2List: Ref<boardItem[]> = ref([]);
const level3List: Ref<boardItem[]> = ref([]);


const showLevel2 = ref(false)
const showLevel3 = ref(false)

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

  getLevel1Items()



})


function getLevel1Items()
{
    level1List.value = sprintDataStore.getsprintData().filter(x => ((x.type == CustomIssueTypes.Level_1) || (x.type == CustomIssueTypes.Bug))).sort((a, b) => a.sortOrder - b.sortOrder)

}

function getLevel2Items() {

  //level3List.value = sprintDataStore.getsprintData().filter(x => (x.type == CustomIssueTypes.Level_3))
  //level2List.value = sprintDataStore.getsprintData().filter(x => (x.type == CustomIssueTypes.Level_2))
  level1List.value = sprintDataStore.getsprintData().filter(x => ((x.type == CustomIssueTypes.Level_1) || (x.type == CustomIssueTypes.Bug))).sort((a, b) => a.sortOrder - b.sortOrder)

}

// eslint-disable-next-line @typescript-eslint/no-explicit-any
function rowProps(data: any) {
  return getRowTableColorClass(data.item.status)

}


// eslint-disable-next-line @typescript-eslint/no-explicit-any
function level1RowClicked(event: any, row: any) {
  if (showLevel2.value == true) {
    showLevel2.value = false;
    showLevel3.value = false;
    level2Title.value = "Sprint " + CustomIssueTypes.Level_2 + 's'
    getLevel2Items()
  }
  else {
    showLevel2.value = true;
    level2Title.value = "Children of " + row.item.type + " " + row.item.title
    level1List.value = sprintDataStore.getsprintData().filter(x => x.id == row.item.id)
    level2List.value = sprintDataStore.getsprintData().filter(x => x.parent == row.item.id)
  }
}

// eslint-disable-next-line @typescript-eslint/no-explicit-any
function level2RowClicked(event: any, row: any) {
  //console.log("Row " +  JSON.stringify(row))
  showLevel3.value = true;
  level3Title.value = "childrent of " + row.item.type + " " + row.item.title
  level3List.value = sprintDataStore.getsprintData().filter(x => x.parent == row.item.id)
}


watch(
  () => sprintDataStore.getsprintData(),
  // eslint-disable-next-line @typescript-eslint/no-unused-vars
  (newValue, oldValue) => {
    getLevel1Items()
    showLevel2.value = false
    showLevel3.value = false

  }
);



</script>
