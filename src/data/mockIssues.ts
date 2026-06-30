import { Issue } from "../types";

export const INITIAL_MOCK_ISSUES: Issue[] = [
  {
    id: "iss-1",
    title: "MG Road Pothole Cluster",
    description: "A cluster of three deep potholes on MG Road, right after the main traffic signal. They are causing auto-rickshaws and two-wheelers to swerve dangerously into oncoming traffic to avoid tire damage.",
    category: "Roads & Sidewalks",
    urgency: "High",
    latitude: 28,
    longitude: 34,
    status: "In Progress",
    reportedBy: "Sneha Iyer",
    reportedAt: "2026-06-25T14:32:00Z",
    validations: ["manavp0989@gmail.com", "alex.k@community.org", "julia_b@gmail.com"],
    imageUrl: "https://images.unsplash.com/photo-1515162305285-0293e4767cc2?auto=format&fit=crop&q=80&w=600",
    comments: [
      {
        id: "c-1",
        userName: "Amit Patel",
        text: "Almost damaged my axle here last night. Thanks for reporting!",
        createdAt: "2026-06-25T16:10:00Z"
      },
      {
        id: "c-2",
        userName: "City Clerk (Automated Dispatch)",
        text: "Work order #ROAD-8821 created. Subcontractor scheduled for visual inspection.",
        createdAt: "2026-06-26T08:00:00Z"
      }
    ],
    aiAnalysis: {
      category: "Roads & Sidewalks",
      urgency: "High",
      confidence: 0.98,
      estimatedImpact: 65,
      tags: ["Pavement Damage", "Traffic Danger", "Bike Lane Safety"],
      actionPlan: [
        "Deploy safety signage and cones around the pothole group.",
        "Perform subgrade moisture analysis to check for hidden sinkholes.",
        "Execute rapid asphalt patching during low-traffic afternoon hours.",
        "Schedule full-lane repaving during the municipal autumn resurfacing cycle."
      ],
      summary: "This pothole group poses an immediate risk to cyclist and motorist lanes. Repair crews have been dispatched to install temporary safety markings ahead of patching."
    },
    escalation: {
      slaHours: 72,
      deadlineAt: "2026-06-28T14:32:00Z",
      responsibleOfficer: "Shri Rajeev Mehta (Ward 4 Roads Lead)",
      officerHandle: "@RajMehtaWard4",
      escalationStage: "Escalated & Publicly Published",
      draftCallout: "🚨 SLA OVERDUE: It has been 5 days since 47 residents verified the dangerous pothole cluster on MG Road. Swerving vehicles pose severe two-wheeler and auto risks. CC: @MunicipalCorp @RajMehtaWard4 #UrbanAccountability Issue ID: #iss-1",
      lastCheckedAt: "2026-06-30T07:45:00Z"
    }
  },
  {
    id: "iss-2",
    title: "Karol Bagh Water Pipeline Burst",
    description: "Clean water is actively leaking under high pressure from the municipal pipeline at the corner of Link Road, Karol Bagh. It has created a continuous stream of water flooding the busy market walkway.",
    category: "Utilities & Water",
    urgency: "Critical",
    latitude: 64,
    longitude: 58,
    status: "Verified",
    reportedBy: "Dinesh Chandra",
    reportedAt: "2026-06-28T09:15:00Z",
    validations: ["manavp0989@gmail.com", "sarah.j@gmail.com"],
    imageUrl: "https://images.unsplash.com/photo-1542044896530-05d85be9b11a?auto=format&fit=crop&q=80&w=600",
    comments: [
      {
        id: "c-3",
        userName: "Sneha Iyer",
        text: "It is flooding the sidewalk, pedestrians have to step into traffic to cross!",
        createdAt: "2026-06-28T10:22:00Z"
      }
    ],
    aiAnalysis: {
      category: "Utilities & Water",
      urgency: "Critical",
      confidence: 0.96,
      estimatedImpact: 82,
      tags: ["Water Wastage", "Flooding", "Hydrant Malfunction"],
      actionPlan: [
        "Coordinate with municipal water utility dispatch for urgent water main isolation.",
        "Secure the flooding sidewalk zone with water diversion barriers.",
        "Deconstruct hydrant base, replace compromised gaskets and corroded seals.",
        "Test emergency high-pressure discharge thresholds to verify fire safety standards."
      ],
      summary: "Active water mains leaking at high volumes present high erosion and pedestrian routing hazards. Utility services have marked this coordinate for emergency plumbing triage."
    },
    escalation: {
      slaHours: 24,
      deadlineAt: "2026-06-29T09:15:00Z",
      responsibleOfficer: "Commissioner Ananya Shinde (Water Supply Division)",
      officerHandle: "@AShindeWaterBMC",
      escalationStage: "Escalated & Publicly Published",
      draftCallout: "⚠️ CRITICAL HAZARD UNRESOLVED: High-pressure municipal pipeline water burst has continued for 48+ hours at Karol Bagh link road, bypassing the 24-hr emergency SLA threshold. CC: @AShindeWaterBMC @BMCHelpline #WaterWastage #CitySafety Issue ID: #iss-2",
      lastCheckedAt: "2026-06-30T07:45:00Z"
    }
  },
  {
    id: "iss-3",
    title: "Shivaji Park Damaged Swings",
    description: "The support chains on two of the main children's swings in Shivaji Park playground are heavily rusted and one has completely snapped, leaving a sharp dangling metal hook exposed.",
    category: "Public Facilities",
    urgency: "Low",
    latitude: 42,
    longitude: 18,
    status: "Reported",
    reportedBy: "Manoj Tiwari",
    reportedAt: "2026-06-29T11:05:00Z",
    validations: [],
    imageUrl: "https://images.unsplash.com/photo-1519331379826-f10be5486c6f?auto=format&fit=crop&q=80&w=600",
    comments: [],
    aiAnalysis: {
      category: "Public Facilities",
      urgency: "Low",
      confidence: 0.94,
      estimatedImpact: 18,
      tags: ["Playground Safety", "Parks & Rec", "Metal Fatigue"],
      actionPlan: [
        "Place safety caution wrap around the swing sets.",
        "Dismantle damaged swings and rusty suspension chain linkages.",
        "Source industrial galvanized chain matching certified safety codes.",
        "Install replacement swings and log compliance check."
      ],
      summary: "Broken swing chains present minor recreational safety hazards. Repairs are scheduled during the next weekly parks maintenance rounds."
    },
    escalation: {
      slaHours: 336, // 14 days
      deadlineAt: "2026-07-13T11:05:00Z",
      responsibleOfficer: "Director Vinayak Rao (Parks & Recreational Spaces)",
      officerHandle: "@VinayakRaoParks",
      escalationStage: "Active",
      draftCallout: "📝 SLA COUNTDOWN: Children's playground swings in Shivaji Park remain out of service with a broken chain hook. 13 days remaining on low-priority SLA window before auto-alert. CC: @VinayakRaoParks #CommunityUpdate Issue ID: #iss-3",
      lastCheckedAt: "2026-06-30T07:45:00Z"
    }
  },
  {
    id: "iss-4",
    title: "Noida Sector 15 Underpass Blackout",
    description: "The streetlights inside the Noida Sector 15 pedestrian subway/underpass are completely non-functional, leaving commuters in total darkness, creating a severe safety hazard.",
    category: "Lighting & Electricity",
    urgency: "Medium",
    latitude: 78,
    longitude: 26,
    status: "Reported",
    reportedBy: "Kiran Sharma",
    reportedAt: "2026-06-27T15:45:00Z", // Shifted back to trigger warning status (reported 2.5 days ago)
    validations: ["alex.k@community.org"],
    imageUrl: "https://images.unsplash.com/photo-1509024644558-2f56ce76c490?auto=format&fit=crop&q=80&w=600",
    comments: [
      {
        id: "c-4",
        userName: "Kiran Sharma",
        text: "Feels extremely unsafe walking back from the subway station underpass.",
        createdAt: "2026-06-27T15:46:00Z"
      }
    ],
    aiAnalysis: {
      category: "Lighting & Electricity",
      urgency: "Medium",
      confidence: 0.95,
      estimatedImpact: 45,
      tags: ["Electrical Failure", "Public Safety", "Lighting Corridor"],
      actionPlan: [
        "Inspect luminaire power supply line voltages inside the access pole.",
        "Replace failing LED drivers and check photocell sensitivity.",
        "Ensure structural pole insulation remains undamaged by weathering.",
        "Trigger remote test pattern during off-peak hours to confirm continuous illumination."
      ],
      summary: "Underpass dark spots reduce natural neighborhood safety buffers. Streetlight maintenance has been queued to replace bulb drivers."
    },
    escalation: {
      slaHours: 168, // 7 days
      deadlineAt: "2026-07-04T15:45:00Z",
      responsibleOfficer: "Superintendent Sandeep Patil (Electrical Grid Operations)",
      officerHandle: "@SPatilElectric",
      escalationStage: "Warning Sent",
      draftCallout: "⚡ PRE-ESCALATION WARNING: Noida Sector 15 pedestrian underpass lighting remains out of service for 3 days. Warning alert sent to superintendent. SLA expires in 4 days. CC: @SPatilElectric #UrbanGrids #SafetyCorridors Issue ID: #iss-4",
      lastCheckedAt: "2026-06-30T07:45:00Z"
    }
  },
  {
    id: "iss-5",
    title: "Overflowing Garbage near Cubbon Park",
    description: "The municipal garbage bins right outside Cubbon Park entrance have overflowed entirely, spilling plastic boxes, domestic waste, and rotten vegetables across the footpath, attracting stray dogs and crows.",
    category: "Waste & Environment",
    urgency: "Medium",
    latitude: 16,
    longitude: 76,
    status: "Resolved",
    reportedBy: "Sneha Iyer",
    reportedAt: "2026-06-24T08:12:00Z",
    validations: ["manavp0989@gmail.com", "sarah.j@gmail.com", "david.c@gmail.com", "alex.k@community.org"],
    imageUrl: "https://images.unsplash.com/photo-1530587191325-3db32d826c18?auto=format&fit=crop&q=80&w=600",
    comments: [
      {
        id: "c-5",
        userName: "Sneha Iyer",
        text: "There are crows tearing garbage apart. Needs bigger bins!",
        createdAt: "2026-06-24T09:00:00Z"
      },
      {
        id: "c-6",
        userName: "Waste Collector (Central)",
        text: "Special collection route dispatched. Area cleared and sanitized.",
        createdAt: "2026-06-24T15:30:00Z"
      }
    ],
    aiAnalysis: {
      category: "Waste & Environment",
      urgency: "Medium",
      confidence: 0.91,
      estimatedImpact: 35,
      tags: ["Sanitation", "Wildlife Interference", "Park Maintenance"],
      actionPlan: [
        "Dispatch secondary municipal collector for immediate waste pickup.",
        "Sanitize grass and paved surrounding areas to remove biological residues.",
        "Verify if additional garbage containers are required at high-traffic zones.",
        "Submit waste density reports to park scheduling units."
      ],
      summary: "Uncontained litter diminishes public park values and attracts wild animals. Cleanliness services have completed a clearance sweep."
    },
    escalation: {
      slaHours: 168,
      deadlineAt: "2026-07-01T08:12:00Z",
      responsibleOfficer: "Chief Inspector Meera Deshmukh (Solid Waste Management)",
      officerHandle: "@MDeshmukhSWM",
      escalationStage: "Active",
      draftCallout: "✅ MET SLA TARGET: Cubbon Park entrance garbage overflow resolved within 6 hours (SLA window was 7 days). Outstanding rapid turnaround by the ward team! CC: @MDeshmukhSWM #SLAComplete #CleanCities",
      lastCheckedAt: "2026-06-24T15:30:00Z"
    }
  }
];
