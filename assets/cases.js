const worldTruthCases = [
  {
    "code": "A1",
    "name": "Overshoot",
    "count": 50,
    "examples": [
      {
        "task": "Move pillbottle pad",
        "series": [
          ["assets/frames/f-001.jpg", "assets/frames/f-002.jpg", "assets/frames/f-003.jpg", "assets/frames/f-004.jpg", "assets/frames/f-005.jpg"],
          ["assets/frames/f-007.jpg", "assets/frames/f-008.jpg", "assets/frames/f-009.jpg", "assets/frames/f-010.jpg", "assets/frames/f-011.jpg"],
          ["assets/frames/f-013.jpg", "assets/frames/f-014.jpg", "assets/frames/f-015.jpg", "assets/frames/f-016.jpg", "assets/frames/f-017.jpg"],
          ["assets/frames/f-019.jpg", "assets/frames/f-020.jpg", "assets/frames/f-021.jpg", "assets/frames/f-022.jpg", "assets/frames/f-023.jpg"],
          ["assets/frames/f-025.jpg", "assets/frames/f-026.jpg", "assets/frames/f-027.jpg", "assets/frames/f-028.jpg", "assets/frames/f-029.jpg"],
          ["assets/frames/f-031.jpg", "assets/frames/f-032.jpg", "assets/frames/f-033.jpg", "assets/frames/f-034.jpg", "assets/frames/f-035.jpg"]
        ],
        "textSeries": [
          ["assets/text-frames/f-001.jpg", "assets/text-frames/f-002.jpg", "assets/text-frames/f-003.jpg", "assets/text-frames/f-004.jpg", "assets/text-frames/f-005.jpg"],
          ["assets/text-frames/f-007.jpg", "assets/text-frames/f-008.jpg", "assets/text-frames/f-009.jpg", "assets/text-frames/f-010.jpg", "assets/text-frames/f-011.jpg"],
          ["assets/text-frames/f-013.jpg", "assets/text-frames/f-014.jpg", "assets/text-frames/f-015.jpg", "assets/text-frames/f-016.jpg", "assets/text-frames/f-017.jpg"],
          ["assets/text-frames/f-019.jpg", "assets/text-frames/f-020.jpg", "assets/text-frames/f-021.jpg", "assets/text-frames/f-022.jpg", "assets/text-frames/f-023.jpg"],
          ["assets/text-frames/f-025.jpg", "assets/text-frames/f-026.jpg", "assets/text-frames/f-027.jpg", "assets/text-frames/f-028.jpg", "assets/text-frames/f-029.jpg"],
          ["assets/text-frames/f-031.jpg", "assets/text-frames/f-032.jpg", "assets/text-frames/f-033.jpg", "assets/text-frames/f-034.jpg", "assets/text-frames/f-035.jpg"]
        ]
      },
      {
        "task": "Place container plate",
        "series": [
          ["assets/frames/f-037.jpg", "assets/frames/f-038.jpg", "assets/frames/f-039.jpg", "assets/frames/f-040.jpg", "assets/frames/f-041.jpg"],
          ["assets/frames/f-043.jpg", "assets/frames/f-044.jpg", "assets/frames/f-045.jpg", "assets/frames/f-046.jpg", "assets/frames/f-047.jpg"],
          ["assets/frames/f-049.jpg", "assets/frames/f-050.jpg", "assets/frames/f-051.jpg", "assets/frames/f-052.jpg", "assets/frames/f-053.jpg"],
          ["assets/frames/f-055.jpg", "assets/frames/f-056.jpg", "assets/frames/f-057.jpg", "assets/frames/f-058.jpg", "assets/frames/f-059.jpg"],
          ["assets/frames/f-061.jpg", "assets/frames/f-062.jpg", "assets/frames/f-063.jpg", "assets/frames/f-064.jpg", "assets/frames/f-065.jpg"],
          ["assets/frames/f-067.jpg", "assets/frames/f-068.jpg", "assets/frames/f-069.jpg", "assets/frames/f-070.jpg", "assets/frames/f-071.jpg"]
        ],
        "textSeries": [
          ["assets/text-frames/f-037.jpg", "assets/text-frames/f-038.jpg", "assets/text-frames/f-039.jpg", "assets/text-frames/f-040.jpg", "assets/text-frames/f-041.jpg"],
          ["assets/text-frames/f-043.jpg", "assets/text-frames/f-044.jpg", "assets/text-frames/f-045.jpg", "assets/text-frames/f-046.jpg", "assets/text-frames/f-047.jpg"],
          ["assets/text-frames/f-049.jpg", "assets/text-frames/f-050.jpg", "assets/text-frames/f-051.jpg", "assets/text-frames/f-052.jpg", "assets/text-frames/f-053.jpg"],
          ["assets/text-frames/f-055.jpg", "assets/text-frames/f-056.jpg", "assets/text-frames/f-057.jpg", "assets/text-frames/f-058.jpg", "assets/text-frames/f-059.jpg"],
          ["assets/text-frames/f-061.jpg", "assets/text-frames/f-062.jpg", "assets/text-frames/f-063.jpg", "assets/text-frames/f-064.jpg", "assets/text-frames/f-065.jpg"],
          ["assets/text-frames/f-067.jpg", "assets/text-frames/f-068.jpg", "assets/text-frames/f-069.jpg", "assets/text-frames/f-070.jpg", "assets/text-frames/f-071.jpg"]
        ]
      }
    ]
  },
  {
    "code": "A2",
    "name": "Undershoot",
    "count": 50,
    "examples": [
      {
        "task": "Shake bottle",
        "series": [
          ["assets/frames/f-073.jpg", "assets/frames/f-074.jpg", "assets/frames/f-075.jpg", "assets/frames/f-076.jpg", "assets/frames/f-077.jpg"],
          ["assets/frames/f-079.jpg", "assets/frames/f-080.jpg", "assets/frames/f-081.jpg", "assets/frames/f-082.jpg", "assets/frames/f-083.jpg"],
          ["assets/frames/f-085.jpg", "assets/frames/f-086.jpg", "assets/frames/f-087.jpg", "assets/frames/f-088.jpg", "assets/frames/f-089.jpg"],
          ["assets/frames/f-091.jpg", "assets/frames/f-092.jpg", "assets/frames/f-093.jpg", "assets/frames/f-094.jpg", "assets/frames/f-095.jpg"],
          ["assets/frames/f-097.jpg", "assets/frames/f-098.jpg", "assets/frames/f-099.jpg", "assets/frames/f-100.jpg", "assets/frames/f-101.jpg"],
          ["assets/frames/f-103.jpg", "assets/frames/f-104.jpg", "assets/frames/f-105.jpg", "assets/frames/f-106.jpg", "assets/frames/f-107.jpg"]
        ],
        "textSeries": [
          ["assets/text-frames/f-073.jpg", "assets/text-frames/f-074.jpg", "assets/text-frames/f-075.jpg", "assets/text-frames/f-076.jpg", "assets/text-frames/f-077.jpg"],
          ["assets/text-frames/f-079.jpg", "assets/text-frames/f-080.jpg", "assets/text-frames/f-081.jpg", "assets/text-frames/f-082.jpg", "assets/text-frames/f-083.jpg"],
          ["assets/text-frames/f-085.jpg", "assets/text-frames/f-086.jpg", "assets/text-frames/f-087.jpg", "assets/text-frames/f-088.jpg", "assets/text-frames/f-089.jpg"],
          ["assets/text-frames/f-091.jpg", "assets/text-frames/f-092.jpg", "assets/text-frames/f-093.jpg", "assets/text-frames/f-094.jpg", "assets/text-frames/f-095.jpg"],
          ["assets/text-frames/f-097.jpg", "assets/text-frames/f-098.jpg", "assets/text-frames/f-099.jpg", "assets/text-frames/f-100.jpg", "assets/text-frames/f-101.jpg"],
          ["assets/text-frames/f-103.jpg", "assets/text-frames/f-104.jpg", "assets/text-frames/f-105.jpg", "assets/text-frames/f-106.jpg", "assets/text-frames/f-107.jpg"]
        ]
      },
      {
        "task": "Stack blocks two",
        "series": [
          ["assets/frames/f-109.jpg", "assets/frames/f-110.jpg", "assets/frames/f-111.jpg", "assets/frames/f-112.jpg", "assets/frames/f-113.jpg"],
          ["assets/frames/f-115.jpg", "assets/frames/f-116.jpg", "assets/frames/f-117.jpg", "assets/frames/f-118.jpg", "assets/frames/f-119.jpg"],
          ["assets/frames/f-121.jpg", "assets/frames/f-122.jpg", "assets/frames/f-123.jpg", "assets/frames/f-124.jpg", "assets/frames/f-125.jpg"],
          ["assets/frames/f-127.jpg", "assets/frames/f-128.jpg", "assets/frames/f-129.jpg", "assets/frames/f-130.jpg", "assets/frames/f-131.jpg"],
          ["assets/frames/f-133.jpg", "assets/frames/f-134.jpg", "assets/frames/f-135.jpg", "assets/frames/f-136.jpg", "assets/frames/f-137.jpg"],
          ["assets/frames/f-139.jpg", "assets/frames/f-140.jpg", "assets/frames/f-141.jpg", "assets/frames/f-142.jpg", "assets/frames/f-143.jpg"]
        ],
        "textSeries": [
          ["assets/text-frames/f-109.jpg", "assets/text-frames/f-110.jpg", "assets/text-frames/f-111.jpg", "assets/text-frames/f-112.jpg", "assets/text-frames/f-113.jpg"],
          ["assets/text-frames/f-115.jpg", "assets/text-frames/f-116.jpg", "assets/text-frames/f-117.jpg", "assets/text-frames/f-118.jpg", "assets/text-frames/f-119.jpg"],
          ["assets/text-frames/f-121.jpg", "assets/text-frames/f-122.jpg", "assets/text-frames/f-123.jpg", "assets/text-frames/f-124.jpg", "assets/text-frames/f-125.jpg"],
          ["assets/text-frames/f-127.jpg", "assets/text-frames/f-128.jpg", "assets/text-frames/f-129.jpg", "assets/text-frames/f-130.jpg", "assets/text-frames/f-131.jpg"],
          ["assets/text-frames/f-133.jpg", "assets/text-frames/f-134.jpg", "assets/text-frames/f-135.jpg", "assets/text-frames/f-136.jpg", "assets/text-frames/f-137.jpg"],
          ["assets/text-frames/f-139.jpg", "assets/text-frames/f-140.jpg", "assets/text-frames/f-141.jpg", "assets/text-frames/f-142.jpg", "assets/text-frames/f-143.jpg"]
        ]
      }
    ]
  },
  {
    "code": "A3",
    "name": "Directional offset",
    "count": 50,
    "examples": [
      {
        "task": "Blocks ranking rgb",
        "series": [
          ["assets/frames/f-145.jpg", "assets/frames/f-146.jpg", "assets/frames/f-147.jpg", "assets/frames/f-148.jpg", "assets/frames/f-149.jpg"],
          ["assets/frames/f-151.jpg", "assets/frames/f-152.jpg", "assets/frames/f-153.jpg", "assets/frames/f-154.jpg", "assets/frames/f-155.jpg"],
          ["assets/frames/f-157.jpg", "assets/frames/f-158.jpg", "assets/frames/f-159.jpg", "assets/frames/f-160.jpg", "assets/frames/f-161.jpg"],
          ["assets/frames/f-163.jpg", "assets/frames/f-164.jpg", "assets/frames/f-165.jpg", "assets/frames/f-166.jpg", "assets/frames/f-167.jpg"],
          ["assets/frames/f-169.jpg", "assets/frames/f-170.jpg", "assets/frames/f-171.jpg", "assets/frames/f-172.jpg", "assets/frames/f-173.jpg"],
          ["assets/frames/f-175.jpg", "assets/frames/f-176.jpg", "assets/frames/f-177.jpg", "assets/frames/f-178.jpg", "assets/frames/f-179.jpg"]
        ],
        "textSeries": [
          ["assets/text-frames/f-145.jpg", "assets/text-frames/f-146.jpg", "assets/text-frames/f-147.jpg", "assets/text-frames/f-148.jpg", "assets/text-frames/f-149.jpg"],
          ["assets/text-frames/f-151.jpg", "assets/text-frames/f-152.jpg", "assets/text-frames/f-153.jpg", "assets/text-frames/f-154.jpg", "assets/text-frames/f-155.jpg"],
          ["assets/text-frames/f-157.jpg", "assets/text-frames/f-158.jpg", "assets/text-frames/f-159.jpg", "assets/text-frames/f-160.jpg", "assets/text-frames/f-161.jpg"],
          ["assets/text-frames/f-163.jpg", "assets/text-frames/f-164.jpg", "assets/text-frames/f-165.jpg", "assets/text-frames/f-166.jpg", "assets/text-frames/f-167.jpg"],
          ["assets/text-frames/f-169.jpg", "assets/text-frames/f-170.jpg", "assets/text-frames/f-171.jpg", "assets/text-frames/f-172.jpg", "assets/text-frames/f-173.jpg"],
          ["assets/text-frames/f-175.jpg", "assets/text-frames/f-176.jpg", "assets/text-frames/f-177.jpg", "assets/text-frames/f-178.jpg", "assets/text-frames/f-179.jpg"]
        ]
      },
      {
        "task": "Place dual shoes",
        "series": [
          ["assets/frames/f-181.jpg", "assets/frames/f-182.jpg", "assets/frames/f-183.jpg", "assets/frames/f-184.jpg", "assets/frames/f-185.jpg"],
          ["assets/frames/f-187.jpg", "assets/frames/f-188.jpg", "assets/frames/f-189.jpg", "assets/frames/f-190.jpg", "assets/frames/f-191.jpg"],
          ["assets/frames/f-193.jpg", "assets/frames/f-194.jpg", "assets/frames/f-195.jpg", "assets/frames/f-196.jpg", "assets/frames/f-197.jpg"],
          ["assets/frames/f-199.jpg", "assets/frames/f-200.jpg", "assets/frames/f-201.jpg", "assets/frames/f-202.jpg", "assets/frames/f-203.jpg"],
          ["assets/frames/f-205.jpg", "assets/frames/f-206.jpg", "assets/frames/f-207.jpg", "assets/frames/f-208.jpg", "assets/frames/f-209.jpg"],
          ["assets/frames/f-211.jpg", "assets/frames/f-212.jpg", "assets/frames/f-213.jpg", "assets/frames/f-214.jpg", "assets/frames/f-215.jpg"]
        ],
        "textSeries": [
          ["assets/text-frames/f-181.jpg", "assets/text-frames/f-182.jpg", "assets/text-frames/f-183.jpg", "assets/text-frames/f-184.jpg", "assets/frames/f-185.jpg"],
          ["assets/text-frames/f-187.jpg", "assets/text-frames/f-188.jpg", "assets/text-frames/f-189.jpg", "assets/text-frames/f-190.jpg", "assets/text-frames/f-191.jpg"],
          ["assets/text-frames/f-193.jpg", "assets/text-frames/f-194.jpg", "assets/text-frames/f-195.jpg", "assets/text-frames/f-196.jpg", "assets/text-frames/f-197.jpg"],
          ["assets/text-frames/f-199.jpg", "assets/text-frames/f-200.jpg", "assets/text-frames/f-201.jpg", "assets/text-frames/f-202.jpg", "assets/text-frames/f-203.jpg"],
          ["assets/text-frames/f-205.jpg", "assets/text-frames/f-206.jpg", "assets/text-frames/f-207.jpg", "assets/text-frames/f-208.jpg", "assets/text-frames/f-209.jpg"],
          ["assets/text-frames/f-211.jpg", "assets/text-frames/f-212.jpg", "assets/text-frames/f-213.jpg", "assets/text-frames/f-214.jpg", "assets/text-frames/f-215.jpg"]
        ]
      }
    ]
  },
  {
    "code": "A4",
    "name": "Pose offset",
    "count": 50,
    "examples": [
      {
        "task": "Move playingcard away",
        "series": [
          ["assets/frames/f-217.jpg", "assets/frames/f-218.jpg", "assets/frames/f-219.jpg", "assets/frames/f-220.jpg", "assets/frames/f-221.jpg"],
          ["assets/frames/f-223.jpg", "assets/frames/f-224.jpg", "assets/frames/f-225.jpg", "assets/frames/f-226.jpg", "assets/frames/f-227.jpg"],
          ["assets/frames/f-229.jpg", "assets/frames/f-230.jpg", "assets/frames/f-231.jpg", "assets/frames/f-232.jpg", "assets/frames/f-233.jpg"],
          ["assets/frames/f-235.jpg", "assets/frames/f-236.jpg", "assets/frames/f-237.jpg", "assets/frames/f-238.jpg", "assets/frames/f-239.jpg"],
          ["assets/frames/f-241.jpg", "assets/frames/f-242.jpg", "assets/frames/f-243.jpg", "assets/frames/f-244.jpg", "assets/frames/f-245.jpg"],
          ["assets/frames/f-247.jpg", "assets/frames/f-248.jpg", "assets/frames/f-249.jpg", "assets/frames/f-250.jpg", "assets/frames/f-251.jpg"]
        ],
        "textSeries": [
          ["assets/text-frames/f-217.jpg", "assets/text-frames/f-218.jpg", "assets/text-frames/f-219.jpg", "assets/text-frames/f-220.jpg", "assets/text-frames/f-221.jpg"],
          ["assets/text-frames/f-223.jpg", "assets/text-frames/f-224.jpg", "assets/text-frames/f-225.jpg", "assets/text-frames/f-226.jpg", "assets/text-frames/f-227.jpg"],
          ["assets/text-frames/f-229.jpg", "assets/text-frames/f-230.jpg", "assets/text-frames/f-231.jpg", "assets/text-frames/f-232.jpg", "assets/text-frames/f-233.jpg"],
          ["assets/text-frames/f-235.jpg", "assets/text-frames/f-236.jpg", "assets/text-frames/f-237.jpg", "assets/text-frames/f-238.jpg", "assets/text-frames/f-239.jpg"],
          ["assets/text-frames/f-241.jpg", "assets/text-frames/f-242.jpg", "assets/text-frames/f-243.jpg", "assets/text-frames/f-244.jpg", "assets/text-frames/f-245.jpg"],
          ["assets/text-frames/f-247.jpg", "assets/text-frames/f-248.jpg", "assets/text-frames/f-249.jpg", "assets/text-frames/f-250.jpg", "assets/text-frames/f-251.jpg"]
        ]
      },
      {
        "task": "Grab roller",
        "series": [
          ["assets/frames/f-253.jpg", "assets/frames/f-254.jpg", "assets/frames/f-255.jpg", "assets/frames/f-256.jpg", "assets/frames/f-257.jpg"],
          ["assets/frames/f-259.jpg", "assets/frames/f-260.jpg", "assets/frames/f-261.jpg", "assets/frames/f-262.jpg", "assets/frames/f-263.jpg"],
          ["assets/frames/f-265.jpg", "assets/frames/f-266.jpg", "assets/frames/f-267.jpg", "assets/frames/f-268.jpg", "assets/frames/f-269.jpg"],
          ["assets/frames/f-271.jpg", "assets/frames/f-272.jpg", "assets/frames/f-273.jpg", "assets/frames/f-274.jpg", "assets/frames/f-275.jpg"],
          ["assets/frames/f-277.jpg", "assets/frames/f-278.jpg", "assets/frames/f-279.jpg", "assets/frames/f-280.jpg", "assets/frames/f-281.jpg"],
          ["assets/frames/f-283.jpg", "assets/frames/f-284.jpg", "assets/frames/f-285.jpg", "assets/frames/f-286.jpg", "assets/frames/f-287.jpg"]
        ],
        "textSeries": [
          ["assets/text-frames/f-253.jpg", "assets/text-frames/f-254.jpg", "assets/text-frames/f-255.jpg", "assets/text-frames/f-256.jpg", "assets/frames/f-257.jpg"],
          ["assets/text-frames/f-259.jpg", "assets/text-frames/f-260.jpg", "assets/text-frames/f-261.jpg", "assets/text-frames/f-262.jpg", "assets/text-frames/f-263.jpg"],
          ["assets/text-frames/f-265.jpg", "assets/text-frames/f-266.jpg", "assets/text-frames/f-267.jpg", "assets/text-frames/f-268.jpg", "assets/text-frames/f-269.jpg"],
          ["assets/text-frames/f-271.jpg", "assets/text-frames/f-272.jpg", "assets/text-frames/f-273.jpg", "assets/text-frames/f-274.jpg", "assets/text-frames/f-275.jpg"],
          ["assets/text-frames/f-277.jpg", "assets/text-frames/f-278.jpg", "assets/text-frames/f-279.jpg", "assets/text-frames/f-280.jpg", "assets/text-frames/f-281.jpg"],
          ["assets/text-frames/f-283.jpg", "assets/text-frames/f-284.jpg", "assets/text-frames/f-285.jpg", "assets/text-frames/f-286.jpg", "assets/text-frames/f-287.jpg"]
        ]
      }
    ]
  },
  {
    "code": "B1",
    "name": "No gripper contact",
    "count": 45,
    "examples": [
      {
        "task": "Place burger fries",
        "series": [
          ["assets/frames/f-289.jpg", "assets/frames/f-290.jpg", "assets/frames/f-291.jpg", "assets/frames/f-292.jpg", "assets/frames/f-293.jpg"],
          ["assets/frames/f-295.jpg", "assets/frames/f-296.jpg", "assets/frames/f-297.jpg", "assets/frames/f-298.jpg", "assets/frames/f-299.jpg"],
          ["assets/frames/f-301.jpg", "assets/frames/f-302.jpg", "assets/frames/f-303.jpg", "assets/frames/f-304.jpg", "assets/frames/f-305.jpg"],
          ["assets/frames/f-307.jpg", "assets/frames/f-308.jpg", "assets/frames/f-309.jpg", "assets/frames/f-310.jpg", "assets/frames/f-311.jpg"],
          ["assets/frames/f-313.jpg", "assets/frames/f-314.jpg", "assets/frames/f-315.jpg", "assets/frames/f-316.jpg", "assets/frames/f-317.jpg"],
          ["assets/frames/f-319.jpg", "assets/frames/f-320.jpg", "assets/frames/f-321.jpg", "assets/frames/f-322.jpg", "assets/frames/f-323.jpg"]
        ],
        "textSeries": [
          ["assets/text-frames/f-289.jpg", "assets/text-frames/f-290.jpg", "assets/text-frames/f-291.jpg", "assets/text-frames/f-292.jpg", "assets/text-frames/f-293.jpg"],
          ["assets/text-frames/f-295.jpg", "assets/text-frames/f-296.jpg", "assets/text-frames/f-297.jpg", "assets/text-frames/f-298.jpg", "assets/text-frames/f-299.jpg"],
          ["assets/text-frames/f-301.jpg", "assets/text-frames/f-302.jpg", "assets/text-frames/f-303.jpg", "assets/text-frames/f-304.jpg", "assets/text-frames/f-305.jpg"],
          ["assets/text-frames/f-307.jpg", "assets/text-frames/f-308.jpg", "assets/text-frames/f-309.jpg", "assets/text-frames/f-310.jpg", "assets/text-frames/f-311.jpg"],
          ["assets/text-frames/f-313.jpg", "assets/text-frames/f-314.jpg", "assets/text-frames/f-315.jpg", "assets/text-frames/f-316.jpg", "assets/text-frames/f-317.jpg"],
          ["assets/text-frames/f-319.jpg", "assets/text-frames/f-320.jpg", "assets/text-frames/f-321.jpg", "assets/text-frames/f-322.jpg", "assets/text-frames/f-323.jpg"]
        ]
      },
      {
        "task": "Place shoe",
        "series": [
          ["assets/frames/f-325.jpg", "assets/frames/f-326.jpg", "assets/frames/f-327.jpg", "assets/frames/f-328.jpg", "assets/frames/f-329.jpg"],
          ["assets/frames/f-331.jpg", "assets/frames/f-332.jpg", "assets/frames/f-333.jpg", "assets/frames/f-334.jpg", "assets/frames/f-335.jpg"],
          ["assets/frames/f-337.jpg", "assets/frames/f-338.jpg", "assets/frames/f-339.jpg", "assets/frames/f-340.jpg", "assets/frames/f-341.jpg"],
          ["assets/frames/f-343.jpg", "assets/frames/f-344.jpg", "assets/frames/f-345.jpg", "assets/frames/f-346.jpg", "assets/frames/f-347.jpg"],
          ["assets/frames/f-349.jpg", "assets/frames/f-350.jpg", "assets/frames/f-351.jpg", "assets/frames/f-352.jpg", "assets/frames/f-353.jpg"],
          ["assets/frames/f-355.jpg", "assets/frames/f-356.jpg", "assets/frames/f-357.jpg", "assets/frames/f-358.jpg", "assets/frames/f-359.jpg"]
        ],
        "textSeries": [
          ["assets/text-frames/f-325.jpg", "assets/text-frames/f-326.jpg", "assets/text-frames/f-327.jpg", "assets/text-frames/f-328.jpg", "assets/text-frames/f-329.jpg"],
          ["assets/text-frames/f-331.jpg", "assets/text-frames/f-332.jpg", "assets/text-frames/f-333.jpg", "assets/text-frames/f-334.jpg", "assets/text-frames/f-335.jpg"],
          ["assets/text-frames/f-337.jpg", "assets/text-frames/f-338.jpg", "assets/text-frames/f-339.jpg", "assets/text-frames/f-340.jpg", "assets/text-frames/f-341.jpg"],
          ["assets/text-frames/f-343.jpg", "assets/text-frames/f-344.jpg", "assets/text-frames/f-345.jpg", "assets/text-frames/f-346.jpg", "assets/text-frames/f-347.jpg"],
          ["assets/text-frames/f-349.jpg", "assets/text-frames/f-350.jpg", "assets/text-frames/f-351.jpg", "assets/text-frames/f-352.jpg", "assets/text-frames/f-353.jpg"],
          ["assets/text-frames/f-355.jpg", "assets/text-frames/f-356.jpg", "assets/text-frames/f-357.jpg", "assets/text-frames/f-358.jpg", "assets/text-frames/f-359.jpg"]
        ]
      }
    ]
  },
  {
    "code": "B2",
    "name": "Incorrect contact point",
    "count": 44,
    "examples": [
      {
        "task": "Handover mic",
        "series": [
          ["assets/frames/f-361.jpg", "assets/frames/f-362.jpg", "assets/frames/f-363.jpg", "assets/frames/f-364.jpg", "assets/frames/f-365.jpg"],
          ["assets/frames/f-367.jpg", "assets/frames/f-368.jpg", "assets/frames/f-369.jpg", "assets/frames/f-370.jpg", "assets/frames/f-371.jpg"],
          ["assets/frames/f-373.jpg", "assets/frames/f-374.jpg", "assets/frames/f-375.jpg", "assets/frames/f-376.jpg", "assets/frames/f-377.jpg"],
          ["assets/frames/f-379.jpg", "assets/frames/f-380.jpg", "assets/frames/f-381.jpg", "assets/frames/f-382.jpg", "assets/frames/f-383.jpg"],
          ["assets/frames/f-385.jpg", "assets/frames/f-386.jpg", "assets/frames/f-387.jpg", "assets/frames/f-388.jpg", "assets/frames/f-389.jpg"],
          ["assets/frames/f-391.jpg", "assets/frames/f-392.jpg", "assets/frames/f-393.jpg", "assets/frames/f-394.jpg", "assets/frames/f-395.jpg"]
        ],
        "textSeries": [
          ["assets/text-frames/f-361.jpg", "assets/frames/f-361.jpg", "assets/text-frames/f-363.jpg", "assets/frames/f-364.jpg", "assets/frames/f-365.jpg"],
          ["assets/text-frames/f-367.jpg", "assets/text-frames/f-368.jpg", "assets/text-frames/f-369.jpg", "assets/text-frames/f-370.jpg", "assets/text-frames/f-371.jpg"],
          ["assets/text-frames/f-373.jpg", "assets/text-frames/f-374.jpg", "assets/text-frames/f-375.jpg", "assets/text-frames/f-376.jpg", "assets/text-frames/f-377.jpg"],
          ["assets/text-frames/f-379.jpg", "assets/text-frames/f-380.jpg", "assets/text-frames/f-381.jpg", "assets/text-frames/f-382.jpg", "assets/text-frames/f-383.jpg"],
          ["assets/text-frames/f-385.jpg", "assets/text-frames/f-386.jpg", "assets/text-frames/f-387.jpg", "assets/text-frames/f-388.jpg", "assets/text-frames/f-389.jpg"],
          ["assets/text-frames/f-391.jpg", "assets/text-frames/f-392.jpg", "assets/text-frames/f-393.jpg", "assets/text-frames/f-394.jpg", "assets/text-frames/f-395.jpg"]
        ]
      },
      {
        "task": "Lift pot",
        "series": [
          ["assets/frames/f-397.jpg", "assets/frames/f-398.jpg", "assets/frames/f-399.jpg", "assets/frames/f-400.jpg", "assets/frames/f-401.jpg"],
          ["assets/frames/f-403.jpg", "assets/frames/f-404.jpg", "assets/frames/f-405.jpg", "assets/frames/f-406.jpg", "assets/frames/f-407.jpg"],
          ["assets/frames/f-409.jpg", "assets/frames/f-410.jpg", "assets/frames/f-411.jpg", "assets/frames/f-412.jpg", "assets/frames/f-413.jpg"],
          ["assets/frames/f-415.jpg", "assets/frames/f-416.jpg", "assets/frames/f-417.jpg", "assets/frames/f-418.jpg", "assets/frames/f-419.jpg"],
          ["assets/frames/f-421.jpg", "assets/frames/f-422.jpg", "assets/frames/f-423.jpg", "assets/frames/f-424.jpg", "assets/frames/f-425.jpg"],
          ["assets/frames/f-427.jpg", "assets/frames/f-428.jpg", "assets/frames/f-429.jpg", "assets/frames/f-430.jpg", "assets/frames/f-431.jpg"]
        ],
        "textSeries": [
          ["assets/text-frames/f-397.jpg", "assets/text-frames/f-398.jpg", "assets/text-frames/f-399.jpg", "assets/frames/f-400.jpg", "assets/text-frames/f-401.jpg"],
          ["assets/text-frames/f-403.jpg", "assets/text-frames/f-404.jpg", "assets/text-frames/f-405.jpg", "assets/text-frames/f-406.jpg", "assets/text-frames/f-407.jpg"],
          ["assets/text-frames/f-409.jpg", "assets/text-frames/f-410.jpg", "assets/text-frames/f-411.jpg", "assets/text-frames/f-412.jpg", "assets/text-frames/f-413.jpg"],
          ["assets/text-frames/f-415.jpg", "assets/text-frames/f-416.jpg", "assets/text-frames/f-417.jpg", "assets/text-frames/f-418.jpg", "assets/text-frames/f-419.jpg"],
          ["assets/text-frames/f-421.jpg", "assets/text-frames/f-422.jpg", "assets/text-frames/f-423.jpg", "assets/text-frames/f-424.jpg", "assets/text-frames/f-425.jpg"],
          ["assets/text-frames/f-427.jpg", "assets/text-frames/f-428.jpg", "assets/text-frames/f-429.jpg", "assets/text-frames/f-430.jpg", "assets/text-frames/f-431.jpg"]
        ]
      }
    ]
  },
  {
    "code": "B3",
    "name": "Insufficient gripper control",
    "count": 44,
    "examples": [
      {
        "task": "Rotate qrcode",
        "series": [
          ["assets/frames/f-433.jpg", "assets/frames/f-434.jpg", "assets/frames/f-435.jpg", "assets/frames/f-436.jpg", "assets/frames/f-437.jpg"],
          ["assets/frames/f-439.jpg", "assets/frames/f-440.jpg", "assets/frames/f-441.jpg", "assets/frames/f-442.jpg", "assets/frames/f-443.jpg"],
          ["assets/frames/f-445.jpg", "assets/frames/f-446.jpg", "assets/frames/f-447.jpg", "assets/frames/f-448.jpg", "assets/frames/f-449.jpg"],
          ["assets/frames/f-451.jpg", "assets/frames/f-452.jpg", "assets/frames/f-453.jpg", "assets/frames/f-454.jpg", "assets/frames/f-455.jpg"],
          ["assets/frames/f-457.jpg", "assets/frames/f-458.jpg", "assets/frames/f-459.jpg", "assets/frames/f-460.jpg", "assets/frames/f-461.jpg"],
          ["assets/frames/f-463.jpg", "assets/frames/f-464.jpg", "assets/frames/f-465.jpg", "assets/frames/f-466.jpg", "assets/frames/f-467.jpg"]
        ],
        "textSeries": [
          ["assets/text-frames/f-433.jpg", "assets/text-frames/f-434.jpg", "assets/text-frames/f-435.jpg", "assets/text-frames/f-436.jpg", "assets/text-frames/f-437.jpg"],
          ["assets/text-frames/f-439.jpg", "assets/text-frames/f-440.jpg", "assets/text-frames/f-441.jpg", "assets/text-frames/f-442.jpg", "assets/text-frames/f-443.jpg"],
          ["assets/text-frames/f-445.jpg", "assets/text-frames/f-446.jpg", "assets/text-frames/f-447.jpg", "assets/text-frames/f-448.jpg", "assets/text-frames/f-449.jpg"],
          ["assets/text-frames/f-451.jpg", "assets/text-frames/f-452.jpg", "assets/text-frames/f-453.jpg", "assets/text-frames/f-454.jpg", "assets/text-frames/f-455.jpg"],
          ["assets/text-frames/f-457.jpg", "assets/text-frames/f-458.jpg", "assets/text-frames/f-459.jpg", "assets/text-frames/f-460.jpg", "assets/text-frames/f-461.jpg"],
          ["assets/text-frames/f-463.jpg", "assets/text-frames/f-464.jpg", "assets/text-frames/f-465.jpg", "assets/text-frames/f-466.jpg", "assets/text-frames/f-467.jpg"]
        ]
      },
      {
        "task": "Stamp seal",
        "series": [
          ["assets/frames/f-469.jpg", "assets/frames/f-470.jpg", "assets/frames/f-471.jpg", "assets/frames/f-472.jpg", "assets/frames/f-473.jpg"],
          ["assets/frames/f-475.jpg", "assets/frames/f-476.jpg", "assets/frames/f-477.jpg", "assets/frames/f-478.jpg", "assets/frames/f-479.jpg"],
          ["assets/frames/f-481.jpg", "assets/frames/f-482.jpg", "assets/frames/f-483.jpg", "assets/frames/f-484.jpg", "assets/frames/f-485.jpg"],
          ["assets/frames/f-487.jpg", "assets/frames/f-488.jpg", "assets/frames/f-489.jpg", "assets/frames/f-490.jpg", "assets/frames/f-491.jpg"],
          ["assets/frames/f-493.jpg", "assets/frames/f-494.jpg", "assets/frames/f-495.jpg", "assets/frames/f-496.jpg", "assets/frames/f-497.jpg"],
          ["assets/frames/f-499.jpg", "assets/frames/f-500.jpg", "assets/frames/f-501.jpg", "assets/frames/f-502.jpg", "assets/frames/f-503.jpg"]
        ],
        "textSeries": [
          ["assets/text-frames/f-469.jpg", "assets/text-frames/f-470.jpg", "assets/text-frames/f-471.jpg", "assets/text-frames/f-472.jpg", "assets/text-frames/f-473.jpg"],
          ["assets/text-frames/f-475.jpg", "assets/text-frames/f-476.jpg", "assets/text-frames/f-477.jpg", "assets/text-frames/f-478.jpg", "assets/text-frames/f-479.jpg"],
          ["assets/text-frames/f-481.jpg", "assets/text-frames/f-482.jpg", "assets/text-frames/f-483.jpg", "assets/text-frames/f-484.jpg", "assets/text-frames/f-485.jpg"],
          ["assets/text-frames/f-487.jpg", "assets/text-frames/f-488.jpg", "assets/text-frames/f-489.jpg", "assets/text-frames/f-490.jpg", "assets/text-frames/f-491.jpg"],
          ["assets/text-frames/f-493.jpg", "assets/text-frames/f-494.jpg", "assets/text-frames/f-495.jpg", "assets/text-frames/f-496.jpg", "assets/text-frames/f-497.jpg"],
          ["assets/text-frames/f-499.jpg", "assets/text-frames/f-500.jpg", "assets/text-frames/f-501.jpg", "assets/text-frames/f-502.jpg", "assets/text-frames/f-503.jpg"]
        ]
      }
    ]
  },
  {
    "code": "B4",
    "name": "Unstable grasp",
    "count": 44,
    "examples": [
      {
        "task": "Move stapler pad",
        "series": [
          ["assets/frames/f-505.jpg", "assets/frames/f-506.jpg", "assets/frames/f-507.jpg", "assets/frames/f-508.jpg", "assets/frames/f-509.jpg"],
          ["assets/frames/f-511.jpg", "assets/frames/f-512.jpg", "assets/frames/f-513.jpg", "assets/frames/f-514.jpg", "assets/frames/f-515.jpg"],
          ["assets/frames/f-517.jpg", "assets/frames/f-518.jpg", "assets/frames/f-519.jpg", "assets/frames/f-520.jpg", "assets/frames/f-521.jpg"],
          ["assets/frames/f-523.jpg", "assets/frames/f-524.jpg", "assets/frames/f-525.jpg", "assets/frames/f-526.jpg", "assets/frames/f-527.jpg"],
          ["assets/frames/f-529.jpg", "assets/frames/f-530.jpg", "assets/frames/f-531.jpg", "assets/frames/f-532.jpg", "assets/frames/f-533.jpg"],
          ["assets/frames/f-535.jpg", "assets/frames/f-536.jpg", "assets/frames/f-537.jpg", "assets/frames/f-538.jpg", "assets/frames/f-539.jpg"]
        ],
        "textSeries": [
          ["assets/text-frames/f-505.jpg", "assets/text-frames/f-506.jpg", "assets/text-frames/f-507.jpg", "assets/text-frames/f-508.jpg", "assets/text-frames/f-509.jpg"],
          ["assets/text-frames/f-511.jpg", "assets/text-frames/f-512.jpg", "assets/text-frames/f-513.jpg", "assets/text-frames/f-514.jpg", "assets/text-frames/f-515.jpg"],
          ["assets/text-frames/f-517.jpg", "assets/text-frames/f-518.jpg", "assets/text-frames/f-519.jpg", "assets/text-frames/f-520.jpg", "assets/text-frames/f-521.jpg"],
          ["assets/text-frames/f-523.jpg", "assets/text-frames/f-524.jpg", "assets/text-frames/f-525.jpg", "assets/text-frames/f-526.jpg", "assets/text-frames/f-527.jpg"],
          ["assets/text-frames/f-529.jpg", "assets/text-frames/f-530.jpg", "assets/text-frames/f-531.jpg", "assets/text-frames/f-532.jpg", "assets/text-frames/f-533.jpg"],
          ["assets/text-frames/f-535.jpg", "assets/text-frames/f-536.jpg", "assets/text-frames/f-537.jpg", "assets/text-frames/f-538.jpg", "assets/text-frames/f-539.jpg"]
        ]
      },
      {
        "task": "Pick dual bottles",
        "series": [
          ["assets/frames/f-541.jpg", "assets/frames/f-542.jpg", "assets/frames/f-543.jpg", "assets/frames/f-544.jpg", "assets/frames/f-545.jpg"],
          ["assets/frames/f-547.jpg", "assets/frames/f-548.jpg", "assets/frames/f-549.jpg", "assets/frames/f-550.jpg", "assets/frames/f-551.jpg"],
          ["assets/frames/f-553.jpg", "assets/frames/f-554.jpg", "assets/frames/f-555.jpg", "assets/frames/f-556.jpg", "assets/frames/f-557.jpg"],
          ["assets/frames/f-559.jpg", "assets/frames/f-560.jpg", "assets/frames/f-561.jpg", "assets/frames/f-562.jpg", "assets/frames/f-563.jpg"],
          ["assets/frames/f-565.jpg", "assets/frames/f-566.jpg", "assets/frames/f-567.jpg", "assets/frames/f-568.jpg", "assets/frames/f-569.jpg"],
          ["assets/frames/f-571.jpg", "assets/frames/f-572.jpg", "assets/frames/f-573.jpg", "assets/frames/f-574.jpg", "assets/frames/f-575.jpg"]
        ],
        "textSeries": [
          ["assets/text-frames/f-541.jpg", "assets/text-frames/f-542.jpg", "assets/text-frames/f-543.jpg", "assets/text-frames/f-544.jpg", "assets/text-frames/f-545.jpg"],
          ["assets/text-frames/f-547.jpg", "assets/text-frames/f-548.jpg", "assets/text-frames/f-549.jpg", "assets/text-frames/f-550.jpg", "assets/text-frames/f-551.jpg"],
          ["assets/text-frames/f-553.jpg", "assets/text-frames/f-554.jpg", "assets/text-frames/f-555.jpg", "assets/text-frames/f-556.jpg", "assets/text-frames/f-557.jpg"],
          ["assets/text-frames/f-559.jpg", "assets/text-frames/f-560.jpg", "assets/text-frames/f-561.jpg", "assets/text-frames/f-562.jpg", "assets/text-frames/f-563.jpg"],
          ["assets/text-frames/f-565.jpg", "assets/text-frames/f-566.jpg", "assets/text-frames/f-567.jpg", "assets/text-frames/f-568.jpg", "assets/text-frames/f-569.jpg"],
          ["assets/text-frames/f-571.jpg", "assets/text-frames/f-572.jpg", "assets/text-frames/f-573.jpg", "assets/text-frames/f-574.jpg", "assets/text-frames/f-575.jpg"]
        ]
      }
    ]
  },
  {
    "code": "C1",
    "name": "Early release",
    "count": 45,
    "examples": [
      {
        "task": "Place cans plasticbox",
        "series": [
          ["assets/frames/f-577.jpg", "assets/frames/f-578.jpg", "assets/frames/f-579.jpg", "assets/frames/f-580.jpg", "assets/frames/f-581.jpg"],
          ["assets/frames/f-583.jpg", "assets/frames/f-584.jpg", "assets/frames/f-585.jpg", "assets/frames/f-586.jpg", "assets/frames/f-587.jpg"],
          ["assets/frames/f-589.jpg", "assets/frames/f-590.jpg", "assets/frames/f-591.jpg", "assets/frames/f-592.jpg", "assets/frames/f-593.jpg"],
          ["assets/frames/f-595.jpg", "assets/frames/f-596.jpg", "assets/frames/f-597.jpg", "assets/frames/f-598.jpg", "assets/frames/f-599.jpg"],
          ["assets/frames/f-601.jpg", "assets/frames/f-602.jpg", "assets/frames/f-603.jpg", "assets/frames/f-604.jpg", "assets/frames/f-605.jpg"],
          ["assets/frames/f-607.jpg", "assets/frames/f-608.jpg", "assets/frames/f-609.jpg", "assets/frames/f-610.jpg", "assets/frames/f-611.jpg"]
        ],
        "textSeries": [
          ["assets/text-frames/f-577.jpg", "assets/text-frames/f-578.jpg", "assets/text-frames/f-579.jpg", "assets/text-frames/f-580.jpg", "assets/text-frames/f-581.jpg"],
          ["assets/text-frames/f-583.jpg", "assets/text-frames/f-584.jpg", "assets/text-frames/f-585.jpg", "assets/text-frames/f-586.jpg", "assets/text-frames/f-587.jpg"],
          ["assets/text-frames/f-589.jpg", "assets/text-frames/f-590.jpg", "assets/text-frames/f-591.jpg", "assets/text-frames/f-592.jpg", "assets/text-frames/f-593.jpg"],
          ["assets/text-frames/f-595.jpg", "assets/text-frames/f-596.jpg", "assets/text-frames/f-597.jpg", "assets/text-frames/f-598.jpg", "assets/text-frames/f-599.jpg"],
          ["assets/text-frames/f-601.jpg", "assets/text-frames/f-602.jpg", "assets/text-frames/f-603.jpg", "assets/text-frames/f-604.jpg", "assets/text-frames/f-605.jpg"],
          ["assets/text-frames/f-607.jpg", "assets/text-frames/f-608.jpg", "assets/text-frames/f-609.jpg", "assets/text-frames/f-610.jpg", "assets/text-frames/f-611.jpg"]
        ]
      },
      {
        "task": "Place empty cup",
        "series": [
          ["assets/frames/f-613.jpg", "assets/frames/f-614.jpg", "assets/frames/f-615.jpg", "assets/frames/f-616.jpg", "assets/frames/f-617.jpg"],
          ["assets/frames/f-619.jpg", "assets/frames/f-620.jpg", "assets/frames/f-621.jpg", "assets/frames/f-622.jpg", "assets/frames/f-623.jpg"],
          ["assets/frames/f-625.jpg", "assets/frames/f-626.jpg", "assets/frames/f-627.jpg", "assets/frames/f-628.jpg", "assets/frames/f-629.jpg"],
          ["assets/frames/f-631.jpg", "assets/frames/f-632.jpg", "assets/frames/f-633.jpg", "assets/frames/f-634.jpg", "assets/frames/f-635.jpg"],
          ["assets/frames/f-637.jpg", "assets/frames/f-638.jpg", "assets/frames/f-639.jpg", "assets/frames/f-640.jpg", "assets/frames/f-641.jpg"],
          ["assets/frames/f-643.jpg", "assets/frames/f-644.jpg", "assets/frames/f-645.jpg", "assets/frames/f-646.jpg", "assets/frames/f-647.jpg"]
        ],
        "textSeries": [
          ["assets/frames/f-613.jpg", "assets/text-frames/f-614.jpg", "assets/text-frames/f-615.jpg", "assets/text-frames/f-616.jpg", "assets/text-frames/f-617.jpg"],
          ["assets/text-frames/f-619.jpg", "assets/text-frames/f-620.jpg", "assets/text-frames/f-621.jpg", "assets/text-frames/f-622.jpg", "assets/text-frames/f-623.jpg"],
          ["assets/text-frames/f-625.jpg", "assets/text-frames/f-626.jpg", "assets/text-frames/f-627.jpg", "assets/text-frames/f-628.jpg", "assets/text-frames/f-629.jpg"],
          ["assets/text-frames/f-631.jpg", "assets/text-frames/f-632.jpg", "assets/text-frames/f-633.jpg", "assets/text-frames/f-634.jpg", "assets/text-frames/f-635.jpg"],
          ["assets/text-frames/f-637.jpg", "assets/text-frames/f-638.jpg", "assets/text-frames/f-639.jpg", "assets/text-frames/f-640.jpg", "assets/text-frames/f-641.jpg"],
          ["assets/text-frames/f-643.jpg", "assets/text-frames/f-644.jpg", "assets/text-frames/f-645.jpg", "assets/text-frames/f-646.jpg", "assets/text-frames/f-647.jpg"]
        ]
      }
    ]
  },
  {
    "code": "C2",
    "name": "Bimanual asynchrony",
    "count": 7,
    "examples": [
      {
        "task": "Put bottles dustbin",
        "series": [
          ["assets/frames/f-649.jpg", "assets/frames/f-650.jpg", "assets/frames/f-651.jpg", "assets/frames/f-652.jpg", "assets/frames/f-653.jpg"],
          ["assets/frames/f-655.jpg", "assets/frames/f-656.jpg", "assets/frames/f-657.jpg", "assets/frames/f-658.jpg", "assets/frames/f-659.jpg"],
          ["assets/frames/f-661.jpg", "assets/frames/f-662.jpg", "assets/frames/f-663.jpg", "assets/frames/f-664.jpg", "assets/frames/f-665.jpg"],
          ["assets/frames/f-667.jpg", "assets/frames/f-668.jpg", "assets/frames/f-669.jpg", "assets/frames/f-670.jpg", "assets/frames/f-671.jpg"],
          ["assets/frames/f-673.jpg", "assets/frames/f-674.jpg", "assets/frames/f-675.jpg", "assets/frames/f-676.jpg", "assets/frames/f-677.jpg"],
          ["assets/frames/f-679.jpg", "assets/frames/f-680.jpg", "assets/frames/f-681.jpg", "assets/frames/f-682.jpg", "assets/frames/f-683.jpg"]
        ],
        "textSeries": [
          ["assets/text-frames/f-649.jpg", "assets/text-frames/f-650.jpg", "assets/text-frames/f-651.jpg", "assets/text-frames/f-652.jpg", "assets/text-frames/f-653.jpg"],
          ["assets/text-frames/f-655.jpg", "assets/text-frames/f-656.jpg", "assets/text-frames/f-657.jpg", "assets/text-frames/f-658.jpg", "assets/text-frames/f-659.jpg"],
          ["assets/text-frames/f-661.jpg", "assets/text-frames/f-662.jpg", "assets/text-frames/f-663.jpg", "assets/text-frames/f-664.jpg", "assets/text-frames/f-665.jpg"],
          ["assets/text-frames/f-667.jpg", "assets/text-frames/f-668.jpg", "assets/text-frames/f-669.jpg", "assets/text-frames/f-670.jpg", "assets/text-frames/f-671.jpg"],
          ["assets/text-frames/f-673.jpg", "assets/text-frames/f-674.jpg", "assets/text-frames/f-675.jpg", "assets/text-frames/f-676.jpg", "assets/text-frames/f-677.jpg"],
          ["assets/text-frames/f-679.jpg", "assets/text-frames/f-680.jpg", "assets/text-frames/f-681.jpg", "assets/text-frames/f-682.jpg", "assets/text-frames/f-683.jpg"]
        ]
      },
      {
        "task": "Grab roller",
        "series": [
          ["assets/frames/f-685.jpg", "assets/frames/f-686.jpg", "assets/frames/f-687.jpg", "assets/frames/f-688.jpg", "assets/frames/f-689.jpg"],
          ["assets/frames/f-691.jpg", "assets/frames/f-692.jpg", "assets/frames/f-693.jpg", "assets/frames/f-694.jpg", "assets/frames/f-695.jpg"],
          ["assets/frames/f-697.jpg", "assets/frames/f-698.jpg", "assets/frames/f-699.jpg", "assets/frames/f-700.jpg", "assets/frames/f-701.jpg"],
          ["assets/frames/f-703.jpg", "assets/frames/f-704.jpg", "assets/frames/f-705.jpg", "assets/frames/f-706.jpg", "assets/frames/f-707.jpg"],
          ["assets/frames/f-709.jpg", "assets/frames/f-710.jpg", "assets/frames/f-711.jpg", "assets/frames/f-712.jpg", "assets/frames/f-713.jpg"],
          ["assets/frames/f-715.jpg", "assets/frames/f-716.jpg", "assets/frames/f-717.jpg", "assets/frames/f-718.jpg", "assets/frames/f-719.jpg"]
        ],
        "textSeries": [
          ["assets/frames/f-685.jpg", "assets/text-frames/f-686.jpg", "assets/text-frames/f-687.jpg", "assets/text-frames/f-688.jpg", "assets/text-frames/f-689.jpg"],
          ["assets/text-frames/f-691.jpg", "assets/text-frames/f-692.jpg", "assets/text-frames/f-693.jpg", "assets/text-frames/f-694.jpg", "assets/text-frames/f-695.jpg"],
          ["assets/text-frames/f-697.jpg", "assets/text-frames/f-698.jpg", "assets/text-frames/f-699.jpg", "assets/text-frames/f-700.jpg", "assets/text-frames/f-701.jpg"],
          ["assets/text-frames/f-703.jpg", "assets/text-frames/f-704.jpg", "assets/text-frames/f-705.jpg", "assets/text-frames/f-706.jpg", "assets/text-frames/f-707.jpg"],
          ["assets/text-frames/f-709.jpg", "assets/text-frames/f-710.jpg", "assets/text-frames/f-711.jpg", "assets/text-frames/f-712.jpg", "assets/text-frames/f-713.jpg"],
          ["assets/text-frames/f-715.jpg", "assets/text-frames/f-716.jpg", "assets/text-frames/f-717.jpg", "assets/text-frames/f-718.jpg", "assets/text-frames/f-719.jpg"]
        ]
      }
    ]
  },
  {
    "code": "C3",
    "name": "Incomplete articulation",
    "count": 3,
    "examples": [
      {
        "task": "Open microwave",
        "series": [
          ["assets/frames/f-721.jpg", "assets/frames/f-722.jpg", "assets/frames/f-723.jpg", "assets/frames/f-724.jpg", "assets/frames/f-725.jpg"],
          ["assets/frames/f-727.jpg", "assets/frames/f-728.jpg", "assets/frames/f-729.jpg", "assets/frames/f-730.jpg", "assets/frames/f-731.jpg"],
          ["assets/frames/f-733.jpg", "assets/frames/f-734.jpg", "assets/frames/f-735.jpg", "assets/frames/f-736.jpg", "assets/frames/f-737.jpg"],
          ["assets/frames/f-739.jpg", "assets/frames/f-740.jpg", "assets/frames/f-741.jpg", "assets/frames/f-742.jpg", "assets/frames/f-743.jpg"],
          ["assets/frames/f-745.jpg", "assets/frames/f-746.jpg", "assets/frames/f-747.jpg", "assets/frames/f-748.jpg", "assets/frames/f-749.jpg"],
          ["assets/frames/f-751.jpg", "assets/frames/f-752.jpg", "assets/frames/f-753.jpg", "assets/frames/f-754.jpg", "assets/frames/f-755.jpg"]
        ],
        "textSeries": [
          ["assets/frames/f-721.jpg", "assets/text-frames/f-722.jpg", "assets/text-frames/f-723.jpg", "assets/text-frames/f-724.jpg", "assets/text-frames/f-725.jpg"],
          ["assets/text-frames/f-727.jpg", "assets/text-frames/f-728.jpg", "assets/text-frames/f-729.jpg", "assets/text-frames/f-730.jpg", "assets/text-frames/f-731.jpg"],
          ["assets/text-frames/f-733.jpg", "assets/text-frames/f-734.jpg", "assets/text-frames/f-735.jpg", "assets/text-frames/f-736.jpg", "assets/text-frames/f-737.jpg"],
          ["assets/text-frames/f-739.jpg", "assets/text-frames/f-740.jpg", "assets/text-frames/f-741.jpg", "assets/text-frames/f-742.jpg", "assets/text-frames/f-743.jpg"],
          ["assets/text-frames/f-745.jpg", "assets/text-frames/f-746.jpg", "assets/text-frames/f-747.jpg", "assets/text-frames/f-748.jpg", "assets/text-frames/f-749.jpg"],
          ["assets/text-frames/f-751.jpg", "assets/text-frames/f-752.jpg", "assets/text-frames/f-753.jpg", "assets/text-frames/f-754.jpg", "assets/text-frames/f-755.jpg"]
        ]
      },
      {
        "task": "Open laptop",
        "series": [
          ["assets/frames/f-757.jpg", "assets/frames/f-758.jpg", "assets/frames/f-759.jpg", "assets/frames/f-760.jpg", "assets/frames/f-761.jpg"],
          ["assets/frames/f-763.jpg", "assets/frames/f-764.jpg", "assets/frames/f-765.jpg", "assets/frames/f-766.jpg", "assets/frames/f-767.jpg"],
          ["assets/frames/f-769.jpg", "assets/frames/f-770.jpg", "assets/frames/f-771.jpg", "assets/frames/f-772.jpg", "assets/frames/f-773.jpg"],
          ["assets/frames/f-775.jpg", "assets/frames/f-776.jpg", "assets/frames/f-777.jpg", "assets/frames/f-778.jpg", "assets/frames/f-779.jpg"],
          ["assets/frames/f-781.jpg", "assets/frames/f-782.jpg", "assets/frames/f-783.jpg", "assets/frames/f-784.jpg", "assets/frames/f-785.jpg"],
          ["assets/frames/f-787.jpg", "assets/frames/f-788.jpg", "assets/frames/f-789.jpg", "assets/frames/f-790.jpg", "assets/frames/f-791.jpg"]
        ],
        "textSeries": [
          ["assets/frames/f-757.jpg", "assets/text-frames/f-758.jpg", "assets/text-frames/f-759.jpg", "assets/text-frames/f-760.jpg", "assets/text-frames/f-761.jpg"],
          ["assets/text-frames/f-763.jpg", "assets/text-frames/f-764.jpg", "assets/text-frames/f-765.jpg", "assets/text-frames/f-766.jpg", "assets/text-frames/f-767.jpg"],
          ["assets/text-frames/f-769.jpg", "assets/text-frames/f-770.jpg", "assets/text-frames/f-771.jpg", "assets/text-frames/f-772.jpg", "assets/text-frames/f-773.jpg"],
          ["assets/text-frames/f-775.jpg", "assets/text-frames/f-776.jpg", "assets/text-frames/f-777.jpg", "assets/text-frames/f-778.jpg", "assets/text-frames/f-779.jpg"],
          ["assets/text-frames/f-781.jpg", "assets/text-frames/f-782.jpg", "assets/text-frames/f-783.jpg", "assets/text-frames/f-784.jpg", "assets/text-frames/f-785.jpg"],
          ["assets/text-frames/f-787.jpg", "assets/text-frames/f-788.jpg", "assets/text-frames/f-789.jpg", "assets/text-frames/f-790.jpg", "assets/text-frames/f-791.jpg"]
        ]
      }
    ]
  },
  {
    "code": "C4",
    "name": "Incomplete rotation",
    "count": 8,
    "examples": [
      {
        "task": "Move can pot",
        "series": [
          ["assets/frames/f-793.jpg", "assets/frames/f-794.jpg", "assets/frames/f-795.jpg", "assets/frames/f-796.jpg", "assets/frames/f-797.jpg"],
          ["assets/frames/f-799.jpg", "assets/frames/f-800.jpg", "assets/frames/f-801.jpg", "assets/frames/f-802.jpg", "assets/frames/f-803.jpg"],
          ["assets/frames/f-805.jpg", "assets/frames/f-806.jpg", "assets/frames/f-807.jpg", "assets/frames/f-808.jpg", "assets/frames/f-809.jpg"],
          ["assets/frames/f-811.jpg", "assets/frames/f-812.jpg", "assets/frames/f-813.jpg", "assets/frames/f-814.jpg", "assets/frames/f-815.jpg"],
          ["assets/frames/f-817.jpg", "assets/frames/f-818.jpg", "assets/frames/f-819.jpg", "assets/frames/f-820.jpg", "assets/frames/f-821.jpg"],
          ["assets/frames/f-823.jpg", "assets/frames/f-824.jpg", "assets/frames/f-825.jpg", "assets/frames/f-826.jpg", "assets/frames/f-827.jpg"]
        ],
        "textSeries": [
          ["assets/frames/f-793.jpg", "assets/text-frames/f-794.jpg", "assets/text-frames/f-795.jpg", "assets/text-frames/f-796.jpg", "assets/text-frames/f-797.jpg"],
          ["assets/text-frames/f-799.jpg", "assets/text-frames/f-800.jpg", "assets/text-frames/f-801.jpg", "assets/text-frames/f-802.jpg", "assets/text-frames/f-803.jpg"],
          ["assets/text-frames/f-805.jpg", "assets/text-frames/f-806.jpg", "assets/text-frames/f-807.jpg", "assets/text-frames/f-808.jpg", "assets/text-frames/f-809.jpg"],
          ["assets/text-frames/f-811.jpg", "assets/text-frames/f-812.jpg", "assets/text-frames/f-813.jpg", "assets/text-frames/f-814.jpg", "assets/text-frames/f-815.jpg"],
          ["assets/text-frames/f-817.jpg", "assets/text-frames/f-818.jpg", "assets/text-frames/f-819.jpg", "assets/text-frames/f-820.jpg", "assets/text-frames/f-821.jpg"],
          ["assets/text-frames/f-823.jpg", "assets/text-frames/f-824.jpg", "assets/text-frames/f-825.jpg", "assets/text-frames/f-826.jpg", "assets/text-frames/f-827.jpg"]
        ]
      },
      {
        "task": "Place mouse pad",
        "series": [
          ["assets/frames/f-829.jpg", "assets/frames/f-830.jpg", "assets/frames/f-831.jpg", "assets/frames/f-832.jpg", "assets/frames/f-833.jpg"],
          ["assets/frames/f-835.jpg", "assets/frames/f-836.jpg", "assets/frames/f-837.jpg", "assets/frames/f-838.jpg", "assets/frames/f-839.jpg"],
          ["assets/frames/f-841.jpg", "assets/frames/f-842.jpg", "assets/frames/f-843.jpg", "assets/frames/f-844.jpg", "assets/frames/f-845.jpg"],
          ["assets/frames/f-847.jpg", "assets/frames/f-848.jpg", "assets/frames/f-849.jpg", "assets/frames/f-850.jpg", "assets/frames/f-851.jpg"],
          ["assets/frames/f-853.jpg", "assets/frames/f-854.jpg", "assets/frames/f-855.jpg", "assets/frames/f-856.jpg", "assets/frames/f-857.jpg"],
          ["assets/frames/f-859.jpg", "assets/frames/f-860.jpg", "assets/frames/f-861.jpg", "assets/frames/f-862.jpg", "assets/frames/f-863.jpg"]
        ],
        "textSeries": [
          ["assets/frames/f-829.jpg", "assets/text-frames/f-830.jpg", "assets/text-frames/f-831.jpg", "assets/text-frames/f-832.jpg", "assets/frames/f-833.jpg"],
          ["assets/text-frames/f-835.jpg", "assets/text-frames/f-836.jpg", "assets/text-frames/f-837.jpg", "assets/text-frames/f-838.jpg", "assets/text-frames/f-839.jpg"],
          ["assets/text-frames/f-841.jpg", "assets/text-frames/f-842.jpg", "assets/text-frames/f-843.jpg", "assets/text-frames/f-844.jpg", "assets/text-frames/f-845.jpg"],
          ["assets/text-frames/f-847.jpg", "assets/text-frames/f-848.jpg", "assets/text-frames/f-849.jpg", "assets/text-frames/f-850.jpg", "assets/text-frames/f-851.jpg"],
          ["assets/text-frames/f-853.jpg", "assets/text-frames/f-854.jpg", "assets/text-frames/f-855.jpg", "assets/text-frames/f-856.jpg", "assets/text-frames/f-857.jpg"],
          ["assets/text-frames/f-859.jpg", "assets/text-frames/f-860.jpg", "assets/text-frames/f-861.jpg", "assets/text-frames/f-862.jpg", "assets/text-frames/f-863.jpg"]
        ]
      }
    ]
  },
  {
    "code": "D1",
    "name": "Misplacement",
    "count": 33,
    "examples": [
      {
        "task": "Stack blocks three",
        "series": [
          ["assets/frames/f-865.jpg", "assets/frames/f-866.jpg", "assets/frames/f-867.jpg", "assets/frames/f-868.jpg", "assets/frames/f-869.jpg"],
          ["assets/frames/f-871.jpg", "assets/frames/f-872.jpg", "assets/frames/f-873.jpg", "assets/frames/f-874.jpg", "assets/frames/f-875.jpg"],
          ["assets/frames/f-877.jpg", "assets/frames/f-878.jpg", "assets/frames/f-879.jpg", "assets/frames/f-880.jpg", "assets/frames/f-881.jpg"],
          ["assets/frames/f-883.jpg", "assets/frames/f-884.jpg", "assets/frames/f-885.jpg", "assets/frames/f-886.jpg", "assets/frames/f-887.jpg"],
          ["assets/frames/f-889.jpg", "assets/frames/f-890.jpg", "assets/frames/f-891.jpg", "assets/frames/f-892.jpg", "assets/frames/f-893.jpg"],
          ["assets/frames/f-895.jpg", "assets/frames/f-896.jpg", "assets/frames/f-897.jpg", "assets/frames/f-898.jpg", "assets/frames/f-899.jpg"]
        ],
        "textSeries": [
          ["assets/text-frames/f-865.jpg", "assets/text-frames/f-866.jpg", "assets/text-frames/f-867.jpg", "assets/text-frames/f-868.jpg", "assets/text-frames/f-869.jpg"],
          ["assets/text-frames/f-871.jpg", "assets/text-frames/f-872.jpg", "assets/text-frames/f-873.jpg", "assets/text-frames/f-874.jpg", "assets/text-frames/f-875.jpg"],
          ["assets/text-frames/f-877.jpg", "assets/text-frames/f-878.jpg", "assets/text-frames/f-879.jpg", "assets/text-frames/f-880.jpg", "assets/text-frames/f-881.jpg"],
          ["assets/text-frames/f-883.jpg", "assets/text-frames/f-884.jpg", "assets/text-frames/f-885.jpg", "assets/text-frames/f-886.jpg", "assets/text-frames/f-887.jpg"],
          ["assets/text-frames/f-889.jpg", "assets/text-frames/f-890.jpg", "assets/text-frames/f-891.jpg", "assets/text-frames/f-892.jpg", "assets/text-frames/f-893.jpg"],
          ["assets/text-frames/f-895.jpg", "assets/text-frames/f-896.jpg", "assets/text-frames/f-897.jpg", "assets/text-frames/f-898.jpg", "assets/text-frames/f-899.jpg"]
        ]
      },
      {
        "task": "Put bottles dustbin",
        "series": [
          ["assets/frames/f-901.jpg", "assets/frames/f-902.jpg", "assets/frames/f-903.jpg", "assets/frames/f-904.jpg", "assets/frames/f-905.jpg"],
          ["assets/frames/f-907.jpg", "assets/frames/f-908.jpg", "assets/frames/f-909.jpg", "assets/frames/f-910.jpg", "assets/frames/f-911.jpg"],
          ["assets/frames/f-913.jpg", "assets/frames/f-914.jpg", "assets/frames/f-915.jpg", "assets/frames/f-916.jpg", "assets/frames/f-917.jpg"],
          ["assets/frames/f-919.jpg", "assets/frames/f-920.jpg", "assets/frames/f-921.jpg", "assets/frames/f-922.jpg", "assets/frames/f-923.jpg"],
          ["assets/frames/f-925.jpg", "assets/frames/f-926.jpg", "assets/frames/f-927.jpg", "assets/frames/f-928.jpg", "assets/frames/f-929.jpg"],
          ["assets/frames/f-931.jpg", "assets/frames/f-932.jpg", "assets/frames/f-933.jpg", "assets/frames/f-934.jpg", "assets/frames/f-935.jpg"]
        ],
        "textSeries": [
          ["assets/text-frames/f-901.jpg", "assets/text-frames/f-902.jpg", "assets/text-frames/f-903.jpg", "assets/text-frames/f-904.jpg", "assets/text-frames/f-905.jpg"],
          ["assets/text-frames/f-907.jpg", "assets/text-frames/f-908.jpg", "assets/text-frames/f-909.jpg", "assets/text-frames/f-910.jpg", "assets/text-frames/f-911.jpg"],
          ["assets/text-frames/f-913.jpg", "assets/text-frames/f-914.jpg", "assets/text-frames/f-915.jpg", "assets/text-frames/f-916.jpg", "assets/text-frames/f-917.jpg"],
          ["assets/text-frames/f-919.jpg", "assets/text-frames/f-920.jpg", "assets/text-frames/f-921.jpg", "assets/text-frames/f-922.jpg", "assets/text-frames/f-923.jpg"],
          ["assets/text-frames/f-925.jpg", "assets/text-frames/f-926.jpg", "assets/text-frames/f-927.jpg", "assets/text-frames/f-928.jpg", "assets/text-frames/f-929.jpg"],
          ["assets/text-frames/f-931.jpg", "assets/text-frames/f-932.jpg", "assets/text-frames/f-933.jpg", "assets/text-frames/f-934.jpg", "assets/text-frames/f-935.jpg"]
        ]
      }
    ]
  },
  {
    "code": "D2",
    "name": "No release",
    "count": 33,
    "examples": [
      {
        "task": "Place bread skillet",
        "series": [
          ["assets/frames/f-937.jpg", "assets/frames/f-938.jpg", "assets/frames/f-939.jpg", "assets/frames/f-940.jpg", "assets/frames/f-941.jpg"],
          ["assets/frames/f-943.jpg", "assets/frames/f-944.jpg", "assets/frames/f-945.jpg", "assets/frames/f-946.jpg", "assets/frames/f-947.jpg"],
          ["assets/frames/f-949.jpg", "assets/frames/f-950.jpg", "assets/frames/f-951.jpg", "assets/frames/f-952.jpg", "assets/frames/f-953.jpg"],
          ["assets/frames/f-955.jpg", "assets/frames/f-956.jpg", "assets/frames/f-957.jpg", "assets/frames/f-958.jpg", "assets/frames/f-959.jpg"],
          ["assets/frames/f-961.jpg", "assets/frames/f-962.jpg", "assets/frames/f-963.jpg", "assets/frames/f-964.jpg", "assets/frames/f-965.jpg"],
          ["assets/frames/f-967.jpg", "assets/frames/f-968.jpg", "assets/frames/f-969.jpg", "assets/frames/f-970.jpg", "assets/frames/f-971.jpg"]
        ],
        "textSeries": [
          ["assets/text-frames/f-937.jpg", "assets/text-frames/f-938.jpg", "assets/frames/f-937.jpg", "assets/text-frames/f-940.jpg", "assets/text-frames/f-941.jpg"],
          ["assets/text-frames/f-943.jpg", "assets/text-frames/f-944.jpg", "assets/text-frames/f-945.jpg", "assets/text-frames/f-946.jpg", "assets/text-frames/f-947.jpg"],
          ["assets/text-frames/f-949.jpg", "assets/text-frames/f-950.jpg", "assets/text-frames/f-951.jpg", "assets/text-frames/f-952.jpg", "assets/text-frames/f-953.jpg"],
          ["assets/text-frames/f-955.jpg", "assets/text-frames/f-956.jpg", "assets/text-frames/f-957.jpg", "assets/text-frames/f-958.jpg", "assets/text-frames/f-959.jpg"],
          ["assets/text-frames/f-961.jpg", "assets/text-frames/f-962.jpg", "assets/text-frames/f-963.jpg", "assets/text-frames/f-964.jpg", "assets/text-frames/f-965.jpg"],
          ["assets/text-frames/f-967.jpg", "assets/text-frames/f-968.jpg", "assets/text-frames/f-969.jpg", "assets/text-frames/f-970.jpg", "assets/text-frames/f-971.jpg"]
        ]
      },
      {
        "task": "Place can basket",
        "series": [
          ["assets/frames/f-973.jpg", "assets/frames/f-974.jpg", "assets/frames/f-975.jpg", "assets/frames/f-976.jpg", "assets/frames/f-977.jpg"],
          ["assets/frames/f-979.jpg", "assets/frames/f-980.jpg", "assets/frames/f-981.jpg", "assets/frames/f-982.jpg", "assets/frames/f-983.jpg"],
          ["assets/frames/f-985.jpg", "assets/frames/f-986.jpg", "assets/frames/f-987.jpg", "assets/frames/f-988.jpg", "assets/frames/f-989.jpg"],
          ["assets/frames/f-991.jpg", "assets/frames/f-992.jpg", "assets/frames/f-993.jpg", "assets/frames/f-994.jpg", "assets/frames/f-995.jpg"],
          ["assets/frames/f-997.jpg", "assets/frames/f-998.jpg", "assets/frames/f-999.jpg", "assets/frames/f-1000.jpg", "assets/frames/f-1001.jpg"],
          ["assets/frames/f-1003.jpg", "assets/frames/f-1004.jpg", "assets/frames/f-1005.jpg", "assets/frames/f-1006.jpg", "assets/frames/f-1007.jpg"]
        ],
        "textSeries": [
          ["assets/text-frames/f-973.jpg", "assets/text-frames/f-974.jpg", "assets/text-frames/f-975.jpg", "assets/text-frames/f-976.jpg", "assets/text-frames/f-977.jpg"],
          ["assets/text-frames/f-979.jpg", "assets/text-frames/f-980.jpg", "assets/text-frames/f-981.jpg", "assets/text-frames/f-982.jpg", "assets/text-frames/f-983.jpg"],
          ["assets/text-frames/f-985.jpg", "assets/text-frames/f-986.jpg", "assets/text-frames/f-987.jpg", "assets/text-frames/f-988.jpg", "assets/text-frames/f-989.jpg"],
          ["assets/text-frames/f-991.jpg", "assets/text-frames/f-992.jpg", "assets/text-frames/f-993.jpg", "assets/text-frames/f-994.jpg", "assets/text-frames/f-995.jpg"],
          ["assets/text-frames/f-997.jpg", "assets/text-frames/f-998.jpg", "assets/text-frames/f-999.jpg", "assets/text-frames/f-1000.jpg", "assets/text-frames/f-1001.jpg"],
          ["assets/text-frames/f-1003.jpg", "assets/text-frames/f-1004.jpg", "assets/text-frames/f-1005.jpg", "assets/text-frames/f-1006.jpg", "assets/text-frames/f-1007.jpg"]
        ]
      }
    ]
  }
];
