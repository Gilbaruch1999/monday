<template>
  <v-container fluid>
    <div class="d-flex justify-space-around align-center bg-grey-lighten-4">
      <div class="ma-4">
        <div class="text-subtitle-2"> {{ poImageText }} </div>
        <v-img :aspect-ratio="1" :color="poImageColor" :src="poImageSrc" width="300"></v-img>
      </div>
    </div>
    <div>
      <v-toolbar color="primary" :title="pagetitle">
        <v-radio-group v-model="itemType" inline @update:model-value="itemTypeChanged()">
          <v-radio class="mt-6" :label='CustomIssueTypes.Level_1' :value='CustomIssueTypes.Level_1'></v-radio>
          <v-radio class="mt-6" :label='CustomIssueTypes.Level_2' :value='CustomIssueTypes.Level_2'></v-radio>
          <v-radio class="mt-6" :label='CustomIssueTypes.Level_3' :value='CustomIssueTypes.Level_3'></v-radio>
        </v-radio-group>
      </v-toolbar>
      <v-card v-for="category in goalsCategory" :key="category.name" min-height="150" :color="category.color"
        class="my-2">
        <v-card-title class=""> {{ category.name }}</v-card-title>
        <v-row>
          <v-card v-for="item in getGoals(category.name)" :key="item.id" class="my-8 mx-4">
            <goals-card :item="item"></goals-card>
          </v-card>
        </v-row>
      </v-card>
    </div>
  </v-container>
</template>
<script setup lang='ts'>
import { boardItem, CustomIssueTypes } from '@/custom/boarditem';
import { onMounted, Ref, ref, watch } from 'vue';
import { useSprintData } from "../stores/sprintData";
import { isDoneState, isRemovedState } from '@/custom/states';

const goalsCategory = [
  { name: "Minimum", color: "#ff6347" },
  { name: "Target", color: "#43A047" },
  { name: "Outstanding", color: "#F48FB1" },
]

const poImage = [
  { src: "minimum.jpeg", text: "Not happy", color: "#ff6347" },
  { src: "target.jpeg", text: "Happy", color: "#43A047" },
  { src: "outstanding.jpeg", text: "Excited", color: "#F48FB1" },
]

const itemType = ref(CustomIssueTypes.Level_3)

const poImageSrc = ref("")
const poImageColor = ref("")
const poImageText = ref("")
const boardItems: Ref<boardItem[]> = ref([]);
const sprintDataStore = useSprintData();
const pagetitle = ref("")

onMounted(() => {

  initData()

})

function initData() {
  boardItems.value = sprintDataStore.getsprintData().filter(X => X.type == itemType.value);
  updatePOStatus(boardItems.value);
  pagetitle.value = sprintDataStore.getAppContext().boardDisplayName + " Team " + sprintDataStore.getCursprintConfig().name + " Goals status";

}

function itemTypeChanged() {
  initData()
}


function getGoals(category: string) {

  return boardItems.value.filter(x => x.goalCategory == category)
}


function updatePOStatus(items: boardItem[]) {
  let index = 0;
  const arr = items.filter(X => isRemovedState(X.status));
  if (arr.filter(x => x.goalCategory == "Minimum" && !isDoneState(x.status)).length == 0) {
    index = 1;
    if (arr.filter(x => x.goalCategory == "Target" && !isDoneState(x.status)).length == 0)
      index = 2
  }

  poImageSrc.value = poImage[index].src
  poImageColor.value = poImage[index].color
  poImageText.value = poImage[index].text
}


watch(
  () => sprintDataStore.getCursprintConfig().name,
  (newValue) => {
    console.log("Sprint goals sprint changed " + JSON.stringify(newValue))
    initData()
    //updatePOStatus(newValue)
  }
);

</script>
