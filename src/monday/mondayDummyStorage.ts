/* cspell:disable */

import { sprintHistory } from "@/utils/historyData";
import { Sprint, sprintType } from "@/utils/sprintInfo";
import { createDateFromLocalText } from "@/utils/utils";

export function getMondayDummySprintsConfig(): Sprint[] {
  const dummySprints: Sprint[] = [
    {
      name: "Sprint 56",
      duration: 14,
      startDate: createDateFromLocalText("20.12.2026"),
      orgName: "Sprint 56",
      boardid: "1647137427",
      groupid: "group_mm9xxxxx",
      workingDays: 10,
      type: sprintType.execution,
      nonWorkingDays: [
        createDateFromLocalText("25.12.2026"),
        createDateFromLocalText("26.12.2026"),
        createDateFromLocalText("1.1.2027"),
        createDateFromLocalText("2.11.2027"),
      ],
    },
    {
      name: "Sprint 55",
      duration: 14,
      startDate: createDateFromLocalText("6.12.2026"),
      orgName: "Sprint 55",
      boardid: "1647137427",
      groupid: "group_mm95e4jh",
      workingDays: 10,
      type: sprintType.execution,
      nonWorkingDays: [
        createDateFromLocalText("11.12.2026"),
        createDateFromLocalText("12.12.2026"),
        createDateFromLocalText("18.12.2026"),
        createDateFromLocalText("19.12.2026"),
      ],
    },
    {
      name: "Sprint 54",
      duration: 14,
      startDate: createDateFromLocalText("22.11.2026"),
      orgName: "Sprint 54",
      boardid: "1647137427",
      groupid: "group_mm88wsyy",
      workingDays: 10,
      type: sprintType.execution,
      nonWorkingDays: [
        createDateFromLocalText("27.11.2026"),
        createDateFromLocalText("28.11.2026"),
        createDateFromLocalText("3.12.2026"),
        createDateFromLocalText("4.12.2026"),
      ],
    },
    {
      name: "Sprint 53",
      duration: 14,
      startDate: createDateFromLocalText("8.11.2026"),
      orgName: "Sprint 53",
      boardid: "1647137427",
      groupid: "group_mm88wsxx",
      workingDays: 10,
      type: sprintType.execution,
      nonWorkingDays: [
        createDateFromLocalText("13.11.2026"),
        createDateFromLocalText("14.11.2026"),
        createDateFromLocalText("20.11.2026"),
        createDateFromLocalText("21.11.2026"),
      ],
    },
    {
      name: "Sprint 52",
      duration: 14,
      startDate: createDateFromLocalText("25.10.2026"),
      orgName: "Sprint 52",
      boardid: "1647137427",
      groupid: "group_mm7tqqt6",
      workingDays: 9,
      type: sprintType.execution,
      nonWorkingDays: [
        createDateFromLocalText("27.10.2026"),
        createDateFromLocalText("30.10.2026"),
        createDateFromLocalText("31.10.2026"),
        createDateFromLocalText("6.11.2026"),
        createDateFromLocalText("7.11.2026"),
      ],
    },
  ];

  return dummySprints;
}

export function getMondayDummyHistory(): sprintHistory[] {
  const ret_val: sprintHistory[] = [
    { sprint: "Sprint 1", velocity: 40, normVelocity: 40, predictability: 80 },
    { sprint: "Sprint 2", velocity: 50, normVelocity: 50, predictability: 67 },
    { sprint: "Sprint 3", velocity: 55, normVelocity: 50, predictability: 82 },
    { sprint: "Sprint 4", velocity: 65, normVelocity: 60, predictability: 93 },
  ];

  return ret_val;
}
