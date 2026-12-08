<template>
  <v-toolbar color="primary" title="">
    <v-btn primary elevation="3" @click="captureComponent()">Generate pdf </v-btn>

  </v-toolbar>

  <div ref="capturePage1">
    <div class="mx-4" style="display: flex; justify-content: center">
      <v-row>
        <v-card class="ma-4" color="primary">
          <v-card-title>Predictability </v-card-title>
          <v-card-text> {{ sprintDataStore.getRetroInfo().predictability }} </v-card-text>
        </v-card>
        <v-card class="ma-4" color="primary">
          <v-card-title>Committed </v-card-title>
          <v-card-text>{{ sprintDataStore.getRetroInfo().committed }} </v-card-text>
        </v-card>
        <v-card class="ma-4" color="primary">
          <v-card-title>Velocity </v-card-title>
          <v-card-text>{{ sprintDataStore.getRetroInfo().velocity }} </v-card-text>
        </v-card>
        <v-card class="ma-4" color="primary">
          <v-card-title>Predictability For minimum </v-card-title>
          <v-card-text>{{ sprintDataStore.getRetroInfo().minPredictability }} </v-card-text>
        </v-card>
        <v-card class="ma-4" color="primary">
          <v-card-title>Predictability For target </v-card-title>
          <v-card-text>{{ sprintDataStore.getRetroInfo().targetPredictability }} </v-card-text>
        </v-card>
        <v-card class="ma-4" color="primary">
          <v-card-title>Predictability For Outstanding </v-card-title>
          <v-card-text>{{ sprintDataStore.getRetroInfo().outstandingPredictability }} </v-card-text>
        </v-card>
      </v-row>
    </div>
  </div>
  <div ref="capturePage2">
    <SprintGoals :show-title="false"></SprintGoals>
  </div>
  <div ref="capturePage3">
    <Burndown :graph-type-prop="'All'" :graph-detailed-prop="true" :show-velocity="false">
    </Burndown>
  </div>
  <div ref="capturePage4">
    <History :edit-history-props="false"></History>
  </div>
  <div ref="capturePage5">
    <Breakdown :retro-mode="true"></Breakdown>
  </div>

</template>


<script setup lang="ts">

import Breakdown from './breakdown.vue';
import Burndown from './burndown.vue';
import History from './history.vue';
import SprintGoals from './sprintGoals.vue';
import { onMounted, ref } from 'vue';
import { toPng } from 'html-to-image';
import jsPDF from 'jspdf';
import { useSprintData } from '@/stores/sprintData.js';

const sprintDataStore = useSprintData();
const capturePage1 = ref(null);
const capturePage2 = ref(null);
const capturePage3 = ref(null);
const capturePage4 = ref(null);
const capturePage5 = ref(null);

onMounted(async () => {


})

async function captureComponent() {

  const pdf = new jsPDF({
    orientation: 'landscape',
    unit: 'mm',
    format: 'a4' // 297mm x 210mm
  });

  let base64Image = await toPng(capturePage1.value as unknown as HTMLElement, {
    pixelRatio: 2,
    backgroundColor: '#ffffff'
  });
  addImageToPdf(pdf, base64Image)
  pdf.addPage()

  base64Image = await toPng(capturePage2.value as unknown as HTMLElement, {
    pixelRatio: 2,
    backgroundColor: '#ffffff'
  });
  addImageToPdf(pdf, base64Image)

  pdf.addPage()
  base64Image = await toPng(capturePage3.value as unknown as HTMLElement, {
    pixelRatio: 2,
    backgroundColor: '#ffffff'
  });
  addImageToPdf(pdf, base64Image)

  pdf.addPage()
  base64Image = await toPng(capturePage4.value as unknown as HTMLElement, {
    pixelRatio: 2,
    backgroundColor: '#ffffff'
  });
  addImageToPdf(pdf, base64Image)

  pdf.addPage()
  base64Image = await toPng(capturePage5.value as unknown as HTMLElement, {
    pixelRatio: 2,
    backgroundColor: '#ffffff'
  });
  addImageToPdf(pdf, base64Image)
  const filename = sprintDataStore.getCursprintConfig().name + " retrospective results.pdf"
  pdf.save(filename);
}

function addImageToPdf(pdf: jsPDF, image: string) {
  const pageWidth = pdf.internal.pageSize.getWidth();
  const pageHeight = pdf.internal.pageSize.getHeight();

  // 3. Calculate proportional dimensions so the image never stretches
  const imgProps = pdf.getImageProperties(image);
  const ratio = Math.min(pageWidth / imgProps.width, pageHeight / imgProps.height);

  const imgWidth = imgProps.width * ratio;
  const imgHeight = imgProps.height * ratio;

  // Center the image on the PDF page
  const x = (pageWidth - imgWidth) / 2;
  const y = (pageHeight - imgHeight) / 2;
  pdf.addImage(image, 'PNG', x, y, imgWidth, imgHeight);



}







</script>
