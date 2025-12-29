var APP_DATA = {
  "scenes": [
    {
      "id": "0-dining-copy",
      "name": "DINING copy",
      "levels": [
        {
          "tileSize": 256,
          "size": 256,
          "fallbackOnly": true
        },
        {
          "tileSize": 512,
          "size": 512
        },
        {
          "tileSize": 512,
          "size": 1024
        },
        {
          "tileSize": 512,
          "size": 2048
        }
      ],
      "faceSize": 2048,
      "initialViewParameters": {
        "yaw": 1.0452396381863949,
        "pitch": -0.03993563759614993,
        "fov": 1.2599180821480807
      },
      "linkHotspots": [
        {
          "yaw": 1.7920447427559099,
          "pitch": 0.14386086130229003,
          "rotation": 4.71238898038469,
          "target": "3-living-copy"
        },
        {
          "yaw": -1.340419012140039,
          "pitch": 0.13521947468532503,
          "rotation": 6.283185307179586,
          "target": "2-kitchen-copy"
        },
        {
          "yaw": 0.20859662261158007,
          "pitch": 0.3715977782956976,
          "rotation": 3.141592653589793,
          "target": "0-dining-copy"
        }
      ],
      "infoHotspots": []
    },
    {
      "id": "1-hall-copy",
      "name": "HALL copy",
      "levels": [
        {
          "tileSize": 256,
          "size": 256,
          "fallbackOnly": true
        },
        {
          "tileSize": 512,
          "size": 512
        },
        {
          "tileSize": 512,
          "size": 1024
        },
        {
          "tileSize": 512,
          "size": 2048
        }
      ],
      "faceSize": 2048,
      "initialViewParameters": {
        "yaw": 0,
        "pitch": 0,
        "fov": 1.2599180821480807
      },
      "linkHotspots": [
        {
          "yaw": 0.3558390877859381,
          "pitch": 0.09006959608700882,
          "rotation": 1.5707963267948966,
          "target": "0-dining-copy"
        },
        {
          "yaw": 0.08229266420957337,
          "pitch": -0.052793420610775854,
          "rotation": 6.283185307179586,
          "target": "2-kitchen-copy"
        },
        {
          "yaw": 2.3594156419455254,
          "pitch": -0.000014383031867737373,
          "rotation": 3.141592653589793,
          "target": "3-living-copy"
        }
      ],
      "infoHotspots": []
    },
    {
      "id": "2-kitchen-copy",
      "name": "KITCHEN copy",
      "levels": [
        {
          "tileSize": 256,
          "size": 256,
          "fallbackOnly": true
        },
        {
          "tileSize": 512,
          "size": 512
        },
        {
          "tileSize": 512,
          "size": 1024
        },
        {
          "tileSize": 512,
          "size": 2048
        }
      ],
      "faceSize": 2048,
      "initialViewParameters": {
        "yaw": 0.04808560184065769,
        "pitch": 0.01017704403142261,
        "fov": 1.2599180821480807
      },
      "linkHotspots": [
        {
          "yaw": 0.04808560184065769,
          "pitch": 0.01017704403142261,
          "rotation": 9.42477796076938,
          "target": "2-kitchen-copy"
        },
        {
          "yaw": 2.9055916213498216,
          "pitch": 0.10616634814876136,
          "rotation": 3.141592653589793,
          "target": "0-dining-copy"
        },
        {
          "yaw": -2.927942211393624,
          "pitch": 0.032642489840988276,
          "rotation": 10.995574287564278,
          "target": "3-living-copy"
        }
      ],
      "infoHotspots": []
    },
    {
      "id": "3-living-copy",
      "name": "LIVING copy",
      "levels": [
        {
          "tileSize": 256,
          "size": 256,
          "fallbackOnly": true
        },
        {
          "tileSize": 512,
          "size": 512
        },
        {
          "tileSize": 512,
          "size": 1024
        },
        {
          "tileSize": 512,
          "size": 2048
        }
      ],
      "faceSize": 2048,
      "initialViewParameters": {
        "yaw": 0,
        "pitch": 0,
        "fov": 1.2599180821480807
      },
      "linkHotspots": [
        {
          "yaw": 0,
          "pitch": 0,
          "rotation": 3.141592653589793,
          "target": "3-living-copy"
        },
        {
          "yaw": 0.7373337269908262,
          "pitch": 0.07998552620328248,
          "rotation": 3.141592653589793,
          "target": "1-hall-copy"
        }
      ],
      "infoHotspots": []
    }
  ],
  "name": "Project Title",
  "settings": {
    "mouseViewMode": "drag",
    "autorotateEnabled": true,
    "fullscreenButton": true,
    "viewControlButtons": true
  }
};
