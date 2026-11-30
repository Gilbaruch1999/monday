<template>
  <v-container class="ma-1" fluid>
    <v-row>
      <v-col v-for="(state, index) in states" :key="state">
        <v-card :class="getCardColorClass(state)" elevation="5" max-width="400px" min-height="20">
          <v-card-title class="ma-1">{{ state }}
            <v-btn v-if="(index == 8)" disabled class="mr-2" >Filter
                <v-dialog activator="parent" max-width="340">
            <template #default="{ isActive }">
              <v-card
                prepend-icon="mdi-picture-in-picture-bottom-right"
                text="Select which feature to display"
                title="Select features"
              >
                <template #actions>
                  <v-btn
                    class="ml-auto"
                    text="cancel"
                    @click="isActive.value = false"
                  ></v-btn>
                  <v-btn
                    class="ml-auto"
                    text="update"
                    @click="isActive.value = false"
                  ></v-btn>
                </template>
              </v-card>
            </template>
          </v-dialog>
            </v-btn>
            <v-btn v-if="(index == 0)"  class="mr-2" :disabled="changeList.length === 0" @click="updateStates()">Update</v-btn>
          </v-card-title>
          <VueDraggable v-model="processedValue" group="kanban" :animation="300" :data-column-id="state"
            class="flex flex-col gap-2 min-h-[150px]" @end="(event) => onDragEnd(event)">
            <v-card v-for="card in getItems(state)" :key="card.id" class="ma-1" elevation="2">
              <kanban-card :item="card" :parent-title="getParentTitle(card.parent)" />
            </v-card>
          </VueDraggable>
        </v-card>
      </v-col>
    </v-row>

  </v-container>

</template>

<script setup lang='ts'>
/* eslint-disable */

const mondayapi = inject('monday') as MondayClientSdk
import { boardItem, CustomIssueTypes } from '@/custom/boarditem';
import { computed, inject, onMounted, Ref, ref, watch } from 'vue';
import { useSprintData } from "../stores/sprintData";
import { useUsersData } from '@/stores/usersData';
import { DraggableEvent, VueDraggable } from 'vue-draggable-plus'
import { getCardColorClass, mapStates, states } from '@/custom/states';
import { MondayClientSdk } from 'monday-sdk-js';
import { updateValueQuery } from '@/custom/mondayQueries';
import { appContext, boardConfig } from '@/utils/boardCfg';
import { statusColId } from '@/custom/fields';

class changeItem {
  itemid: string = ""
  fromState: string = ""
  toState: string = ""

  constructor(id: string, from: string, to: string) {
    this.itemid = id
    this.fromState = from
    this.toState = to
  }

}

let itemsList: Ref<boardItem[]> = ref([]);
let changeList: Ref<changeItem[]> = ref([]);
let filterByName = ref(false)
const sprintDataStore = useSprintData();
const userStore = useUsersData();
//let boardcfg: boardConfig = new boardConfig()
let appContextInfo : appContext = new appContext()

const processedValue = computed<boardItem[]>({
  get(state: any): boardItem[] {
    return getItems(state) // Transform on read
  },
  set(newValue) {

  }
})



const onDragEnd = (event: DraggableEvent) => {
  //console.log('Drag from  ' + event.from.dataset.columnId)
  //console.log('Drag to  ' + event.to.dataset.columnId)
  var allowedStates: string[] = mapStates.get(String(event.to.dataset.columnId)) ?? [];
  if (allowedStates.length > 0) {

    var list = getItems(String(event.from.dataset.columnId))
    //console.log("item title " + list[parseInt(String(event.oldIndex))].title)
    let index = itemsList.value.findIndex(x => x.id == list[parseInt(String(event.oldIndex))].id)
    if (index != -1) {
      //console.log("Updating status of  " +   itemsList.value[index].title)
      itemsList.value[index].status = allowedStates[0]
      AddChangeToList(itemsList.value[index].id, String(event.from.dataset.columnId), String(event.to.dataset.columnId))
    }
  }
}


function AddChangeToList(id: string, fromState: string, toState: string) {

  let index = changeList.value.findIndex(x => x.itemid == id)
  if (index == -1) {
    changeList.value.push(new changeItem(id, fromState, toState))
  }
  else {
    if (changeList.value[index].fromState == toState) {
      changeList.value.splice(index, 1);

    }
    else {
      changeList.value[index].toState = toState;
    }
  }

}


onMounted(async () => {

  //console.log("On mounted sprint plan")
  filterByName.value = false;
  InitData();
})

function InitData() {

  itemsList.value = sprintDataStore.getsprintData()

  if (filterByName.value) {
    itemsList.value = itemsList.value.filter(X => (X.assignedTo.includes(userStore.getCurrentUser().name)))
  }
  appContextInfo = sprintDataStore.getAppContext()


}

function getItems(state: any): boardItem[] {
  let ret_val: boardItem[] = []
  let list: boardItem[] = itemsList.value.filter(x => (x.type == CustomIssueTypes.Level_3) || ((x.type == " CustomIssueTypes.Level_2" && x.numOfSubitems == 0)))
  var allowedStates: string[] = mapStates.get(state) ?? [];
  ret_val = list.filter(item => allowedStates.includes(item.status));
  //console.log("get items. status  " + state + " allowed state " + JSON.stringify(allowedStates))
  //console.log("returned num of items " + ret_val.length)

  return ret_val;

}



async function updateStates() {

  //console.log("Update List " + JSON.stringify(changeList.value))
  for (let index = 0; index < changeList.value.length; index++) {
    var allowedStates: string[] = mapStates.get(changeList.value[index].toState) ?? [];
    if (allowedStates.length > 0) {
      var qstr = updateValueQuery(appContextInfo.boardId.toString(), changeList.value[index].itemid, statusColId, allowedStates[0]);
      // console.log("Query is " + qstr)
      var res = await mondayapi.api(qstr);
      //console.log("Result of update " + JSON.stringify(res))
    }
  }
  changeList.value.splice(0, changeList.value.length)

}

function getParentTitle(parentID: string): string {
  let index = itemsList.value.findIndex(x => x.parent == parentID)
  if (index != -1)
    return "parent: " + itemsList.value[index].title
  else
    return "No Parent"
}


watch(
  () => userStore.getCurrentUser(),
  (newValue, oldValue) => {
    filterByName.value = true
    InitData()

  }
);


</script>
