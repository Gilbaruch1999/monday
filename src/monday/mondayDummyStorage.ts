/* cspell:disable */

import { Sprint, sprintType } from "@/utils/sprintInfo";
import { createDateFromLocalText } from "@/utils/utils";

export function getMondayDummySprintsConfig(): Sprint[] {
  const dummySprints: Sprint[] = [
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
      name: "Sprint 54",
      duration: 14,
      startDate: createDateFromLocalText("22.11.2026"),
      orgName: "Sprint 53",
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
      name: "Sprint 55",
      duration: 14,
      startDate: createDateFromLocalText("6.12.2026"),
      orgName: "Sprint 53",
      boardid: "1647137427",
      groupid: "group_mm88wsyy",
      workingDays: 10,
      type: sprintType.execution,
      nonWorkingDays: [
        createDateFromLocalText("12.12.2026"),
        createDateFromLocalText("13.12.2026"),
        createDateFromLocalText("19.12.2026"),
        createDateFromLocalText("20.12.2026"),
      ],
    },
  ];

  return dummySprints;
}
