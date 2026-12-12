<!-- eslint-disable @typescript-eslint/ban-ts-comment -->
<template>
  <v-toolbar class="mb-2 mt-2" color="primary" title="Sprint Plan">
  </v-toolbar>
  <v-data-table :items="planList" items-per-page="60" class="datatable" hide-default-footer density="compact"
    item-key="id" :headers="tableHeaders" @click:row="rowClicked">
  </v-data-table>
  <div v-if="showDetails">
    <v-toolbar class="mb-3 mt-3" color="primary" :title="ownerPlanTitle"></v-toolbar>
    <v-data-table :items="ownerList" items-per-page="60" class="datatable" hide-default-footer density="compact"
      item-key="id" :headers="issuesheaders">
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
</template>


<script setup lang="ts">

import { onMounted, Ref, ref } from 'vue';

import { useSprintData } from '@/stores/sprintData.js';
import { boardItem, CustomIssueTypes } from '@/custom/boarditem';

const sprintDataStore = useSprintData();
const planList: Ref<dailyInfo[]> = ref([])
const ownerList: Ref<boardItem[]> = ref([]);
const ownerPlanTitle = ref("")
const showDetails = ref(false)
const currentOwner = ref("NA")

class header {
  key: string = "";
  title: string = ""
}
class dailyInfo {
  owner: string = ""
  total: number = 0

}
const tableHeaders: Ref<header[]> = ref([]);
const level1List: Ref<boardItem[]> = ref([]);
const level3List: Ref<boardItem[]> = ref([]);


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

  level1List.value = sprintDataStore.getsprintData().filter(x => x.type == CustomIssueTypes.Level_1)
  level3List.value = sprintDataStore.getsprintData().filter(x => x.type == CustomIssueTypes.Level_3)
  const owners = [...new Set(level3List.value.map(x => x.assignedTo))]

  tableHeaders.value.push({ key: "owner", title: "owner" })
  level1List.value.forEach(element => {
    tableHeaders.value.push({ key: element.id, title: element.title })
  });
  tableHeaders.value.push({ key: "total", title: "total" })

  owners.forEach(owner => {
    const empdata = new dailyInfo()
    empdata.owner = owner


    const totalArr = level3List.value.filter(X => X.assignedTo == owner)
    let totalPoints = 0;
    if (totalArr.length > 0) {
      totalPoints = totalArr.reduce((accumulator, object) => {
        return accumulator + object.storyPoints;
      }, 0);
    }

    empdata.total = totalPoints

    for (let index = 1; index < tableHeaders.value.length - 1; index++) {
      //console.log("id " + tableHeaders.value[index].key)

      const arr = totalArr.filter(X => X.rootItemId == tableHeaders.value[index].key)
      let pointsPerItem = 0;
      if (arr.length > 0) {
        pointsPerItem = arr.reduce((accumulator, object) => {
          return accumulator + object.storyPoints;
        }, 0);
      }
      // @ts-expect-error dynamically add property
      empdata[tableHeaders.value[index].key] = pointsPerItem

    };
    planList.value.push(empdata)

  })



})


// eslint-disable-next-line @typescript-eslint/no-explicit-any
function rowClicked(event: any, row: any) {

  if (currentOwner.value == row.item.owner) {
    showDetails.value = false
    currentOwner.value = "NA"
  }
  else {
    currentOwner.value = row.item.owner
    showDetails.value = true
    ownerList.value = level3List.value.filter(x => x.assignedTo == row.item.owner)
    ownerPlanTitle.value = "Plan for " + row.item.owner
  }
  //console.log("Row is " + JSON.stringify(row.item))

}





</script>
