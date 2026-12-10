<template>
  <v-container fluid>
    <div v-if="props.showTitle">
      <v-toolbar color="primary" :title="pagetitle">
        <v-radio-group v-model="itemType" inline @update:model-value="itemTypeChanged()">
          <v-radio class="mt-6" :label='CustomIssueTypes.Level_1' :value='CustomIssueTypes.Level_1'></v-radio>
          <v-radio class="mt-6" :label='CustomIssueTypes.Level_2' :value='CustomIssueTypes.Level_2'></v-radio>
          <v-radio class="mt-6" :label='CustomIssueTypes.Level_3' :value='CustomIssueTypes.Level_3'></v-radio>
        </v-radio-group>
      </v-toolbar>
      </div>
      <div>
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
import { goalsCategory } from '@/custom/goals';


const itemType = ref(CustomIssueTypes.Level_1)
const boardItems: Ref<boardItem[]> = ref([]);
const sprintDataStore = useSprintData();
const pagetitle = ref("")


const props = defineProps({
    showTitle: {
    type: Boolean,
    default: true
  }
});

onMounted(() => {

  initData()

})

function initData() {
  boardItems.value = sprintDataStore.getsprintData().filter(X => X.type == itemType.value);
  pagetitle.value = sprintDataStore.getAppContext().boardDisplayName + " Team " + sprintDataStore.getCursprintConfig().name + " Goals status";

}

function itemTypeChanged() {
  initData()
}


function getGoals(category: string) {

  return boardItems.value.filter(x => x.goalCategory == category)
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
