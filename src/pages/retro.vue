<script setup lang="ts">
import Breakdown from './breakdown.vue';
import Burndown from './burndown.vue';
import History from './history.vue';
import SprintGoals from './sprintGoals.vue';

</script>
/*
*/

<template>
<SprintGoals></SprintGoals>
<Burndown :graph-type-prop="'All'" :graph-detailed-prop="true" :generate-pdf="true"></Burndown>


<History :edit-history-props="false"></History>
<br /><br />
<Breakdown :retro-mode="true"></Breakdown>
</template>
