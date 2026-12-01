/* cspell:disable */
/* eslint-disable */
import { createDateFromLocalText } from "../utils/utils";

export function getMondayDummyContext() {
  const res = {
    themeConfig: null,
    theme: "light",
    account: { id: "24603989" },
    user: {
      id: "72821851",
      isAdmin: true,
      isGuest: false,
      isViewOnly: false,
      countryCode: "IL",
      currentLanguage: "en",
      timeFormat: "12H",
      timeZoneOffset: 3,
    },
    region: "euc1",
    productKind: "10093110",
    app: { id: 10467866, clientId: "e2cb1e6edb7864a2d824f59dfd0685f4" },
    appVersion: {
      id: 10943131,
      name: "vue test",
      status: "live",
      type: "minor",
      versionData: {
        major: 1,
        minor: 9,
        patch: 0,
        number: 10,
        type: "minor",
        displayNumber: "v10",
      },
    },
    //boardId: 5048014529,
    //boardIds: [5048014529],
    boardId: 1647137427,
    boardIds: [1647137427],
    boardViewId: 32801439,
    viewMode: "fullScreen",
    instanceId: 32801439,
    instanceType: "board_view",
    workspaceId: 2460329,
    appFeature: { type: "AppFeatureBoardView", name: "Vue board view" },
    permissions: {
      approvedScopes: [
        "me:read",
        "boards:read",
        "docs:read",
        "workspaces:read",
        "users:read",
        "account:read",
        "updates:read",
        "assets:read",
        "tags:read",
        "teams:read",
        "webhooks:read",
      ],
      requiredScopes: [
        "me:read",
        "boards:read",
        "docs:read",
        "workspaces:read",
        "users:read",
        "account:read",
        "updates:read",
        "assets:read",
        "tags:read",
        "teams:read",
        "webhooks:read",
      ],
    },
  };
  return res;
}


export function getDummyIdsList() {
  const res = {
    data: {
      boards: [
        {
          items_page: {

            items: [
              {
                id: "3332405718",
              },
              {
                id: "3291809622",
              },
              {
                id: "3361670687",
              },
              {
                id: "3291921464",
              },

            ],
          },
        },
      ],
    },
  };
  return res;
}

export function getMondayDummyBoardItems() {
  const res = {
  "data": {
    "items": [
      {
        "id": "3208302220",
        "name": "🎨 Tournaments - Only UI",
        "column_values": [
          {
            "column": {
              "id": "subtasks_mkrmtgvm",
              "title": "Subitems"
            },
            "text": null
          },
          {
            "id": "color_mm5fb7mm",
            "label": "Pending",
            "updated_at": "2026-09-13T11:10:02+00:00",
            "column": {
              "id": "color_mm5fb7mm",
              "title": "Planning Status"
            },
            "text": "Pending"
          },
          {
            "id": "color_mm5fx8bd",
            "label": "Feature",
            "updated_at": "2026-09-06T14:09:14+00:00",
            "column": {
              "id": "color_mm5fx8bd",
              "title": "Issue Type"
            },
            "text": "Feature"
          },
          {
            "id": "color_mm5fnp1x",
            "label": "L",
            "updated_at": "2026-09-08T10:16:30+00:00",
            "column": {
              "id": "color_mm5fnp1x",
              "title": "Size Estimation"
            },
            "text": "L"
          },
          {
            "id": "color_mm5fj7av",
            "label": "Lobby",
            "updated_at": "2026-09-06T14:22:51+00:00",
            "column": {
              "id": "color_mm5fj7av",
              "title": "Domain"
            },
            "text": "Lobby"
          },
          {
            "id": "color_mm5fqavz",
            "label": "Game Content",
            "updated_at": "2026-09-06T14:23:17+00:00",
            "column": {
              "id": "color_mm5fqavz",
              "title": "Strategic Category"
            },
            "text": "Game Content"
          },
          {
            "id": "color_mm5k7m7a",
            "label": "Target",
            "updated_at": "2026-09-07T13:07:01+00:00",
            "column": {
              "id": "color_mm5k7m7a",
              "title": "Sprint Goal"
            },
            "text": "Target"
          },
          {
            "column": {
              "id": "person",
              "title": "Assigned"
            },
            "text": "Katerina sayko"
          }
        ],
        "subitems": [
          {
            "id": "3208394085",
            "name": "🎨Tournament Lobby Entry icon",
            "parent_item": {
              "id": "3208302220",
              "name": "🎨 Tournaments - Only UI"
            },
            "column_values": [
              {
                "column": {
                  "id": "subtasks_mkrmtgvm",
                  "title": "Subitems"
                },
                "text": null
              },
              {
                "id": "color_mm5fb7mm",
                "label": "Pending",
                "updated_at": "2026-09-14T08:31:16+00:00",
                "column": {
                  "id": "color_mm5fb7mm",
                  "title": "Planning Status"
                },
                "text": "Pending"
              },
              {
                "id": "color_mm5fx8bd",
                "label": "Epic",
                "updated_at": "2026-09-06T14:22:45+00:00",
                "column": {
                  "id": "color_mm5fx8bd",
                  "title": "Issue Type"
                },
                "text": "Epic"
              },
              {
                "id": "color_mm5fnp1x",
                "label": "S",
                "updated_at": "2026-09-08T10:14:32+00:00",
                "column": {
                  "id": "color_mm5fnp1x",
                  "title": "Size Estimation"
                },
                "text": "S"
              },
              {
                "id": "color_mm5fj7av",
                "label": "Lobby",
                "updated_at": "2026-09-06T14:22:51+00:00",
                "column": {
                  "id": "color_mm5fj7av",
                  "title": "Domain"
                },
                "text": "Lobby"
              },
              {
                "id": "color_mm5fqavz",
                "label": "Game Content",
                "updated_at": "2026-11-17T09:21:02+00:00",
                "column": {
                  "id": "color_mm5fqavz",
                  "title": "Strategic Category"
                },
                "text": "Game Content"
              },
              {
                "id": "color_mm5k7m7a",
                "label": "Target",
                "updated_at": "2026-11-17T09:21:03+00:00",
                "column": {
                  "id": "color_mm5k7m7a",
                  "title": "Sprint Goal"
                },
                "text": "Target"
              },
              {
                "column": {
                  "id": "person",
                  "title": "Assigned"
                },
                "text": "Katerina sayko"
              }
            ],
            "subitems": []
          },
          {
            "id": "3208397846",
            "name": "🎨 Tournament Bracket & Progress",
            "parent_item": {
              "id": "3208302220",
              "name": "🎨 Tournaments - Only UI"
            },
            "column_values": [
              {
                "column": {
                  "id": "subtasks_mkrmtgvm",
                  "title": "Subitems"
                },
                "text": null
              },
              {
                "id": "color_mm5fb7mm",
                "label": "Pending",
                "updated_at": "2026-09-14T08:31:16+00:00",
                "column": {
                  "id": "color_mm5fb7mm",
                  "title": "Planning Status"
                },
                "text": "Pending"
              },
              {
                "id": "color_mm5fx8bd",
                "label": "Epic",
                "updated_at": "2026-09-06T14:22:45+00:00",
                "column": {
                  "id": "color_mm5fx8bd",
                  "title": "Issue Type"
                },
                "text": "Epic"
              },
              {
                "id": "color_mm5fnp1x",
                "label": "M",
                "updated_at": "2026-09-08T10:16:25+00:00",
                "column": {
                  "id": "color_mm5fnp1x",
                  "title": "Size Estimation"
                },
                "text": "M"
              },
              {
                "id": "color_mm5fj7av",
                "label": "Lobby",
                "updated_at": "2026-09-06T14:22:51+00:00",
                "column": {
                  "id": "color_mm5fj7av",
                  "title": "Domain"
                },
                "text": "Lobby"
              },
              {
                "id": "color_mm5fqavz",
                "label": "Game Content",
                "updated_at": "2026-11-17T09:21:02+00:00",
                "column": {
                  "id": "color_mm5fqavz",
                  "title": "Strategic Category"
                },
                "text": "Game Content"
              },
              {
                "id": "color_mm5k7m7a",
                "label": "Target",
                "updated_at": "2026-11-17T09:21:03+00:00",
                "column": {
                  "id": "color_mm5k7m7a",
                  "title": "Sprint Goal"
                },
                "text": "Target"
              },
              {
                "column": {
                  "id": "person",
                  "title": "Assigned"
                },
                "text": "Katerina sayko"
              }
            ],
            "subitems": []
          },
          {
            "id": "3208403299",
            "name": "🎨 Tournament Entry Popup",
            "parent_item": {
              "id": "3208302220",
              "name": "🎨 Tournaments - Only UI"
            },
            "column_values": [
              {
                "column": {
                  "id": "subtasks_mkrmtgvm",
                  "title": "Subitems"
                },
                "text": null
              },
              {
                "id": "color_mm5fb7mm",
                "label": "Pending",
                "updated_at": "2026-09-14T08:31:16+00:00",
                "column": {
                  "id": "color_mm5fb7mm",
                  "title": "Planning Status"
                },
                "text": "Pending"
              },
              {
                "id": "color_mm5fx8bd",
                "label": "Epic",
                "updated_at": "2026-09-06T14:22:45+00:00",
                "column": {
                  "id": "color_mm5fx8bd",
                  "title": "Issue Type"
                },
                "text": "Epic"
              },
              {
                "id": "color_mm5fnp1x",
                "label": "S",
                "updated_at": "2026-09-08T10:14:39+00:00",
                "column": {
                  "id": "color_mm5fnp1x",
                  "title": "Size Estimation"
                },
                "text": "S"
              },
              {
                "id": "color_mm5fj7av",
                "label": "Lobby",
                "updated_at": "2026-09-06T14:22:51+00:00",
                "column": {
                  "id": "color_mm5fj7av",
                  "title": "Domain"
                },
                "text": "Lobby"
              },
              {
                "id": "color_mm5fqavz",
                "label": "Game Content",
                "updated_at": "2026-11-17T09:21:02+00:00",
                "column": {
                  "id": "color_mm5fqavz",
                  "title": "Strategic Category"
                },
                "text": "Game Content"
              },
              {
                "id": "color_mm5k7m7a",
                "label": "Target",
                "updated_at": "2026-11-17T09:21:03+00:00",
                "column": {
                  "id": "color_mm5k7m7a",
                  "title": "Sprint Goal"
                },
                "text": "Target"
              },
              {
                "column": {
                  "id": "person",
                  "title": "Assigned"
                },
                "text": "Katerina sayko"
              }
            ],
            "subitems": []
          },
          {
            "id": "3208409326",
            "name": "🎨Tournament Winner & Reward Opening",
            "parent_item": {
              "id": "3208302220",
              "name": "🎨 Tournaments - Only UI"
            },
            "column_values": [
              {
                "column": {
                  "id": "subtasks_mkrmtgvm",
                  "title": "Subitems"
                },
                "text": null
              },
              {
                "id": "color_mm5fb7mm",
                "label": "Pending",
                "updated_at": "2026-09-14T08:31:16+00:00",
                "column": {
                  "id": "color_mm5fb7mm",
                  "title": "Planning Status"
                },
                "text": "Pending"
              },
              {
                "id": "color_mm5fx8bd",
                "label": "Epic",
                "updated_at": "2026-09-06T14:22:45+00:00",
                "column": {
                  "id": "color_mm5fx8bd",
                  "title": "Issue Type"
                },
                "text": "Epic"
              },
              {
                "id": "color_mm5fnp1x",
                "label": "S",
                "updated_at": "2026-09-08T10:16:03+00:00",
                "column": {
                  "id": "color_mm5fnp1x",
                  "title": "Size Estimation"
                },
                "text": "S"
              },
              {
                "id": "color_mm5fj7av",
                "label": "Lobby",
                "updated_at": "2026-09-06T14:22:51+00:00",
                "column": {
                  "id": "color_mm5fj7av",
                  "title": "Domain"
                },
                "text": "Lobby"
              },
              {
                "id": "color_mm5fqavz",
                "label": "Game Content",
                "updated_at": "2026-11-17T09:21:02+00:00",
                "column": {
                  "id": "color_mm5fqavz",
                  "title": "Strategic Category"
                },
                "text": "Game Content"
              },
              {
                "id": "color_mm5k7m7a",
                "label": "Target",
                "updated_at": "2026-11-17T09:21:03+00:00",
                "column": {
                  "id": "color_mm5k7m7a",
                  "title": "Sprint Goal"
                },
                "text": "Target"
              },
              {
                "column": {
                  "id": "person",
                  "title": "Assigned"
                },
                "text": "Katerina sayko"
              }
            ],
            "subitems": []
          }
        ]
      },
      {
        "id": "3260328957",
        "name": "FTUE Stage 2–3 Learning Split - dev",
        "column_values": [
          {
            "column": {
              "id": "subtasks_mkrmtgvm",
              "title": "Subitems"
            },
            "text": null
          },
          {
            "id": "color_mm5fb7mm",
            "label": "Pending",
            "updated_at": null,
            "column": {
              "id": "color_mm5fb7mm",
              "title": "Planning Status"
            },
            "text": "Pending"
          },
          {
            "id": "color_mm5fx8bd",
            "label": "Feature",
            "updated_at": "2026-10-05T08:42:20+00:00",
            "column": {
              "id": "color_mm5fx8bd",
              "title": "Issue Type"
            },
            "text": "Feature"
          },
          {
            "id": "color_mm5fnp1x",
            "label": "xL",
            "updated_at": "2026-10-07T21:00:24+00:00",
            "column": {
              "id": "color_mm5fnp1x",
              "title": "Size Estimation"
            },
            "text": "xL"
          },
          {
            "id": "color_mm5fj7av",
            "label": "Onboarding",
            "updated_at": "2026-10-04T22:14:30+00:00",
            "column": {
              "id": "color_mm5fj7av",
              "title": "Domain"
            },
            "text": "Onboarding"
          },
          {
            "id": "color_mm5fqavz",
            "label": "User Needs",
            "updated_at": "2026-10-04T22:14:37+00:00",
            "column": {
              "id": "color_mm5fqavz",
              "title": "Strategic Category"
            },
            "text": "User Needs"
          },
          {
            "id": "color_mm5k7m7a",
            "label": "Minimum",
            "updated_at": "2026-10-04T22:14:40+00:00",
            "column": {
              "id": "color_mm5k7m7a",
              "title": "Sprint Goal"
            },
            "text": "Minimum"
          },
          {
            "column": {
              "id": "person",
              "title": "Assigned"
            },
            "text": "Asaf Bashari"
          }
        ],
        "subitems": [
          {
            "id": "3260317509",
            "name": "Move Booster Unlock to Stage 3",
            "parent_item": {
              "id": "3260328957",
              "name": "FTUE Stage 2–3 Learning Split - dev"
            },
            "column_values": [
              {
                "column": {
                  "id": "subtasks_mkrmtgvm",
                  "title": "Subitems"
                },
                "text": null
              },
              {
                "id": "color_mm5fb7mm",
                "label": "Pending",
                "updated_at": null,
                "column": {
                  "id": "color_mm5fb7mm",
                  "title": "Planning Status"
                },
                "text": "Pending"
              },
              {
                "id": "color_mm5fx8bd",
                "label": "Epic",
                "updated_at": "2026-10-05T08:42:21+00:00",
                "column": {
                  "id": "color_mm5fx8bd",
                  "title": "Issue Type"
                },
                "text": "Epic"
              },
              {
                "id": "color_mm5fnp1x",
                "label": "L",
                "updated_at": "2026-10-07T20:58:38+00:00",
                "column": {
                  "id": "color_mm5fnp1x",
                  "title": "Size Estimation"
                },
                "text": "L"
              },
              {
                "id": "color_mm5fj7av",
                "label": "Onboarding",
                "updated_at": "2026-10-04T22:29:29+00:00",
                "column": {
                  "id": "color_mm5fj7av",
                  "title": "Domain"
                },
                "text": "Onboarding"
              },
              {
                "id": "color_mm5fqavz",
                "label": "User Needs",
                "updated_at": "2026-10-04T22:29:27+00:00",
                "column": {
                  "id": "color_mm5fqavz",
                  "title": "Strategic Category"
                },
                "text": "XXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXX"
              },
              {
                "id": "color_mm5k7m7a",
                "label": "Minimum",
                "updated_at": "2026-10-04T22:29:30+00:00",
                "column": {
                  "id": "color_mm5k7m7a",
                  "title": "Sprint Goal"
                },
                "text": "Minimum"
              },
              {
                "column": {
                  "id": "person",
                  "title": "Assigned"
                },
                "text": "Asaf Bashari"
              }
            ],
            "subitems": []
          },
          {
            "id": "3260329051",
            "name": "PvP Learning Only",
            "parent_item": {
              "id": "3260328957",
              "name": "FTUE Stage 2–3 Learning Split - dev"
            },
            "column_values": [
              {
                "column": {
                  "id": "subtasks_mkrmtgvm",
                  "title": "Subitems"
                },
                "text": null
              },
              {
                "id": "color_mm5fb7mm",
                "label": "Pending",
                "updated_at": null,
                "column": {
                  "id": "color_mm5fb7mm",
                  "title": "Planning Status"
                },
                "text": "Pending"
              },
              {
                "id": "color_mm5fx8bd",
                "label": "Epic",
                "updated_at": "2026-10-05T08:42:21+00:00",
                "column": {
                  "id": "color_mm5fx8bd",
                  "title": "Issue Type"
                },
                "text": "Epic"
              },
              {
                "id": "color_mm5fnp1x",
                "label": "S",
                "updated_at": "2026-10-07T20:59:27+00:00",
                "column": {
                  "id": "color_mm5fnp1x",
                  "title": "Size Estimation"
                },
                "text": "S"
              },
              {
                "id": "color_mm5fj7av",
                "label": "Onboarding",
                "updated_at": "2026-10-04T22:29:29+00:00",
                "column": {
                  "id": "color_mm5fj7av",
                  "title": "Domain"
                },
                "text": "Onboarding"
              },
              {
                "id": "color_mm5fqavz",
                "label": "User Needs",
                "updated_at": "2026-10-04T22:29:27+00:00",
                "column": {
                  "id": "color_mm5fqavz",
                  "title": "Strategic Category"
                },
                "text": "User Needs"
              },
              {
                "id": "color_mm5k7m7a",
                "label": "Minimum",
                "updated_at": "2026-10-04T22:29:30+00:00",
                "column": {
                  "id": "color_mm5k7m7a",
                  "title": "Sprint Goal"
                },
                "text": "Minimum"
              },
              {
                "column": {
                  "id": "person",
                  "title": "Assigned"
                },
                "text": "Asaf Bashari"
              }
            ],
            "subitems": []
          },
          {
            "id": "3260329060",
            "name": "Booster Learning",
            "parent_item": {
              "id": "3260328957",
              "name": "FTUE Stage 2–3 Learning Split - dev"
            },
            "column_values": [
              {
                "column": {
                  "id": "subtasks_mkrmtgvm",
                  "title": "Subitems"
                },
                "text": null
              },
              {
                "id": "color_mm5fb7mm",
                "label": "Pending",
                "updated_at": null,
                "column": {
                  "id": "color_mm5fb7mm",
                  "title": "Planning Status"
                },
                "text": "Pending"
              },
              {
                "id": "color_mm5fx8bd",
                "label": "Epic",
                "updated_at": "2026-10-05T08:42:21+00:00",
                "column": {
                  "id": "color_mm5fx8bd",
                  "title": "Issue Type"
                },
                "text": "Epic"
              },
              {
                "id": "color_mm5fnp1x",
                "label": "S",
                "updated_at": "2026-10-07T21:00:19+00:00",
                "column": {
                  "id": "color_mm5fnp1x",
                  "title": "Size Estimation"
                },
                "text": "S"
              },
              {
                "id": "color_mm5fj7av",
                "label": "Onboarding",
                "updated_at": "2026-10-04T22:29:29+00:00",
                "column": {
                  "id": "color_mm5fj7av",
                  "title": "Domain"
                },
                "text": "Onboarding"
              },
              {
                "id": "color_mm5fqavz",
                "label": "User Needs",
                "updated_at": "2026-10-04T22:29:27+00:00",
                "column": {
                  "id": "color_mm5fqavz",
                  "title": "Strategic Category"
                },
                "text": "User Needs"
              },
              {
                "id": "color_mm5k7m7a",
                "label": "Minimum",
                "updated_at": "2026-10-04T22:29:30+00:00",
                "column": {
                  "id": "color_mm5k7m7a",
                  "title": "Sprint Goal"
                },
                "text": "Minimum"
              },
              {
                "column": {
                  "id": "person",
                  "title": "Assigned"
                },
                "text": "Asaf Bashari"
              }
            ],
            "subitems": []
          },
          {
            "id": "3268667728",
            "name": "Rebuild Sequence 3",
            "parent_item": {
              "id": "3260317509",
              "name": "Move Booster Unlock to Stage 3"
            },
            "column_values": [
              {
                "column": {
                  "id": "subtasks_mkrmtgvm",
                  "title": "Subitems"
                },
                "text": null
              },
              {
                "id": "color_mm5fb7mm",
                "label": "Pending",
                "updated_at": null,
                "column": {
                  "id": "color_mm5fb7mm",
                  "title": "Planning Status"
                },
                "text": "Pending"
              },
              {
                "id": "color_mm5fx8bd",
                "label": "Story",
                "updated_at": "2026-10-08T08:13:44+00:00",
                "column": {
                  "id": "color_mm5fx8bd",
                  "title": "Issue Type"
                },
                "text": "Story"
              },
              {
                "id": "color_mm5fnp1x",
                "label": "S",
                "updated_at": "2026-10-07T20:58:32+00:00",
                "column": {
                  "id": "color_mm5fnp1x",
                  "title": "Size Estimation"
                },
                "text": "S"
              },
              {
                "id": "color_mm5fj7av",
                "label": "Onboarding",
                "updated_at": "2026-10-08T08:13:50+00:00",
                "column": {
                  "id": "color_mm5fj7av",
                  "title": "Domain"
                },
                "text": "Onboarding"
              },
              {
                "id": "color_mm5fqavz",
                "label": "User Needs",
                "updated_at": "2026-10-08T08:13:52+00:00",
                "column": {
                  "id": "color_mm5fqavz",
                  "title": "Strategic Category"
                },
                "text": "User Needs"
              },
              {
                "id": "color_mm5k7m7a",
                "label": "Minimum",
                "updated_at": "2026-10-08T08:13:53+00:00",
                "column": {
                  "id": "color_mm5k7m7a",
                  "title": "Sprint Goal"
                },
                "text": "Minimum"
              },
              {
                "column": {
                  "id": "person",
                  "title": "Assigned"
                },
                "text": ""
              }
            ],
            "subitems": []
          },
          {
            "id": "3268670895",
            "name": "Change lobby sequence between stages",
            "parent_item": {
              "id": "3260317509",
              "name": "Move Booster Unlock to Stage 3"
            },
            "column_values": [
              {
                "column": {
                  "id": "subtasks_mkrmtgvm",
                  "title": "Subitems"
                },
                "text": null
              },
              {
                "id": "color_mm5fb7mm",
                "label": "Pending",
                "updated_at": null,
                "column": {
                  "id": "color_mm5fb7mm",
                  "title": "Planning Status"
                },
                "text": "Pending"
              },
              {
                "id": "color_mm5fx8bd",
                "label": "Story",
                "updated_at": "2026-10-08T08:13:44+00:00",
                "column": {
                  "id": "color_mm5fx8bd",
                  "title": "Issue Type"
                },
                "text": "Story"
              },
              {
                "id": "color_mm5fnp1x",
                "label": "xS",
                "updated_at": "2026-10-07T20:58:28+00:00",
                "column": {
                  "id": "color_mm5fnp1x",
                  "title": "Size Estimation"
                },
                "text": "xS"
              },
              {
                "id": "color_mm5fj7av",
                "label": "Onboarding",
                "updated_at": "2026-10-08T08:13:50+00:00",
                "column": {
                  "id": "color_mm5fj7av",
                  "title": "Domain"
                },
                "text": "Onboarding"
              },
              {
                "id": "color_mm5fqavz",
                "label": "User Needs",
                "updated_at": "2026-10-08T08:13:52+00:00",
                "column": {
                  "id": "color_mm5fqavz",
                  "title": "Strategic Category"
                },
                "text": "User Needs"
              },
              {
                "id": "color_mm5k7m7a",
                "label": "Minimum",
                "updated_at": "2026-10-08T08:13:53+00:00",
                "column": {
                  "id": "color_mm5k7m7a",
                  "title": "Sprint Goal"
                },
                "text": "Minimum"
              },
              {
                "column": {
                  "id": "person",
                  "title": "Assigned"
                },
                "text": ""
              }
            ],
            "subitems": []
          },
          {
            "id": "3268674515",
            "name": "Rebuild Sequence 2",
            "parent_item": {
              "id": "3260317509",
              "name": "Move Booster Unlock to Stage 3"
            },
            "column_values": [
              {
                "column": {
                  "id": "subtasks_mkrmtgvm",
                  "title": "Subitems"
                },
                "text": null
              },
              {
                "id": "color_mm5fb7mm",
                "label": "Pending",
                "updated_at": null,
                "column": {
                  "id": "color_mm5fb7mm",
                  "title": "Planning Status"
                },
                "text": "Pending"
              },
              {
                "id": "color_mm5fx8bd",
                "label": "Story",
                "updated_at": "2026-10-08T08:13:44+00:00",
                "column": {
                  "id": "color_mm5fx8bd",
                  "title": "Issue Type"
                },
                "text": "Story"
              },
              {
                "id": "color_mm5fnp1x",
                "label": "S",
                "updated_at": "2026-10-07T20:58:34+00:00",
                "column": {
                  "id": "color_mm5fnp1x",
                  "title": "Size Estimation"
                },
                "text": "S"
              },
              {
                "id": "color_mm5fj7av",
                "label": "Onboarding",
                "updated_at": "2026-10-08T08:13:50+00:00",
                "column": {
                  "id": "color_mm5fj7av",
                  "title": "Domain"
                },
                "text": "Onboarding"
              },
              {
                "id": "color_mm5fqavz",
                "label": "User Needs",
                "updated_at": "2026-10-08T08:13:52+00:00",
                "column": {
                  "id": "color_mm5fqavz",
                  "title": "Strategic Category"
                },
                "text": "User Needs"
              },
              {
                "id": "color_mm5k7m7a",
                "label": "Minimum",
                "updated_at": "2026-10-08T08:13:53+00:00",
                "column": {
                  "id": "color_mm5k7m7a",
                  "title": "Sprint Goal"
                },
                "text": "Minimum"
              },
              {
                "column": {
                  "id": "person",
                  "title": "Assigned"
                },
                "text": ""
              }
            ],
            "subitems": []
          }
        ]
      },
      {
        "id": "3260332011",
        "name": "Daily Rewards - Dev",
        "column_values": [
          {
            "column": {
              "id": "subtasks_mkrmtgvm",
              "title": "Subitems"
            },
            "text": null
          },
          {
            "id": "color_mm5fb7mm",
            "label": "Pending",
            "updated_at": null,
            "column": {
              "id": "color_mm5fb7mm",
              "title": "Planning Status"
            },
            "text": "Pending"
          },
          {
            "id": "color_mm5fx8bd",
            "label": "Feature",
            "updated_at": "2026-10-04T21:44:41+00:00",
            "column": {
              "id": "color_mm5fx8bd",
              "title": "Issue Type"
            },
            "text": "Feature"
          },
          {
            "id": "color_mm5fnp1x",
            "label": "How Many Coffees Do I need? ☕",
            "updated_at": null,
            "column": {
              "id": "color_mm5fnp1x",
              "title": "Size Estimation"
            },
            "text": "How Many Coffees Do I need? ☕"
          },
          {
            "id": "color_mm5fj7av",
            "label": "Lobby",
            "updated_at": "2026-10-04T21:44:15+00:00",
            "column": {
              "id": "color_mm5fj7av",
              "title": "Domain"
            },
            "text": "Lobby"
          },
          {
            "id": "color_mm5fqavz",
            "label": "Monetization\\Data",
            "updated_at": "2026-10-04T21:44:17+00:00",
            "column": {
              "id": "color_mm5fqavz",
              "title": "Strategic Category"
            },
            "text": "Monetization\\Data"
          },
          {
            "id": "color_mm5k7m7a",
            "label": "Target",
            "updated_at": "2026-10-04T21:44:36+00:00",
            "column": {
              "id": "color_mm5k7m7a",
              "title": "Sprint Goal"
            },
            "text": "Target"
          },
          {
            "column": {
              "id": "person",
              "title": "Assigned"
            },
            "text": ""
          }
        ],
        "subitems": []
      },
      {
        "id": "3260336648",
        "name": "Track Merges & Sales in FTUE Stages 2–3",
        "column_values": [
          {
            "column": {
              "id": "subtasks_mkrmtgvm",
              "title": "Subitems"
            },
            "text": null
          },
          {
            "id": "color_mm5fb7mm",
            "label": "Pending",
            "updated_at": null,
            "column": {
              "id": "color_mm5fb7mm",
              "title": "Planning Status"
            },
            "text": "Pending"
          },
          {
            "id": "color_mm5fx8bd",
            "label": "Feature",
            "updated_at": "2026-10-05T08:41:54+00:00",
            "column": {
              "id": "color_mm5fx8bd",
              "title": "Issue Type"
            },
            "text": "Feature"
          },
          {
            "id": "color_mm5fnp1x",
            "label": "xS",
            "updated_at": "2026-10-07T20:54:32+00:00",
            "column": {
              "id": "color_mm5fnp1x",
              "title": "Size Estimation"
            },
            "text": "xS"
          },
          {
            "id": "color_mm5fj7av",
            "label": "Onboarding",
            "updated_at": "2026-10-04T22:36:03+00:00",
            "column": {
              "id": "color_mm5fj7av",
              "title": "Domain"
            },
            "text": "Onboarding"
          },
          {
            "id": "color_mm5fqavz",
            "label": "Monetization\\Data",
            "updated_at": "2026-10-04T22:36:09+00:00",
            "column": {
              "id": "color_mm5fqavz",
              "title": "Strategic Category"
            },
            "text": "Monetization\\Data"
          },
          {
            "id": "color_mm5k7m7a",
            "label": "Minimum",
            "updated_at": "2026-10-04T22:36:11+00:00",
            "column": {
              "id": "color_mm5k7m7a",
              "title": "Sprint Goal"
            },
            "text": "Minimum"
          },
          {
            "column": {
              "id": "person",
              "title": "Assigned"
            },
            "text": "Asaf Bashari"
          }
        ],
        "subitems": []
      },
      {
        "id": "3260342113",
        "name": "Add Recovery Guidance to FTUE Stage 2",
        "column_values": [
          {
            "column": {
              "id": "subtasks_mkrmtgvm",
              "title": "Subitems"
            },
            "text": null
          },
          {
            "id": "color_mm5fb7mm",
            "label": "Pending",
            "updated_at": null,
            "column": {
              "id": "color_mm5fb7mm",
              "title": "Planning Status"
            },
            "text": "Pending"
          },
          {
            "id": "color_mm5fx8bd",
            "label": "Feature",
            "updated_at": "2026-10-04T22:41:08+00:00",
            "column": {
              "id": "color_mm5fx8bd",
              "title": "Issue Type"
            },
            "text": "Feature"
          },
          {
            "id": "color_mm5fnp1x",
            "label": "M",
            "updated_at": "2026-10-07T21:04:57+00:00",
            "column": {
              "id": "color_mm5fnp1x",
              "title": "Size Estimation"
            },
            "text": "M"
          },
          {
            "id": "color_mm5fj7av",
            "label": "Onboarding",
            "updated_at": "2026-10-04T22:41:10+00:00",
            "column": {
              "id": "color_mm5fj7av",
              "title": "Domain"
            },
            "text": "Onboarding"
          },
          {
            "id": "color_mm5fqavz",
            "label": "User Needs",
            "updated_at": "2026-10-04T22:41:12+00:00",
            "column": {
              "id": "color_mm5fqavz",
              "title": "Strategic Category"
            },
            "text": "User Needs"
          },
          {
            "id": "color_mm5k7m7a",
            "label": "Minimum",
            "updated_at": "2026-10-04T22:41:14+00:00",
            "column": {
              "id": "color_mm5k7m7a",
              "title": "Sprint Goal"
            },
            "text": "Minimum"
          },
          {
            "column": {
              "id": "person",
              "title": "Assigned"
            },
            "text": "Asaf Bashari"
          }
        ],
        "subitems": [
          {
            "id": "3268675474",
            "name": "Add timer watchdog for player actions",
            "parent_item": {
              "id": "3260342113",
              "name": "Add Recovery Guidance to FTUE Stage 2"
            },
            "column_values": [
              {
                "column": {
                  "id": "subtasks_mkrmtgvm",
                  "title": "Subitems"
                },
                "text": null
              },
              {
                "id": "color_mm5fb7mm",
                "label": "Pending",
                "updated_at": null,
                "column": {
                  "id": "color_mm5fb7mm",
                  "title": "Planning Status"
                },
                "text": "Pending"
              },
              {
                "id": "color_mm5fx8bd",
                "label": "Story",
                "updated_at": "2026-10-08T08:10:57+00:00",
                "column": {
                  "id": "color_mm5fx8bd",
                  "title": "Issue Type"
                },
                "text": "Story"
              },
              {
                "id": "color_mm5fnp1x",
                "label": "S",
                "updated_at": "2026-10-07T21:04:54+00:00",
                "column": {
                  "id": "color_mm5fnp1x",
                  "title": "Size Estimation"
                },
                "text": "S"
              },
              {
                "id": "color_mm5fj7av",
                "label": "Onboarding",
                "updated_at": "2026-10-08T08:10:58+00:00",
                "column": {
                  "id": "color_mm5fj7av",
                  "title": "Domain"
                },
                "text": "Onboarding"
              },
              {
                "id": "color_mm5fqavz",
                "label": "User Needs",
                "updated_at": "2026-10-08T08:11:00+00:00",
                "column": {
                  "id": "color_mm5fqavz",
                  "title": "Strategic Category"
                },
                "text": "User Needs"
              },
              {
                "id": "color_mm5k7m7a",
                "label": "Minimum",
                "updated_at": "2026-10-08T08:11:02+00:00",
                "column": {
                  "id": "color_mm5k7m7a",
                  "title": "Sprint Goal"
                },
                "text": "Minimum"
              },
              {
                "column": {
                  "id": "person",
                  "title": "Assigned"
                },
                "text": "Asaf Bashari"
              }
            ],
            "subitems": []
          },
          {
            "id": "3268683214",
            "name": "Force specific hint actions",
            "parent_item": {
              "id": "3260342113",
              "name": "Add Recovery Guidance to FTUE Stage 2"
            },
            "column_values": [
              {
                "column": {
                  "id": "subtasks_mkrmtgvm",
                  "title": "Subitems"
                },
                "text": null
              },
              {
                "id": "color_mm5fb7mm",
                "label": "Pending",
                "updated_at": null,
                "column": {
                  "id": "color_mm5fb7mm",
                  "title": "Planning Status"
                },
                "text": "Pending"
              },
              {
                "id": "color_mm5fx8bd",
                "label": "Story",
                "updated_at": "2026-10-08T08:10:57+00:00",
                "column": {
                  "id": "color_mm5fx8bd",
                  "title": "Issue Type"
                },
                "text": "Story"
              },
              {
                "id": "color_mm5fnp1x",
                "label": "xS",
                "updated_at": "2026-10-07T21:04:56+00:00",
                "column": {
                  "id": "color_mm5fnp1x",
                  "title": "Size Estimation"
                },
                "text": "xS"
              },
              {
                "id": "color_mm5fj7av",
                "label": "Onboarding",
                "updated_at": "2026-10-08T08:10:58+00:00",
                "column": {
                  "id": "color_mm5fj7av",
                  "title": "Domain"
                },
                "text": "Onboarding"
              },
              {
                "id": "color_mm5fqavz",
                "label": "User Needs",
                "updated_at": "2026-10-08T08:11:00+00:00",
                "column": {
                  "id": "color_mm5fqavz",
                  "title": "Strategic Category"
                },
                "text": "User Needs"
              },
              {
                "id": "color_mm5k7m7a",
                "label": "Minimum",
                "updated_at": "2026-10-08T08:11:02+00:00",
                "column": {
                  "id": "color_mm5k7m7a",
                  "title": "Sprint Goal"
                },
                "text": "Minimum"
              },
              {
                "column": {
                  "id": "person",
                  "title": "Assigned"
                },
                "text": "Asaf Bashari"
              }
            ],
            "subitems": []
          }
        ]
      },
      {
        "id": "3260342672",
        "name": "Fix Mio Lobby Idle Animation - Dev",
        "column_values": [
          {
            "column": {
              "id": "subtasks_mkrmtgvm",
              "title": "Subitems"
            },
            "text": null
          },
          {
            "id": "color_mm5fb7mm",
            "label": "Pending",
            "updated_at": null,
            "column": {
              "id": "color_mm5fb7mm",
              "title": "Planning Status"
            },
            "text": "Pending"
          },
          {
            "id": "color_mm5fx8bd",
            "label": "Bug",
            "updated_at": "2026-10-04T22:52:50+00:00",
            "column": {
              "id": "color_mm5fx8bd",
              "title": "Issue Type"
            },
            "text": "Bug"
          },
          {
            "id": "color_mm5fnp1x",
            "label": "No Effort",
            "updated_at": "2026-10-08T08:12:20+00:00",
            "column": {
              "id": "color_mm5fnp1x",
              "title": "Size Estimation"
            },
            "text": "S"
          },
          {
            "id": "color_mm5fj7av",
            "label": "Lobby",
            "updated_at": "2026-10-04T22:52:53+00:00",
            "column": {
              "id": "color_mm5fj7av",
              "title": "Domain"
            },
            "text": "Lobby"
          },
          {
            "id": "color_mm5fqavz",
            "label": "Disruption",
            "updated_at": "2026-10-04T22:52:57+00:00",
            "column": {
              "id": "color_mm5fqavz",
              "title": "Strategic Category"
            },
            "text": "Disruption"
          },
          {
            "id": "color_mm5k7m7a",
            "label": "Outstanding",
            "updated_at": "2026-10-04T22:52:59+00:00",
            "column": {
              "id": "color_mm5k7m7a",
              "title": "Sprint Goal"
            },
            "text": "Outstanding"
          },
          {
            "column": {
              "id": "person",
              "title": "Assigned"
            },
            "text": "Asaf Bashari"
          }
        ],
        "subitems": []
      },
      {
        "id": "3323162107",
        "name": "🎨Enso Community World (בבנייה - לפשט mvp)",
        "column_values": [
          {
            "column": {
              "id": "subtasks_mkrmtgvm",
              "title": "Subitems"
            },
            "text": null
          },
          {
            "id": "color_mm5fb7mm",
            "label": "Pending",
            "updated_at": null,
            "column": {
              "id": "color_mm5fb7mm",
              "title": "Planning Status"
            },
            "text": "Pending"
          },
          {
            "id": "color_mm5fx8bd",
            "label": "Feature",
            "updated_at": "2026-11-01T21:10:57+00:00",
            "column": {
              "id": "color_mm5fx8bd",
              "title": "Issue Type"
            },
            "text": "Feature"
          },
          {
            "id": "color_mm5fnp1x",
            "label": "How Many Coffees Do I need? ☕",
            "updated_at": null,
            "column": {
              "id": "color_mm5fnp1x",
              "title": "Size Estimation"
            },
            "text": "How Many Coffees Do I need? ☕"
          },
          {
            "id": "color_mm5fj7av",
            "label": "Enso Community",
            "updated_at": "2026-11-01T21:11:39+00:00",
            "column": {
              "id": "color_mm5fj7av",
              "title": "Domain"
            },
            "text": "Enso Community"
          },
          {
            "id": "color_mm5fqavz",
            "label": "Vision",
            "updated_at": "2026-11-01T21:11:08+00:00",
            "column": {
              "id": "color_mm5fqavz",
              "title": "Strategic Category"
            },
            "text": "Vision"
          },
          {
            "id": "color_mm5k7m7a",
            "label": "Minimum",
            "updated_at": "2026-11-01T21:11:00+00:00",
            "column": {
              "id": "color_mm5k7m7a",
              "title": "Sprint Goal"
            },
            "text": "Minimum"
          },
          {
            "column": {
              "id": "person",
              "title": "Assigned"
            },
            "text": ""
          }
        ],
        "subitems": []
      },
      {
        "id": "3328055940",
        "name": "🎨iOS App Store: Search Results & Header Assets",
        "column_values": [
          {
            "column": {
              "id": "subtasks_mkrmtgvm",
              "title": "Subitems"
            },
            "text": null
          },
          {
            "id": "color_mm5fb7mm",
            "label": "Pending",
            "updated_at": null,
            "column": {
              "id": "color_mm5fb7mm",
              "title": "Planning Status"
            },
            "text": "Pending"
          },
          {
            "id": "color_mm5fx8bd",
            "label": "Feature",
            "updated_at": "2026-11-03T13:58:34+00:00",
            "column": {
              "id": "color_mm5fx8bd",
              "title": "Issue Type"
            },
            "text": "Feature"
          },
          {
            "id": "color_mm5fnp1x",
            "label": "M",
            "updated_at": "2026-11-04T13:45:24+00:00",
            "column": {
              "id": "color_mm5fnp1x",
              "title": "Size Estimation"
            },
            "text": "M"
          },
          {
            "id": "color_mm5fj7av",
            "label": "General",
            "updated_at": "2026-11-03T13:58:39+00:00",
            "column": {
              "id": "color_mm5fj7av",
              "title": "Domain"
            },
            "text": "General"
          },
          {
            "id": "color_mm5fqavz",
            "label": "Monetization\\Data",
            "updated_at": "2026-11-03T13:58:41+00:00",
            "column": {
              "id": "color_mm5fqavz",
              "title": "Strategic Category"
            },
            "text": "Monetization\\Data"
          },
          {
            "id": "color_mm5k7m7a",
            "label": "Outstanding",
            "updated_at": "2026-11-03T13:58:43+00:00",
            "column": {
              "id": "color_mm5k7m7a",
              "title": "Sprint Goal"
            },
            "text": "Outstanding"
          },
          {
            "column": {
              "id": "person",
              "title": "Assigned"
            },
            "text": "Katerina sayko"
          }
        ],
        "subitems": [
          {
            "id": "3330600831",
            "name": "header 1",
            "parent_item": {
              "id": "3328055940",
              "name": "🎨iOS App Store: Search Results & Header Assets"
            },
            "column_values": [
              {
                "column": {
                  "id": "subtasks_mkrmtgvm",
                  "title": "Subitems"
                },
                "text": null
              },
              {
                "id": "color_mm5fb7mm",
                "label": "Pending",
                "updated_at": null,
                "column": {
                  "id": "color_mm5fb7mm",
                  "title": "Planning Status"
                },
                "text": "Pending"
              },
              {
                "id": "color_mm5fx8bd",
                "label": "Story",
                "updated_at": "2026-11-05T08:59:04+00:00",
                "column": {
                  "id": "color_mm5fx8bd",
                  "title": "Issue Type"
                },
                "text": "Story"
              },
              {
                "id": "color_mm5fnp1x",
                "label": "S",
                "updated_at": "2026-11-04T13:45:38+00:00",
                "column": {
                  "id": "color_mm5fnp1x",
                  "title": "Size Estimation"
                },
                "text": ""
              },
              {
                "id": "color_mm5fj7av",
                "label": "General",
                "updated_at": "2026-11-16T13:58:22+00:00",
                "column": {
                  "id": "color_mm5fj7av",
                  "title": "Domain"
                },
                "text": "General"
              },
              {
                "id": "color_mm5fqavz",
                "label": "Monetization\\Data",
                "updated_at": "2026-11-16T13:58:23+00:00",
                "column": {
                  "id": "color_mm5fqavz",
                  "title": "Strategic Category"
                },
                "text": "Monetization\\Data"
              },
              {
                "id": "color_mm5k7m7a",
                "label": "Outstanding",
                "updated_at": "2026-11-16T13:58:27+00:00",
                "column": {
                  "id": "color_mm5k7m7a",
                  "title": "Sprint Goal"
                },
                "text": "Outstanding"
              },
              {
                "column": {
                  "id": "person",
                  "title": "Assigned"
                },
                "text": "Katerina sayko"
              }
            ],
            "subitems": []
          },
          {
            "id": "3330618023",
            "name": "header 2",
            "parent_item": {
              "id": "3328055940",
              "name": "🎨iOS App Store: Search Results & Header Assets"
            },
            "column_values": [
              {
                "column": {
                  "id": "subtasks_mkrmtgvm",
                  "title": "Subitems"
                },
                "text": null
              },
              {
                "id": "color_mm5fb7mm",
                "label": "Pending",
                "updated_at": null,
                "column": {
                  "id": "color_mm5fb7mm",
                  "title": "Planning Status"
                },
                "text": "Pending"
              },
              {
                "id": "color_mm5fx8bd",
                "label": "Story",
                "updated_at": "2026-11-05T08:59:09+00:00",
                "column": {
                  "id": "color_mm5fx8bd",
                  "title": "Issue Type"
                },
                "text": "Story"
              },
              {
                "id": "color_mm5fnp1x",
                "label": "S",
                "updated_at": "2026-11-04T13:45:41+00:00",
                "column": {
                  "id": "color_mm5fnp1x",
                  "title": "Size Estimation"
                },
                "text": "S"
              },
              {
                "id": "color_mm5fj7av",
                "label": "General",
                "updated_at": "2026-11-16T13:58:22+00:00",
                "column": {
                  "id": "color_mm5fj7av",
                  "title": "Domain"
                },
                "text": "General"
              },
              {
                "id": "color_mm5fqavz",
                "label": "Monetization\\Data",
                "updated_at": "2026-11-16T13:58:23+00:00",
                "column": {
                  "id": "color_mm5fqavz",
                  "title": "Strategic Category"
                },
                "text": "Monetization\\Data"
              },
              {
                "id": "color_mm5k7m7a",
                "label": "Outstanding",
                "updated_at": "2026-11-16T13:58:27+00:00",
                "column": {
                  "id": "color_mm5k7m7a",
                  "title": "Sprint Goal"
                },
                "text": "Outstanding"
              },
              {
                "column": {
                  "id": "person",
                  "title": "Assigned"
                },
                "text": "Katerina sayko"
              }
            ],
            "subitems": []
          }
        ]
      },
      {
        "id": "3361667240",
        "name": "🎨Splash Screen",
        "column_values": [
          {
            "column": {
              "id": "subtasks_mkrmtgvm",
              "title": "Subitems"
            },
            "text": null
          },
          {
            "id": "color_mm5fb7mm",
            "label": "Pending",
            "updated_at": null,
            "column": {
              "id": "color_mm5fb7mm",
              "title": "Planning Status"
            },
            "text": "Pending"
          },
          {
            "id": "color_mm5fx8bd",
            "label": "Feature",
            "updated_at": "2026-11-16T14:04:58+00:00",
            "column": {
              "id": "color_mm5fx8bd",
              "title": "Issue Type"
            },
            "text": "Feature"
          },
          {
            "id": "color_mm5fnp1x",
            "label": "M",
            "updated_at": "2026-11-19T09:02:58+00:00",
            "column": {
              "id": "color_mm5fnp1x",
              "title": "Size Estimation"
            },
            "text": "M"
          },
          {
            "id": "color_mm5fj7av",
            "label": "General",
            "updated_at": "2026-11-16T14:05:04+00:00",
            "column": {
              "id": "color_mm5fj7av",
              "title": "Domain"
            },
            "text": "General"
          },
          {
            "id": "color_mm5fqavz",
            "label": "Cosmetics",
            "updated_at": "2026-11-16T14:05:06+00:00",
            "column": {
              "id": "color_mm5fqavz",
              "title": "Strategic Category"
            },
            "text": "Cosmetics"
          },
          {
            "id": "color_mm5k7m7a",
            "label": "Outstanding",
            "updated_at": "2026-11-16T14:05:09+00:00",
            "column": {
              "id": "color_mm5k7m7a",
              "title": "Sprint Goal"
            },
            "text": "Outstanding"
          },
          {
            "column": {
              "id": "person",
              "title": "Assigned"
            },
            "text": "Katerina sayko"
          }
        ],
        "subitems": []
      }
    ]
  }
}


  return res;
}
