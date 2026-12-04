const worldTruthFailureModes = {
  "A1": {
    "definition": "The template shifts both target positions forward along the approach direction so that the gripper travels beyond the intended contact point. To avoid a head-on collision, it also shifts the path sideways, allowing the gripper to pass beside the object or brush its edge.",
    "task": "Move pillbottle pad",
    "frames": [
      {
        "file": "A1-0048.png",
        "highlight": [
          300,
          160,
          100
        ]
      },
      {
        "file": "A1-0066.png",
        "highlight": [
          350,
          130,
          110
        ]
      }
    ]
  },
  "A2": {
    "definition": "The program shifts both the approach and contact positions back along the approach direction, so the gripper stops before it touches the object. For example, in a lifting task, the program still issues the planned lift command. The empty gripper rises while the object stays on its support.",
    "task": "Adjust bottle",
    "frames": [
      {
        "file": "A2-0070.png",
        "highlight": [
          380,
          335,
          90
        ]
      },
      {
        "file": "A2-0088.png",
        "highlight": [
          370,
          315,
          100
        ]
      }
    ]
  },
  "A3": {
    "definition": "The program shifts the approach path to one side and keeps the wrist orientation fixed. The gripper misses the intended contact point and may brush another part of the object.",
    "task": "Adjust bottle",
    "frames": [
      {
        "file": "A3-0055.png",
        "highlight": [
          385,
          375,
          85
        ]
      },
      {
        "file": "A3-0103.png",
        "highlight": null
      }
    ]
  },
  "A4": {
    "definition": "The program retains the approach and interaction positions from the original plan but rotates the wrist about one of its local axes by a specified angle. Therefore, the gripper reaches the intended position with its fingers oriented at the wrong angle for the task.",
    "task": "Adjust bottle",
    "frames": [
      {
        "file": "A4-0063.png",
        "highlight": [
          390,
          335,
          95
        ]
      },
      {
        "file": "A4-0117.png",
        "highlight": null
      }
    ]
  },
  "B1": {
    "definition": "The robot arm reaches the grasp position, but the programmed finger opening leaves a gap between the fingers and the object.",
    "task": "Adjust bottle",
    "frames": [
      {
        "file": "B1-0050.png",
        "highlight": [
          342,
          335,
          100
        ]
      },
      {
        "file": "B1-0084.png",
        "highlight": null
      }
    ]
  },
  "B2": {
    "definition": "The program directs the fingers to another grasp point on the same object. For example, the intended grasp point is in the middle of the hammer, but the gripper picks it up by the edge.",
    "task": "Beat block hammer",
    "frames": [
      {
        "file": "B2-0073.png",
        "highlight": [
          345,
          240,
          76
        ]
      },
      {
        "file": "B2-0105.png",
        "highlight": null
      }
    ]
  },
  "B3": {
    "definition": "The template limits finger closure so that the fingers touch the object but the object remains on its support when the robot arm lifts the gripper. For example, the gripper rises empty and the bottle stays on the table throughout the lift. In B4, the bottle leaves the table before slipping from the gripper.",
    "task": "Adjust bottle",
    "frames": [
      {
        "file": "B3-0067.png",
        "highlight": [
          370,
          335,
          95
        ]
      },
      {
        "file": "B3-0105.png",
        "highlight": [
          380,
          300,
          140
        ]
      }
    ]
  },
  "B4": {
    "definition": "The gripper lifts the object, which then slips as the robot arm continues moving without a command to open the gripper. During template construction, the programming agent selects the target gripper opening for the object to be grasped in each task.",
    "task": "Dump bin bigbin",
    "frames": [
      {
        "file": "B4-0078.png",
        "highlight": [
          270,
          330,
          115
        ]
      },
      {
        "file": "B4-0096.png",
        "highlight": [
          350,
          330,
          115
        ]
      }
    ]
  },
  "C1": {
    "definition": "The program opens the gripper before the robot arm completes a motion that requires it to keep its grasp. During transport, the object drops before it reaches its destination.",
    "task": "Move pillbottle pad",
    "frames": [
      {
        "file": "C1-0092.png",
        "highlight": null
      },
      {
        "file": "C1-0103.png",
        "highlight": [
          205,
          135,
          95
        ]
      }
    ]
  },
  "C2": {
    "definition": "The program changes the relative timing of the two robot arms. For example, one robot arm may lag behind during a shared lift. During a handover, one robot arm is still moving the object toward the receiving gripper when that gripper closes too early.",
    "task": "Handover block",
    "frames": [
      {
        "file": "C2-0142.png",
        "highlight": [
          375,
          150,
          90
        ]
      },
      {
        "file": "C2-0190.png",
        "highlight": [
          280,
          120,
          100
        ]
      }
    ]
  },
  "C3": {
    "definition": "The robot arm starts moving an articulated part, but the program shortens the motion. The joint stops short of the position required by the task.",
    "task": "Open laptop",
    "frames": [
      {
        "file": "C3-0020.png",
        "highlight": null
      },
      {
        "file": "C3-0135.png",
        "highlight": [
          345,
          260,
          115
        ]
      }
    ]
  },
  "C4": {
    "definition": "The robot arm turns the object in its grasp, but the object stops short of the required orientation. In placement tasks, the program shortens the turn while preserving the planned placement position.",
    "task": "Place shoe",
    "frames": [
      {
        "file": "C4-0095.png",
        "highlight": null
      },
      {
        "file": "C4-0140.png",
        "highlight": [
          375,
          290,
          90
        ]
      }
    ]
  },
  "D1": {
    "definition": "The program shifts the target position for placing an object, pouring material, or striking a surface. The object or material lands outside the intended region, or the tool strikes the wrong location.",
    "task": "Place cans plasticbox",
    "frames": [
      {
        "file": "D1-0240.png",
        "highlight": [
          510,
          275,
          85
        ]
      },
      {
        "file": "D1-0280.png",
        "highlight": [
          515,
          270,
          85
        ]
      }
    ]
  },
  "D2": {
    "definition": "The program suppresses the command to open the gripper at the destination. The gripper continues to hold the object as the robot arm withdraws.",
    "task": "Place bread skillet",
    "frames": [
      {
        "file": "D2-0135.png",
        "highlight": [
          420,
          210,
          100
        ]
      },
      {
        "file": "D2-0165.png",
        "highlight": [
          430,
          150,
          100
        ]
      }
    ]
  }
};
