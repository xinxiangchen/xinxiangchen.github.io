/**
 * ============================================================================
 * PERSONAL WEBSITE DATA CONFIG — Yirui Yuan
 * Pure English Minimalist Academic Homepage
 * ============================================================================
 */
window.SITE_DATA = {
  profile: {
    name: "Yirui Yuan",
    role: "Second-year undergraduate in Artificial Intelligence at South China University of Technology",
    affiliation: "South China University of Technology",
    location: "Guangzhou, China",
    email: "thefinaldance1984@gmail.com",
    github: "https://github.com/xinxiangchen",
    scholar: "https://scholar.google.com/citations?user=tiz6QhsAAAAJ",
    cvPdfPath: "assets/CV_English.pdf",
    cvPdfPathZh: "assets/CV_Chinese.pdf",
    cvPhoto: "assets/cv_photo.jpg",
    avatar: "assets/avatar.jpg",
    bio: [
      "Machine intelligence is advancing at an extraordinary pace, and physical intelligence is still in its infancy. I am excited to explore the questions that will shape my own research direction and, in the process, contribute to the development of physical AI.",
      "Right now, I work on world models and on the hardware and control algorithms for dexterous robotic hands. If you're working on similar problems or just want to talk robots, I'd love to hear from you."
    ],
    interests: [
      {
        title: "Dexterous Manipulation & VLA",
        desc: "Task-driven asymmetric hand co-design (HASP, 4+4+3), glove/VR teleoperation, and VLA policy learning (ACT, XVLA, SmolVLA, Pi0.5)."
      },
      {
        title: "Visual World Models & Physical Inference",
        desc: "Inferring latent physical conditions (mass, friction, damping) in closed form from a world model's own Jacobian (JaCA) for sample-efficient planning."
      }
    ],
    researchExperience: [
      {
        institution: "South China University of Technology",
        lab: "Human-Centered AI Lab (HAI Lab)",
        labUrl: "https://scuthcc.top/index.php/home-2-2/",
        period: "2026.08 – Present",
        rolePrefix: "Undergraduate Researcher advised by",
        advisor: "Prof. Yang Gao",
        advisorUrl: "https://scuthcc.top/index.php/home-2-2/",
        desc: "Research on Embodied AI, dexterous robotic hands, and visual world models.",
        logo: "assets/scut_logo.png"
      }
    ]
  },

  /* ==========================================================================
   * FOUR SELECTED WORKS (Home)
   * ========================================================================== */
  featuredWorks: [
    {
      id: "rss-paper",
      badge: "RSS '27",
      route: "research",
      thumb: "assets/media/hasp/hasp_hand_cad.png",
      thumbSize: { width: 1360, height: 688 },
      thumbFit: "contain",
      title: "Hold with a Plate, Act with Two Digits: An Asymmetric Hand for Supported Dexterity",
      summary: "Analyzing embodied tasks and existing hands shows that most designs spend 50–60% of their actuators on the three most redundant ulnar digits. Replicating functional division rather than anatomy — placing DoFs where independent motion is needed and contact surface where support is needed — HASP (4+4+3) keeps the thumb and index independent while merging the ulnar digits with part of the palm into a 3-DoF actively posed support plate, optimized by task-guided search while preserving direct human motion driving.",
      tags: ["HASP Hand", "4+4+3", "Supported Dexterity", "Co-Design"],
      role: "2026.10 – 2026.12 · Co-First Author (1st) · Under Review"
    },
    {
      id: "cvpr-paper",
      badge: "CVPR '27",
      route: "research",
      thumb: "assets/media/jaca/jaca_overview.png",
      thumbSize: { width: 1792, height: 708 },
      thumbFit: "contain",
      title: "The Answer Lies Within: Inferring Hidden Physics from a World Model's Own Jacobian",
      summary: "Shows that a trained latent world model lacks environment conditions rather than physical laws. JaCA turns prediction residuals into linear constraints via the frozen predictor's own Jacobian for closed-form Gaussian inference — lifting mean planning success from 48.4% (unadapted LeWM) to 58.2% / 60.5% with 2 / 4 interactions (+9.8 / +12.1 pts over LeWM, and +7.9 / +9.6 pts over PhysiCalWorld).",
      tags: ["JaCA", "Visual World Models", "Closed-Form Inference"],
      role: "2026.09 – 2026.11 · Co-First Author (2nd) · Under Review"
    },
    {
      id: "embedded-project",
      badge: "UBICOMP '26",
      route: "projects",
      galleryRef: "wearagent-ubicomp",
      thumb: "assets/media/wearagent/fig4a_wearable_prototype.png",
      thumbSize: { width: 1952, height: 806 },
      title: "WearAgent: Multimodal Assistive Navigation & Grasping on RT-Thread and RK3588",
      summary: "Non-visual assistance requires more than describing a scene — it must connect user intent to an immediately actionable physical move. WearAgent introduces Actionable Spatial Intention as an explicit contract between perception and guidance, pairing edge VLM/stereo grounding on RK3588 with low-latency embodied feedback across smart glasses and an RT-Thread directional haptic wristband.",
      tags: ["UbiComp '26", "Spatial Intention", "RT-Thread", "RK3588", "Haptics"],
      role: "2026.04 – 2026.07 · Co-First Author (1st) & National 3rd Prize"
    },
    {
      id: "digital-human-project",
      badge: "DIGITAL HUMAN",
      route: "projects",
      thumb: "assets/media/dsm/image15.png",
      thumbSize: { width: 2048, height: 1218 },
      video: "assets/media/dsm/media1.mp4",
      title: "Digital Soul Mirror: Personalized LLM Companion with Streaming Voice Interaction",
      summary: "Led a privacy-preserving local digital companion built by LoRA fine-tuning Qwen3-8B in LLaMA-Factory on curated personal dialogue and persona datasets under System Persona constraints, paired with FunASR + CosyVoice streaming speech and a web chat UI.",
      tags: ["Qwen3-8B", "LoRA", "LLaMA-Factory", "FunASR", "CosyVoice"],
      role: "2025.09 – 2025.12 · Project Lead"
    }
  ],

  /* ==========================================================================
   * RESEARCH PAGE (Reverse-Chronological Order: Latest -> Earlier)
   * ========================================================================== */
  research: [
    {
      id: "rss-paper",
      category: "paper",
      badge: "RSS '27",
      venue: "2026.10 – 2026.12 · Robotics: Science and Systems (RSS 2027, Under Review)",
      title: "Hold with a Plate, Act with Two Digits: An Asymmetric Hand for Supported Dexterity",
      authors: "Yirui Yuan*, Chenxu Zhang*, Wolin Liang, Zhanpeng Jin, Yang Gao (* Equal Contribution)",
      desc: "Analyzing embodied manipulation tasks alongside 184 existing hands reveals that most multi-finger designs allocate 50–60% of their actuators to the three ulnar digits — the most kinematically redundant part of the hand. Our principle is to replicate the human hand's functional division rather than its anatomy: degrees of freedom go where independent motion is needed, and contact surface goes where support is needed. HASP (Hold-and-Act with a Support Plate) allocates 11 actuators as 4+4+3, keeping the thumb and index finger independent while merging the ulnar digits and part of the palm into a 3-actuator actively posed support plate. Its allocation and geometry are determined by a task-guided search weighting thumb–index dexterity and plate–palm holding equally, while preserving direct thumb–index correspondence so human motion can drive it directly.",
      videoLabel: "HASP Mechanical Design, Tasks & Teleoperation",
      thumb: "assets/media/hasp/hasp_hand_cad.png",
      thumbFit: "contain",
      gallery: [
        { src: "assets/media/hasp/hasp_overview.png", caption: "Fig. 2 — HASP (4+4+3) Exploded Design, Budget Curve & Four Hardware Tasks" },
        { src: "assets/media/hasp/hasp_teleop.png", caption: "Fig. 3 — Wuji Glove & Vive Tracker Teleoperation Setup (7/10 vs. 3/10 & 1/10)" },
        { src: "assets/media/hasp/hasp_landscape.png", caption: "Fig. 1 — Supported Dexterity Task Landscape (Dexterity vs. Stability)" }
      ],
      statusNote: "Manuscript under double-blind review · Code & preprint upon decision",
      links: {},
      bibtex: `@unpublished{yuan2027hasp,
  title  = {Hold with a Plate, Act with Two Digits: An Asymmetric Hand for Supported Dexterity},
  author = {Yuan, Yirui and Zhang, Chenxu and Liang, Wolin and Jin, Zhanpeng and Gao, Yang},
  note   = {Submitted to Robotics: Science and Systems (RSS)},
  year   = {2027}
}`
    },
    {
      id: "cvpr-paper",
      category: "paper",
      badge: "CVPR '27",
      venue: "2026.09 – 2026.11 · IEEE/CVF CVPR 2027 (Under Review)",
      title: "The Answer Lies Within: Inferring Hidden Physics from a World Model's Own Jacobian",
      authors: "Chenxu Zhang*, Yirui Yuan*, Chenyang Zheng*, Wolin Liang, Chen Li†, Zhanpeng Jin†, Yang Gao† (* Equal Contribution, † Corresponding Authors)",
      desc: "Demonstrates that when deployed in environments with unseen mass, friction, or damping, a trained latent world model lacks environment conditions rather than physical laws: adjusting only the condition of a frozen predictor matches retraining. JaCA (Jacobian Context Aggregation) turns each prediction residual into a linear constraint via the predictor's own Jacobian and aggregates them into an order-invariant, closed-form Gaussian belief without a separate context encoder or physical labels. Across Reacher, Two-Puck, PushT, and PointMaze, JaCA lifts mean planning success from 48.4% (unadapted LeWM) to 58.2% (K=2) and 60.5% (K=4) — outperforming LeWM by +9.8 / +12.1 pts and PhysiCalWorld by +7.9 / +9.6 pts — while recovering 96.6% of known-physics prediction gain on Reacher.",
      videoLabel: "JaCA Overview, Physical Inference & Rollouts",
      thumb: "assets/media/jaca/jaca_overview.png",
      thumbFit: "contain",
      gallery: [
        { src: "assets/media/jaca/jaca_overview.png", caption: "Fig. 3 — Overview of JaCA: Closed-Form Inference with the Model's Own Jacobian" },
        { src: "assets/media/jaca/jaca_teaser.png", caption: "Fig. 1 — Adaptation as Order-Free Physical Belief Inference" },
        { src: "assets/media/jaca/jaca_rollout.png", caption: "Fig. 7 — Two-Puck Qualitative Rollouts & Same-Action Predictions (K=8)" }
      ],
      statusNote: "Manuscript under double-blind review · Code & preprint upon decision",
      links: {},
      bibtex: `@unpublished{zhang2027jaca,
  title  = {The Answer Lies Within: Inferring Hidden Physics from a World Model's Own Jacobian},
  author = {Zhang, Chenxu and Yuan, Yirui and Zheng, Chenyang and Liang, Wolin and Li, Chen and Jin, Zhanpeng and Gao, Yang},
  note   = {Submitted to IEEE/CVF CVPR},
  year   = {2027}
}`
    },
    {
      id: "foredex-icra",
      category: "paper",
      badge: "ICRA '27",
      venue: "2026.07 – 2026.09 · IEEE ICRA 2027 (Under Review)",
      title: "ForeDex: Calibration-Free Dexterous Teleoperation from Forearm sEMG for Unseen Operators",
      authors: "Zhoutong Liu, Wolin Liang, Yingjing Xiao, Yirui Yuan, Liang Wang, Xiaohai Li, Yue Zhou, Yuhan Xi, Chenxu Zhang, Zhanpeng Jin, Yang Gao† († Corresponding Author)",
      desc: "Glove-free dexterous teleoperation using an eight-channel forearm sEMG armband and a wrist tracker to control a Linker Hand L20 on a RealMan arm while leaving the operator's fingers completely uninstrumented. A signal encoder initialized with self-supervised PULSE pretraining is jointly trained with a causal Transformer pose decoder on historical paired EMG–Wuji-glove recordings to predict bone directions and reconstruct a wrist-local hand skeleton for fixed geometric retargeting — requiring zero on-site fine-tuning or glove calibration. Achieves 15.21 mm MPJPE₁₅ on recording holdouts and 20.26 mm on unseen participants, and across 2,200 physical trials over 11 tasks (2 seen and 8 unseen operators) reaches 80.4% / 67.5% precision-pinch and 80.0% / 65.2% power-grasp success.",
      videoLabel: "ForeDex Teleoperation Demo",
      video: "assets/media/foredex/foredex_demo.mp4",
      thumb: "assets/media/foredex/foredex_teaser.png",
      thumbFit: "contain",
      gallery: [
        { src: "assets/media/foredex/foredex_teaser.png", caption: "Fig. 1 — ForeDex Glove-Free sEMG Teleoperation Setup, Pipeline & Grasping Trials" },
        { src: "assets/media/foredex/foredex_method.png", caption: "Fig. 2 — Self-Supervised PULSE Pretraining, Causal EMG-to-Skeleton Decoder & Fixed L20 Retargeting" },
        { src: "assets/media/foredex/foredex_demos.png", caption: "Fig. 4 — Physical Precision-Pinch & Power-Grasp Demonstrations on Linker Hand L20" }
      ],
      statusNote: "Manuscript under double-blind review · Code & preprint upon decision",
      links: {},
      bibtex: `@unpublished{liu2027foredex,
  title  = {ForeDex: Calibration-Free Dexterous Teleoperation from Forearm sEMG for Unseen Operators},
  author = {Liu, Zhoutong and Liang, Wolin and Xiao, Yingjing and Yuan, Yirui and Wang, Liang and Li, Xiaohai and Zhou, Yue and Xi, Yuhan and Zhang, Chenxu and Jin, Zhanpeng and Gao, Yang},
  note   = {Submitted to IEEE International Conference on Robotics and Automation (ICRA)},
  year   = {2027}
}`
    },
    {
      id: "wearagent-ubicomp",
      category: "paper",
      badge: "UBICOMP '26",
      venue: "2026.04 – 2026.07 · WearAgent 2026 Workshop @ ACM UbiComp Companion '26",
      title: "From Scene Understanding to Spatial Intention: A Personal Wearable Agent for Non-Visual Guidance",
      authors: "Yirui Yuan*, Chenghang Li*, Shurui Zhang*, Yang Gao (* Equal Contribution, Co-First 1st)",
      desc: "Blind and low-vision assistance requires more than naming objects — users need guidance that bridges task intent to a feasible next physical action. We introduce Actionable Spatial Intention (ASI), an explicit, inspectable runtime contract that binds a grounded scene entity to a body-relative spatial relation, validity state, and feedback modality. Rather than overloading the user with raw visual narration, the system partitions open-world VLM grounding and stereo depth onto an RK3588 edge computer while delivering quiet, deterministic action cues on the body through smart glasses and an RT-Thread directional haptic wristband.",
      videoLabel: "WearAgent Prototype & Architecture",
      thumb: "assets/media/wearagent/fig4a_wearable_prototype.png",
      gallery: [
        { src: "assets/media/wearagent/fig4a_wearable_prototype.png", caption: "Wearable Prototype: Stereo Smart Glasses, RK3588 & Haptic Wristband" },
        { src: "assets/media/wearagent/overall_architecture.png", caption: "WearAgent & Actionable Spatial Intention (ASI) Architecture" }
      ],
      links: { project: "https://wearagent.github.io/", paper: "https://doi.org/10.1145/3798063.3839200" },
      bibtex: `@inproceedings{yuan2026wearagent,
  title     = {From Scene Understanding to Spatial Intention: A Personal Wearable Agent for Non-Visual Guidance},
  author    = {Yuan, Yirui and Li, Chenghang and Zhang, Shurui and Gao, Yang},
  booktitle = {Companion of the 2026 ACM International Joint Conference on Pervasive and Ubiquitous Computing (UbiComp Companion '26)},
  year      = {2026},
  doi       = {10.1145/3798063.3839200}
}`
    }
  ],

  /* ==========================================================================
   * ENGINEERING PAGE (Reverse-Chronological Order: Latest -> Earlier)
   * ========================================================================== */
  engineering: [
    {
      id: "hasp-hardware",
      category: "hardware",
      badge: "2026.10 – 2026.12 · CUSTOM HAND",
      title: "HASP (4+4+3) 11-Actuator Asymmetric Dexterous Hand",
      desc: "Mechanical design and MuJoCo model of HASP: 11 DYNAMIXEL XM335-T323-T actuators allocated across an independent 4-DoF thumb, 4-DoF index finger, and 3-DoF wide support plate with compliant TPU pads.",
      specs: [
        { label: "Actuators", val: "11× DYNAMIXEL XM335-T323-T (4+4+3)" },
        { label: "Teleop", val: "7/10 Hold & Pull (vs. 3/10 & 1/10)" }
      ],
      images: [
        { src: "assets/media/hasp/hasp_hand_cad.png", caption: "HASP (4+4+3) Exploded Mechanical Architecture" },
        { src: "assets/media/hasp/hasp_tasks.png", caption: "Four Hardware Verification Tasks" },
        { src: "assets/media/hasp/hasp_teleop.png", caption: "Wuji Glove & Vive Tracker Teleoperation Rig" }
      ]
    },
    {
      id: "glove-teleop",
      category: "teleop",
      badge: "2026.09 – 2026.10 · VLA & TELEOP",
      title: "RoboTwin & SO-101 LeRobot VLA Pipeline + Wuji Glove / SteamVR Teleoperation",
      desc: "End-to-end embodied manipulation and low-latency teleoperation stacks spanning simulation and real hardware: (1) generated 50 three-block stacking demonstrations in RoboTwin to benchmark ACT, and collected teleoperated demonstrations on an SO-101 arm via LeRobot across pick-and-place, stacking, and long-horizon tasks comparing ACT against LoRA-tuned XVLA, SmolVLA, and Pi0.5; (2) 120 Hz Wuji data-glove + 250 Hz HTC Vive Tracker 6-DoF wrist tracking driving asymmetric (HASP) and multi-finger hands in MuJoCo.",
      specs: [
        { label: "Sim & Real VLA", val: "RoboTwin (50-Demo ACT) · SO-101 LeRobot (ACT, XVLA, SmolVLA, Pi0.5)" },
        { label: "Glove & Pose", val: "Wuji Data Glove (120 Hz) + Vive Tracker (250 Hz)" },
        { label: "Retargeting", val: "Bounded Least-Squares Thumb Fit + Palmar Surface Fit" },
        { label: "Repository", val: "github.com/xinxiangchen/robotwinexperiments" }
      ],
      images: [
        { src: "assets/media/robotwin/single_arm_test_setup.png", caption: "SO-101 Real-Robot Manipulation Test Setup" },
        { src: "assets/media/robotwin/dual_arm_hardware_preview.jpg", caption: "Dual-Arm Hardware Trajectory Validation Still" },
        { src: "assets/media/robotwin/wuji_glove_hardware.jpg", caption: "Wuji Dexterous Teleoperation Data Glove" }
      ],
      videos: [
        { label: "Dual-Arm Trajectory Demo", src: "assets/media/robotwin/dual_arm_hardware_demo.mp4" }
      ]
    },
    {
      id: "embedded-project",
      category: "embedded",
      badge: "2026.04 – 2026.07 · RT-THREAD / WEARAGENT",
      title: "RT-Thread Multimodal Assistive Navigation & Grasping System",
      desc: "Co-designed and integrated a distributed wearable system across an RK3588 edge host, stereo cameras, ESP32-C3 smart glasses, and an STM32F411 RT-Thread haptic wristband (I2S audio, BLE/UART, BMI270 IMU, TCA9548A I²C mux, 4× DRV2605L ERM drivers). Deployed RKNN-quantized YOLO11s + LightStereo stereo depth alongside a Qwen3-VL Agent over JSON Lines, reaching 92.5% grasping and 96.3% obstacle-avoidance success.",
      specs: [
        { label: "Edge Compute", val: "RK3588 + RKNN (YOLO11s, LightStereo, Qwen3-VL)" },
        { label: "Glasses Node", val: "ESP32-C3 + I2S Mic + MAX98357A Audio" },
        { label: "Haptic Band", val: "STM32F411 + RT-Thread + BMI270 + 4× DRV2605L" },
        { label: "Evaluation", val: "92.5% Grasp · 96.3% Obstacle Avoidance" }
      ],
      images: [
        { src: "assets/media/wearagent/fig4a_wearable_prototype.png", caption: "Wearable Prototype: Stereo Glasses & Haptic Wristband" },
        { src: "assets/media/rtthread/rtthread_grasp_arch.png", caption: "3D Assistive Grasping Pipeline" },
        { src: "assets/media/rtthread/rtthread_obstacle_arch.png", caption: "Stereo Obstacle Avoidance Pipeline" }
      ],
      videos: [
        { label: "Grasp Algorithm", src: "assets/media/rtthread/rtthread_grasp_demo.mp4" },
        { label: "Obstacle Avoidance", src: "assets/media/rtthread/rtthread_obstacle_screen.mp4" },
        { label: "RK3588 Host", src: "assets/media/rtthread/rtthread_3588_hw.mp4" },
        { label: "Smart Glasses", src: "assets/media/rtthread/rtthread_glasses_hw.mp4" },
        { label: "Haptic Band", src: "assets/media/rtthread/rtthread_arm_hw.mp4" }
      ]
    },
    {
      id: "infinity-kingdom",
      category: "games",
      badge: "2026.05 – 2026.07 · GODOT 4 / C++",
      title: "Infinity Kingdom: Godot 4 Action Roguelite & Boss-Rush Prototype",
      desc: "Built a dark-fantasy 2D action roguelite and town boss-rush game in Godot 4 (GDScript with a C++ GDExtension scaffold) featuring three playable bloodlines (Knight, Ranger, Mage), stitched multi-room palace and town progression, an accessory relic and mid-run event deck, custom pixel-art UI, layered in-game audio mixing, multiple crown endings, and headless CI smoke tests.",
      specs: [
        { label: "Engine & Stack", val: "Godot 4.6 · GDScript · C++ GDExtension Scaffold" },
        { label: "Core Loop", val: "3 Playable Classes · Boss-Rush · Relic & Event Deck" },
        { label: "World & Endings", val: "13 Stitched Rooms · Multi-Ending Crown Progression" },
        { label: "Engineering", val: "Layered Audio Mixer · GitHub Actions Headless Tests" }
      ],
      images: [
        { src: "assets/media/infinity_kingdom/ik_title_art.png", caption: "Infinity Kingdom — Gothic Pixel-Art Title Backdrop" },
        { src: "assets/media/infinity_kingdom/ik_boss_battle.png", caption: "In-Game Boss Encounter (Mage vs. Armored Knight Boss)" },
        { src: "assets/media/infinity_kingdom/ik_stage_reward.png", caption: "Mid-Run Three-Choice Stage Reward & Relic Selection UI" }
      ]
    },
    {
      id: "digital-soul-mirror",
      category: "sensors",
      badge: "2025.09 – 2025.12 · FRESHMAN FALL",
      title: "Digital Soul Mirror: Personalized LLM Companion & Streaming Voice System",
      desc: "Led in Freshman Fall: curated instruction datasets from chat logs, personal writings, and personality questionnaires; applied LoRA fine-tuning to Qwen3-8B in LLaMA-Factory alongside System Persona constraints to mitigate persona drift; integrated FunASR and CosyVoice into a locally hosted web chat UI to safeguard personal data privacy.",
      specs: [
        { label: "Stage & Role", val: "2025.09 – 2025.12 · Project Lead" },
        { label: "LLM & Alignment", val: "Qwen3-8B + LoRA (LLaMA-Factory) + System Persona" },
        { label: "Voice Pipeline", val: "FunASR Speech Recognition + CosyVoice Synthesis" },
        { label: "Frontend", val: "Local Privacy-First HTML / CSS / JS Chat UI" }
      ],
      images: [
        { src: "assets/media/dsm/image15.png", caption: "Digital Soul Mirror Web Chat UI & SCUT Avatar" },
        { src: "assets/media/dsm/image40.png", caption: "Guided Persona Cloning Onboarding" }
      ],
      videos: [
        { label: "Live Dialogue Demo", src: "assets/media/dsm/media1.mp4" }
      ]
    }
  ],

  /* ==========================================================================
   * ABOUT PAGE
   * ========================================================================== */
  about: {
    education: [
      {
        school: "South China University of Technology (SCUT), Guangzhou",
        degree: "B.Eng. in Artificial Intelligence · GPA: 3.97 (Linear Algebra 99, Probability & Statistics 97, Python 97, C++ 96, Calculus 94 / 91)",
        period: "2025 – Present"
      }
    ],
    awards: [
      { title: "National Third Prize, National College Student Embedded Chip and System Design Competition", date: "2026.07" },
      { title: "Provincial First Prize, Cross-Strait & HK/Macau University Student Computer Innovation Competition", date: "2026.05" },
      { title: "Successful Participant (S Prize), Mathematical Contest in Modeling (MCM/ICM)", date: "2026.05" },
      { title: "Third-Class University Scholarship, South China University of Technology", date: "2026" },
      { title: "University First Prize, Baidu Brain Cup", date: "2025.12" }
    ],
    vision: "I believe physical intelligence emerges from the tight coupling of morphology, real-time sensing/control, and high-level algorithms. Rather than treating hardware as a fixed container for policies, I hope to co-design mechanisms, embedded interfaces, and embodied learning algorithms that make capable robots simpler, safer, and more natural to collaborate with.",
    personalInterests: [
      "Gunpla Scale Modeling",
      "Animation",
      "Mechatronics & Smart Hardware",
      "Embodied Robotics"
    ]
  },

  /* ==========================================================================
   * CV PAGE (English Academic CV)
   * ========================================================================== */
  cv: {
    summary: "Research Interests: Dexterous Manipulation & VLA, Visual World Models & Physical Inference.",
    education: [
      {
        title: "South China University of Technology (SCUT), Guangzhou",
        subtitle: "B.Eng. in Artificial Intelligence · GPA: 3.97 · Core Coursework: Linear Algebra (99), Probability & Statistics (97), Python (97), C++ (96), Calculus (94 / 91)",
        date: "2025 – Present"
      }
    ],
    publications: [
      {
        title: "Hold with a Plate, Act with Two Digits: An Asymmetric Hand for Supported Dexterity",
        subtitle: "Yirui Yuan*, Chenxu Zhang*, Wolin Liang, Zhanpeng Jin, Yang Gao (* Equal Contribution). Submitted to Robotics: Science and Systems (RSS 2027, Under Review).",
        tldr: "Co-designed an 11-actuator (4+4+3) asymmetric hand replacing the three redundant ulnar digits with an actively posed support plate, achieving 7/10 teleoperated hold-and-pull trials (vs. 3/10 and 1/10).",
        date: "2026.10 – 2026.12"
      },
      {
        title: "The Answer Lies Within: Inferring Hidden Physics from a World Model's Own Jacobian",
        subtitle: "Chenxu Zhang*, Yirui Yuan*, Chenyang Zheng*, Wolin Liang, Chen Li†, Zhanpeng Jin†, Yang Gao† (* Equal Contribution, † Corresponding Authors). Submitted to IEEE/CVF Conference on Computer Vision and Pattern Recognition (CVPR 2027, Under Review).",
        tldr: "Turns latent world-model residuals into linear constraints via the frozen predictor's own Jacobian for closed-form physics inference, lifting mean planning success to 58.2% / 60.5% (+9.8 / +12.1 pts over LeWM).",
        date: "2026.09 – 2026.11"
      },
      {
        title: "ForeDex: Calibration-Free Dexterous Teleoperation from Forearm sEMG for Unseen Operators",
        subtitle: "Zhoutong Liu, Wolin Liang, Yingjing Xiao, Yirui Yuan, Liang Wang, Xiaohai Li, Yue Zhou, Yuhan Xi, Chenxu Zhang, Zhanpeng Jin, Yang Gao† († Corresponding Author). Submitted to IEEE International Conference on Robotics and Automation (ICRA 2027, Under Review).",
        tldr: "Glove-free 8-channel forearm sEMG teleoperation with PULSE pretraining and causal skeleton decoding for calibration-free unseen-operator control (2,200 physical trials; 67.5% pinch / 65.2% power grasp on unseen users).",
        date: "2026.07 – 2026.09"
      },
      {
        title: "From Scene Understanding to Spatial Intention: A Personal Wearable Agent for Non-Visual Guidance",
        subtitle: "Yirui Yuan*, Chenghang Li*, Shurui Zhang*, Yang Gao (* Equal Contribution, Co-First 1st). WearAgent 2026 Workshop @ ACM UbiComp Companion '26 (wearagent.github.io).",
        tldr: "Introduces Actionable Spatial Intention to bridge open-world VLM and stereo grounding on RK3588 with low-latency wearable guidance across smart glasses and an RT-Thread haptic wristband.",
        date: "2026.04 – 2026.07"
      }
    ],
    projects: [
      {
        title: "RT-Thread Multimodal Assistive Navigation & Grasping System (Team Project)",
        subtitle: "Integrated RK3588, stereo cameras, ESP32-C3 smart glasses, and STM32F411 RT-Thread haptic wristband (I2S, BLE/UART, BMI270, TCA9548A, 4× DRV2605L); deployed RKNN-quantized YOLO11s + LightStereo with Qwen3-VL Agent over JSON Lines (92.5% grasping, 96.3% obstacle avoidance).",
        date: "2026.04 – 2026.07"
      },
      {
        title: "Digital Soul Mirror (Project Lead · Freshman Fall)",
        subtitle: "Curated personal dialogue and persona datasets, LoRA fine-tuned Qwen3-8B in LLaMA-Factory under System Persona constraints, and integrated FunASR + CosyVoice streaming speech in a privacy-preserving local web UI.",
        date: "2025.09 – 2025.12"
      }
    ],
    awards: [
      { title: "National Third Prize, National College Student Embedded Chip and System Design Competition", date: "Jul 2026" },
      { title: "Provincial First Prize, Cross-Strait & HK/Macau University Student Computer Innovation Competition", date: "May 2026" },
      { title: "Successful Participant (S Prize), Mathematical Contest in Modeling (MCM/ICM)", date: "May 2026" },
      { title: "Third-Class University Scholarship, South China University of Technology", date: "2026" },
      { title: "University First Prize, Baidu Brain Cup", date: "Dec 2025" }
    ],
    skills: [
      { label: "Research Areas", value: "Embodied AI, Dexterous Hand Co-Design, Visual World Models, Vision-Language-Action (VLA) Models, Edge-AI Wearables" },
      { label: "Programming & AI", value: "Python, C/C++, GDScript; PyTorch, NumPy, LLaMA-Factory, LeRobot, RKNN, MuJoCo; Linux, Git, Godot" },
      { label: "Embedded & Hardware", value: "RT-Thread, STM32 / ESP32, RK3588, SolidWorks, 3D Printing" },
      { label: "Self-Study", value: "ETH Zurich Robot Learning, Mathematical Foundations of Reinforcement Learning (Shiyu Zhao), Stanford CS336 (Language Modeling from Scratch), Dive into Deep Learning (D2L)" }
    ]
  },

  /* ==========================================================================
   * CV PAGE (Chinese Academic CV — Bill Ryan Style)
   * ========================================================================== */
  cvZh: {
    name: "袁苡瑞",
    tagline: "华南理工大学 · 未来技术学院 · 人工智能专业（大二）",
    location: "广东 · 广州",
    summary: "研究方向：灵巧操作与 VLA、视觉世界模型与物理参数推断。",
    sections: {
      education: "教育背景",
      publications: "论文与在投工作",
      projects: "科研与工程项目",
      awards: "获奖情况",
      skills: "技能与自学经历"
    },
    education: [
      {
        title: "华南理工大学（SCUT）· 未来技术学院",
        subtitle: "人工智能专业本科 · GPA 3.97 · 核心课程：线性代数 99、概率论与数理统计 97、Python 97、C++ 96、微积分 94 / 91",
        date: "2025.09 – 至今"
      }
    ],
    publications: [
      {
        title: "Hold with a Plate, Act with Two Digits: An Asymmetric Hand for Supported Dexterity",
        subtitle: "Yirui Yuan*, Chenxu Zhang*, Wolin Liang, Zhanpeng Jin, Yang Gao（* 共同一作）. 投稿 Robotics: Science and Systems (RSS 2027, 在审).",
        tldr: "提出 4+4+3 非对称 11 驱动灵巧手 HASP，以 3 驱动主动宽支撑板替代冗余尺侧三指，在持–动遥操作中取得 7/10 成功率（对比 3/10 与 1/10）。",
        date: "2026.10 – 2026.12"
      },
      {
        title: "The Answer Lies Within: Inferring Hidden Physics from a World Model's Own Jacobian",
        subtitle: "Chenxu Zhang*, Yirui Yuan*, Chenyang Zheng*, Wolin Liang, Chen Li†, Zhanpeng Jin†, Yang Gao†（* 共同一作，† 通讯作者）. 投稿 IEEE/CVF CVPR 2027（在审）.",
        tldr: "利用冻结世界模型自身的雅可比矩阵将预测残差转化为线性约束实现闭式物理推断，将平均规划成功率提升至 58.2% / 60.5%（较 LeWM 提升 +9.8 / +12.1 个百分点）。",
        date: "2026.09 – 2026.11"
      },
      {
        title: "ForeDex: Calibration-Free Dexterous Teleoperation from Forearm sEMG for Unseen Operators",
        subtitle: "Zhoutong Liu, Wolin Liang, Yingjing Xiao, Yirui Yuan, Liang Wang, Xiaohai Li, Yue Zhou, Yuhan Xi, Chenxu Zhang, Zhanpeng Jin, Yang Gao†（† 通讯作者）. 投稿 IEEE ICRA 2027（在审）.",
        tldr: "基于 8 通道前臂肌电与 PULSE 自监督预训练实现免手套、免现场标定的灵巧手遥操作，在 2,200 次真机实验中实现未见用户 67.5% 捏取与 65.2% 抓握成功率。",
        date: "2026.07 – 2026.09"
      },
      {
        title: "From Scene Understanding to Spatial Intention: A Personal Wearable Agent for Non-Visual Guidance",
        subtitle: "Yirui Yuan*, Chenghang Li*, Shurui Zhang*, Yang Gao（* 共同一作，排第一）. 已录用，WearAgent 2026 Workshop @ ACM UbiComp Companion '26 (wearagent.github.io).",
        tldr: "提出可执行空间意图（ASI）运行时接口，将 RK3588 端侧 VLM 与双目深度感知转化为智能眼镜与 RT-Thread 触觉手环的低延迟行动引导。",
        date: "2026.04 – 2026.07"
      }
    ],
    projects: [
      {
        title: "RT-Thread Multimodal Assistive Navigation & Grasping System（团队项目）",
        subtitle: "联合搭建了涵盖 RK3588 边缘主机、双目相机、ESP32-C3 智能眼镜与 STM32F411（RT-Thread）触觉手环的可穿戴辅助系统（I2S、BLE/UART、BMI270、TCA9548A、4 路 DRV2605L）；在端侧通过 RKNN 部署量化后的 YOLO11s、LightStereo 与 Qwen3-VL Agent，抓取与避障成功率分别达到 92.5% 和 96.3%。",
        date: "2026.04 – 2026.07"
      },
      {
        title: "Digital Soul Mirror（项目负责人 · 大一上）",
        subtitle: "整理个人聊天记录与设定语料，借助 LLaMA-Factory 对 Qwen3-8B 进行 LoRA 微调并加入角色约束；接入 FunASR 与 CosyVoice 实现流式语音对话，并完成全本地部署的网页端交互，保障个人数据隐私。",
        date: "2025.09 – 2025.12"
      }
    ],
    awards: [
      { title: "全国大学生嵌入式芯片与系统设计竞赛 国家三等奖", date: "2026.07" },
      { title: "海峡两岸暨港澳大学生计算机创新作品赛 省一等奖", date: "2026.05" },
      { title: "美国大学生数学建模竞赛（MCM/ICM）S 奖", date: "2026.05" },
      { title: "华南理工大学 校三等奖学金", date: "2026" },
      { title: "百度大脑杯 校一等奖", date: "2025.12" }
    ],
    skills: [
      { label: "研究方向", value: "具身智能、非对称灵巧手软硬件协同设计、视觉世界模型、VLA 策略学习、端侧可穿戴 AI 系统" },
      { label: "编程与框架", value: "Python、C/C++、GDScript；PyTorch、NumPy、LLaMA-Factory、LeRobot、RKNN、MuJoCo；Linux、Git、Godot" },
      { label: "嵌入式与硬件", value: "RT-Thread、STM32 / ESP32、RK3588、SolidWorks、3D 打印" },
      { label: "自学课程", value: "ETH Zurich Robot Learning、赵世钰《强化学习的数学原理》、Stanford CS336（从零手写大模型）、动手学深度学习（D2L）" }
    ]
  }
};
