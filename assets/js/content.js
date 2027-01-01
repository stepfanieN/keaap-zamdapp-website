const SITE_DATA = {
  researchLegacy: {
    "startYear": 1995,
    "source": {
      "label": "LSU Health New Orleans · Global Viral Oncology Research and Training Programs",
      "url": "https://www.medschool.lsuhsc.edu/cancer_center/research/global_viral_oncology_research_and_training_programs.aspx"
    },
    "milestones": [
      {
        "year": 1995,
        "en": {
          "title": "Research roots in Zambia",
          "description": "Kaposi sarcoma research in Zambia forms part of the long-standing collaboration that underpins HACRC today."
        },
        "sw": {
          "title": "Mizizi ya utafiti nchini Zambia",
          "description": "Utafiti wa Kaposi sarcoma nchini Zambia ni sehemu ya ushirikiano wa muda mrefu unaounga mkono HACRC leo."
        }
      },
      {
        "year": 2002,
        "en": {
          "title": "A dedicated research clinic",
          "description": "A research clinic was established on the University Teaching Hospital campus in Zambia."
        },
        "sw": {
          "title": "Kliniki maalumu ya utafiti",
          "description": "Kliniki ya utafiti ilianzishwa katika eneo la Hospitali ya Mafundisho ya Chuo Kikuu nchini Zambia."
        }
      },
      {
        "year": 2005,
        "en": {
          "title": "Laboratory capacity expands",
          "description": "The research laboratory in Zambia was expanded and fitted with new equipment."
        },
        "sw": {
          "title": "Upanuzi wa uwezo wa maabara",
          "description": "Maabara ya utafiti nchini Zambia ilipanuliwa na kuwekewa vifaa vipya."
        }
      },
      {
        "year": 2011,
        "en": {
          "title": "Strengthening pathology",
          "description": "An immunohistochemistry laboratory was established to strengthen pathology services."
        },
        "sw": {
          "title": "Kuimarisha patholojia",
          "description": "Maabara ya immunohistokemia ilianzishwa ili kuimarisha huduma za patholojia."
        }
      },
      {
        "year": 2014,
        "en": {
          "title": "Expansion into Tanzania",
          "description": "The research collaborations extended to Tanzania, building a broader regional network."
        },
        "sw": {
          "title": "Upanuzi hadi Tanzania",
          "description": "Ushirikiano wa utafiti ulipanuka hadi Tanzania na kujenga mtandao mpana zaidi wa kikanda."
        }
      },
      {
        "year": 2026,
        "source": {
          "label": "HACRC",
          "url": "https://hacrc.org/"
        },
        "en": {
          "title": "A shared digital presence",
          "description": "HACRC launched its public website to connect the consortium’s research, training and scientific community."
        },
        "sw": {
          "title": "Jukwaa la pamoja la kidijitali",
          "description": "HACRC ilizindua tovuti yake ya umma ili kuunganisha utafiti, mafunzo na jumuiya ya kisayansi ya muungano."
        }
      }
    ]
  },
  usResearchTeam: {
    "labs": [
      {
        "key": "charles-wood",
        "role": "Consortium Principal Investigator · Wood Lab",
        "focus": [
          "HIV and KSHV transmission and pathogenesis",
          "Viral oncology and Kaposi sarcoma",
          "International research partnerships and capacity building"
        ],
        "source": "https://medschool.lsuhsc.edu/interdisciplinary_oncology/labs/wood_lab.aspx"
      },
      {
        "key": "john-west",
        "role": "Associate Director, Administrative Core · West Lab",
        "focus": [
          "Immune responses in HIV-associated cancers",
          "Kaposi sarcoma tumor microenvironment and T-cell biology",
          "Immune biomarkers, treatment response and vaccine research"
        ],
        "source": "https://www.medschool.lsuhsc.edu/interdisciplinary_oncology/labs/west_lab.aspx"
      }
    ],
    "operations": {
      "key": "danielle-shea",
      "role": "Laboratory Manager",
      "focus": [
        "U.S. laboratory management"
      ]
    },
    "research": [
      {
        "key": "for-yue-tso",
        "role": "KEAAP Project 3 · Tso Lab",
        "focus": [
          "KSHV tissue reservoirs and viral coinfections",
          "Therapeutic and vaccine development"
        ],
        "source": "https://medschool.lsuhsc.edu/interdisciplinary_oncology/labs/tso_lab.aspx"
      },
      {
        "key": "tekeda-ferguson",
        "role": "Director, Data Management and Integration Core",
        "focus": []
      },
      {
        "key": "mike-hagensee",
        "role": "Viral oncology researcher",
        "focus": [
          "Human papillomavirus immunology and structure"
        ],
        "source": "https://www.medschool.lsuhsc.edu/mgi/research.aspx"
      }
    ],
     "governance": [
      {
        "key": "victoria-seewaldt",
        "role": "Chair, Advisory Board",
        "focus": []
      },
      {
        "key": "william-bertrand",
        "role": "Advisory Board Member",
        "focus": []
      },
      {
        "key": "augusto-ochoa",
        "role": "Advisory Board Member",
        "focus": []
      }
    ]
  },
  programs: [
    {
      id: "keaap",
      page: "keaap.html",
      name: "KEAAP",
      fullName: "Kaposi Sarcoma in the Era of ART in Africa Program",
      type: "Research program",
      countries: ["Zambia", "Tanzania", "United States"],
      themes: ["Kaposi sarcoma", "KSHV", "HIV-associated malignancies", "Viral oncology"],
      summary: "KEAAP studies the continued burden of Kaposi sarcoma in Africa in the context of expanded antiretroviral therapy access.",
      description: "KEAAP is an NIH/NCI-supported HIV-associated malignancy research program focused on Kaposi sarcoma in the era of widespread antiretroviral therapy. The program supports collaborative research across Zambia, Tanzania, and U.S. partner institutions to examine the continued burden of Kaposi sarcoma among people living with HIV.",
      focus: ["Kaposi sarcoma in people living with HIV", "KSHV biology and immune response", "ART-era cancer burden", "Research infrastructure development", "Cross-country collaboration between Zambia and Tanzania"],
      projectIds: ["keaap-kshv-immune", "keaap-kshv-reservoirs"]
    },
    {
      id: "zamdapp",
      page: "zamdapp.html",
      name: "ZAMDAPP",
      fullName: "Zambia AIDS Malignancies Diagnosis and Pathogenesis Program",
      type: "Research and training platform",
      countries: ["Zambia", "United States"],
      themes: ["Kaposi sarcoma", "OSSN", "Pathology", "Viral oncology", "Biostatistics"],
      summary: "ZAMDAPP strengthens Zambia-led research capacity for HIV-associated malignancies, diagnostics, pathology, viral oncology, and research infrastructure.",
      description: "ZAMDAPP is an NIH/NCI-supported collaborative program focused on strengthening Zambia-led research capacity for AIDS-associated malignancies. The program supports research, training, diagnostics, pathology, viral oncology, biostatistics, epidemiology, and laboratory capacity for cancer research in Zambia.",
      focus: ["Kaposi sarcoma", "Ocular surface squamous neoplasia", "HIV-associated malignancies", "Pathology and diagnostics", "Viral oncology", "Cancer genomics and molecular research", "Biostatistics and epidemiology", "Research training and mentorship"],
      projectIds: ["zamdapp-ks-art", "zamdapp-ossn-pathology", "pot-pathology"]
    },
    {
      id: "amtrip",
      page: "zamdapp/amtrip/index.html",
      name: "AMTRIP Zambia",
      fullName: "AIDS Malignancies Training and Research International Program",
      type: "Training program",
      countries: ["Zambia", "United States"],
      themes: ["Training", "Pathology", "Molecular diagnostics", "Bioinformatics", "Biostatistics"],
      summary: "AMTRIP supports training, mentorship, and technical capacity development in Zambia across laboratory, pathology, data, and cancer research methods domains.",
      description: "AMTRIP is a ZAMDAPP-linked training and research capacity initiative focused on strengthening Zambia's infrastructure for AIDS-associated malignancies and other cancer research. It supports trainees, clinicians, scientists, laboratory teams, pathology teams, and data specialists through degree training, technical training, workshops, mentorship, and collaborative research.",
      focus: ["Fellow training", "Student research projects", "Pathology capacity strengthening", "Molecular diagnostics", "Viral oncology", "Biostatistics and epidemiology", "Cancer genomics", "Bioinformatics", "Research methods", "Mentorship"],
      projectIds: ["amtrip-training-projects"]
    },
    {
      id: "trmtrip",
      page: "trmtrip.html",
      name: "TRMTRIP/TAMTRP Tanzania",
      fullName: "Tanzania AIDS Malignancies Training and Research International Program",
      type: "Training program",
      countries: ["Tanzania", "United States"],
      themes: ["Training", "Oncology", "Pathology", "Epidemiology", "Biobanking", "Cancer genomics"],
      summary: "TRMTRIP/TAMTRP supports HIV-associated and infection-associated cancer research and training capacity in Tanzania through oncology, diagnostics, pathology, epidemiology, genomics, biostatistics, and translational research.",
      description: "TRMTRIP/TAMTRP supports cancer research and training capacity in Tanzania, with emphasis on HIV-associated malignancies, infection-associated cancers, diagnostics, cancer genomics, epidemiology, biostatistics, pathology, and translational research. The program works through Ocean Road Cancer Institute and U.S. academic partners to strengthen Tanzania-led research infrastructure and mentorship.",
      focus: ["HIV-associated cancer research", "Infection-associated malignancies", "Oncology and pathology training", "Molecular detection and diagnostics", "Cancer genomics", "Bioinformatics and computational genomics", "Epidemiology and biostatistics", "Biobanking and cancer registry capacity", "Clinical and translational research"],
      projectIds: ["trmtrip-training-projects"]
    }
  ],
  parentProgramIds: ["keaap", "zamdapp"],
  zamdappSubProgramIds: ["amtrip", "trmtrip"],
  zamdappCategories: [
    {
      id: "ks-hiv-treatment-outcomes",
      title: "Kaposi Sarcoma and HIV Treatment Outcomes",
      shortDescription: "Research focused on Kaposi sarcoma sensitization, early detection, referral, HIV treatment outcomes, viral co-factors, KSHV immune profiling, and tumor microenvironment studies among people living with HIV in Zambia.",
      intro: "This ZAMDAPP research area focuses on Kaposi sarcoma among people living with HIV in Zambia, with emphasis on early diagnosis, sensitization, referral, antiretroviral treatment outcomes, viral co-factors, tumor biology, and KSHV immune profiling. Recent work has included sensitization training for healthcare workers at first-level hospitals and HIV care and treatment clinics, patient education on self-examination for suspected KS lesions, and placement of KS awareness posters in HIV care settings. The research portfolio also includes studies of KSHV and EBV co-localization in HIV-associated Kaposi sarcoma, KSHV antibody profiling, and molecular features of the KS tumor microenvironment."
    },
    {
      id: "ossn-pathology-viral-etiology",
      title: "OSSN Pathology and Viral Etiology",
      shortDescription: "Research focused on ocular surface squamous neoplasia in Zambia, including sociodemographic, clinical, pathological, environmental, HIV-related, and viral etiologic factors such as EBV, HPV, KSHV, Merkel cell polyomavirus, adenovirus, and other tumor viruses.",
      intro: "This ZAMDAPP research area focuses on the pathological diagnosis and etiology of ocular surface squamous neoplasia in Zambia. The work investigates sociodemographic, environmental, clinical, pathological, HIV-related, and virological factors associated with OSSN. Using samples from HIV-positive and HIV-negative patients with ocular surface lesions, the project evaluates the role of mucosal HPV genotypes and other oncogenic tumor viruses, including EBV, KSHV, Merkel cell polyomavirus, polyomaviruses, and adenoviruses. The project also assesses tumor grade, stage, histopathology, and dysregulated molecular pathways using biomarkers such as p16, Ki67, p53, and Yap.",
      aims: ["Characterize associated risk factors for OSSN.", "Determine whether HPV or other tumor viruses are differentially associated with OSSN by tumor type, grade, or stage.", "Determine whether HPV genotype or other tumor-virus-related pathology across OSSN stages differs by HIV status."]
    },
    {
      id: "hiv-neuropathogenesis-coinfections",
      title: "HIV/AIDS Neuropathogenesis and Coinfections",
      shortDescription: "Research focused on subtype C HIV-1 persistence, viral reservoirs, central nervous system involvement, neuropathology, coinfections, inflammation, and virus-associated cancers in Zambia and the broader Sub-Saharan African context.",
      intro: "The ability of HIV-1 to persist in infected individuals despite suppressive antiretroviral therapy remains a major barrier to HIV cure. This body of ZAMDAPP-related work investigates whether the central nervous system and other tissues may serve as reservoirs for subtype C HIV-1, how these reservoirs are affected by ART, and how HIV interacts with coinfections, inflammation, neuropathology, and virus-associated cancers in Zambia and the broader Sub-Saharan African context."
    }
  ],
  amtripPage: {
    intro: "AMTRIP Zambia is the AIDS Malignancies Training and Research International Program. As a ZAMDAPP sub-program, AMTRIP strengthens Zambia's research infrastructure for HIV-associated malignancies and other cancers through training, mentorship, technical capacity development, and collaborative research.",
    background: "AMTRIP was established through the University of Zambia, University Teaching Hospitals, Cancer Diseases Hospital, and long-standing U.S. academic collaborations. The program responds to the need for Zambia-led capacity in cancer epidemiology, diagnostics, pathology, molecular genetics, cancer genomics, biostatistics, bioinformatics, and laboratory research methods.",
    goal: "The program goal is to increase the number of Zambian biomedical researchers, clinicians, laboratory scientists, pathologists, and data-focused trainees with skills needed to advance Zambia's cancer research agenda, including research on HIV-associated malignancies and other locally important cancers.",
    focusAreas: ["Cancer epidemiology", "Pathology and diagnostics", "Molecular diagnostics", "Cancer genomics", "Viral oncology", "Bioinformatics", "Biostatistics", "Research ethics", "Scientific writing", "Mentorship"],
    trainingPlan: [
      { title: "Long-term master's, MMed, MS, or MPH training", text: "Planned training includes four long-term master's-level, MMed, MS, or MPH pathways for Zambian trainees." },
      { title: "Long-term doctoral training", text: "Planned doctoral-level training includes two PhD pathways connected to cancer research and related biomedical disciplines." },
      { title: "Medium-term skills training", text: "Medium-term training supports ten focused skills-development opportunities in laboratory, pathology, data, clinical, and research methods." },
      { title: "Short-term workshops", text: "Short courses and workshops are expected to reach more than 250 participants through in-country and partner-supported training activities." }
    ],
    pathways: [
      {
        title: "Graduate Degree Training",
        text: "AMTRIP supports master's, doctoral, MMed, and related degree training pathways for Zambian trainees working in cancer research, diagnostics, epidemiology, pathology, molecular science, and public health."
      },
      {
        title: "Medium-Term Technical Training",
        text: "The program supports focused technical training in areas such as molecular pathology, cancer biology, genomics, laboratory methods, and cancer research technologies through partner institutions."
      },
      {
        title: "Workshops and Short Courses",
        text: "Workshops address grant writing, manuscript preparation, mentoring, biostatistics, ethics, bioinformatics, molecular pathology, laboratory methods, viral oncology, and career development."
      }
    ],
    recentTraining: [
      { title: "Research and regulatory methods", text: "Recent activities include training in research methods, regulatory and ethics requirements, good clinical practice, qualitative research designs, and clinical trials." },
      { title: "Scientific communication", text: "The program supports presentation skills, public speaking, journal critique, grant writing, manuscript preparation, and other scholarly communication skills." },
      { title: "Pathology and implementation science", text: "Training activities include cancer pathology education, implementation science, safeguarding, mentorship, and practical research support." }
    ],
    partners: ["University of Zambia", "University Teaching Hospitals", "Cancer Diseases Hospital", "LSU Health New Orleans", "University of Nebraska partners", "City of Hope", "Regional African cancer research collaborators"],
    impact: "AMTRIP contributes to a broader regional training environment by supporting Zambia-led cancer research capacity, mentorship, technical skill development, technology transfer, and collaboration across African and U.S. partner institutions.",
    outcomes: [
      { title: "Collaborative research capacity", text: "AMTRIP supports sustained collaboration among Zambian and U.S. partners in cancer research, diagnostics, pathology, laboratory science, and data-focused work." },
      { title: "Workforce development", text: "The program supports emerging investigators, clinicians, laboratory scientists, pathologists, and data professionals through structured mentorship and training pathways." },
      { title: "Sustainable infrastructure", text: "Sustainability priorities include partner ownership, new local and international partnerships, postgraduate mentorship, and continued strengthening of research infrastructure at UTHs and UNZA." }
    ],
    facilitiesIntro: "AMTRIP training and research activities are connected to Zambia-based clinical and research infrastructure, including University Teaching Hospitals and Kaposi sarcoma research and training spaces.",
    facilities: [
      {
        src: "assets/img/uth-main-entrance.jpg",
        alt: "University Teaching Hospital entrance in Zambia",
        caption: "University Teaching Hospitals, Zambia"
      },
      {
        src: "assets/img/kaposi-sarcoma-clinic.jpg",
        alt: "Kaposi Sarcoma Laboratory at University Teaching Hospitals in Zambia",
        caption: "Kaposi Sarcoma Laboratory, UTHs"
      },
      {
        src: "assets/img/kaposi-sarcoma-clinic-zambia.webp",
        alt: "Kaposi Sarcoma Clinic, Pathology, Biorepository and Laboratory at University Teaching Hospitals in Zambia",
        caption: "Kaposi Sarcoma Clinic, Zambia — home to KEAAP Project 3, the pathology laboratory and biospecimen storage."
      }
    ],
    publications: ""
  },
  tamtrpPage: {
    intro: "TRMTRIP/TAMTRP Tanzania is a ZAMDAPP-linked training program focused on strengthening Tanzania-led cancer research capacity through Ocean Road Cancer Institute and U.S. academic collaboration.",
    background: "The program builds on long-standing collaboration between Ocean Road Cancer Institute and the Stanley S. Scott Cancer Center at LSU Health New Orleans. It is designed to strengthen Tanzania's capacity for research on HIV-associated malignancies, infection-associated cancers, cancer diagnostics, cancer genomics, epidemiology, biostatistics, pathology, and translational research.",
    goal: "The overall objective is to enhance cancer research capacity at Tanzania's major cancer research institution, Ocean Road Cancer Institute, while increasing the number of trained Tanzanian cancer researchers prepared for future work in HIV-associated cancer diagnostics, genomics, and therapy-related research.",
    shortTermGoals: [
      { title: "Research and training infrastructure", text: "Enhance ORCI's cancer research and training infrastructure for Tanzania-led studies in oncology, diagnostics, genomics, epidemiology, and translational research." },
      { title: "Mentored research training", text: "Support a training and mentoring program for Tanzanian trainees conducting research on cancers commonly encountered at ORCI and partner institutions." }
    ],
    aims: [
      { title: "Long-term degree training", text: "Provide intensive academic instruction and research experience for PhD and master's-level candidates in relevant HIV-associated cancer research fields." },
      { title: "Medium-term technical training", text: "Support three- to six-month technical training for postgraduates and health care providers in molecular pathology, cancer biology, bioinformatics, genomics, biostatistics, biobanking, cancer registry, and clinical or translational research." },
      { title: "Technical workshops", text: "Deliver workshops that strengthen basic, clinical, implementation, genomics, bioinformatics, computational genomics, epidemiology, and biostatistics skills while expanding collaboration between partner institutions." }
    ],
    trainingPlan: [
      { title: "Long-term master's, MMed, MS, or MPH training", text: "The training plan includes four long-term master's-level, MMed, MS, or MPH pathways for Tanzanian trainees." },
      { title: "Long-term doctoral training", text: "The program supports doctoral-level training connected to cancer research and related biomedical disciplines." },
      { title: "Medium-term skills training", text: "Medium-term training supports ten focused skills-development opportunities for Tanzania fellows and health care providers." },
      { title: "Short-term workshops", text: "Short courses and workshops are expected to reach more than 250 participants across the training period." }
    ],
    trainingTracks: [
      { title: "Clinical trials methods and management", text: "Training in clinical research design, study conduct, and management of cancer-focused clinical research activities." },
      { title: "Public health, operational, and translational research", text: "Training in cancer prevention, epidemiology, cancer registry systems, biostatistics, data management, biobanking, and implementation-focused research." },
      { title: "Laboratory-based cancer biology research", text: "Training in molecular biology, virology, pathology, diagnostics, viral oncology, immunology, and related laboratory research methods." },
      { title: "Cancer genomics and bioinformatics", text: "Training in next-generation sequencing, data management, big data analytics, computational genomics, and genomics-informed research." }
    ],
    progress: [
      { title: "Degree training", text: "Program progress reported in 2024 included PhD and MSc trainees enrolled through MUHAS and LSUHSC-New Orleans pathways." },
      { title: "Medium-term training", text: "Three trainees completed three-month training placements at LSUHSC-New Orleans." },
      { title: "Short-course training", text: "A biostatistics workshop was completed as part of short-term training activities." },
      { title: "Responsible conduct of research", text: "Trainees completed responsible conduct of research training through MUHAS." }
    ],
    partners: ["Ocean Road Cancer Institute", "Stanley S. Scott Cancer Center, LSU Health New Orleans", "Muhimbili University of Health and Allied Sciences", "Tanzanian clinical and research collaborators", "U.S. academic partners"],
    impact: "TAMTRP supports Tanzania's preparation for cancer research approaches that increasingly use molecular diagnostics, cancer genomics, data science, and translational research to improve understanding of HIV-associated and infection-associated malignancies.",
    sustainability: [
      { title: "Trainee-led research capacity", text: "The program supports the development of Tanzanian trainees and mentors who can lead locally relevant cancer research." },
      { title: "Institutional collaboration", text: "TAMTRP strengthens collaboration among ORCI, MUHAS, LSU Health New Orleans, and other local and international partners." },
      { title: "Research infrastructure", text: "The program supports infrastructure for diagnostics, data systems, biobanking, genomics, epidemiology, and translational cancer research." }
    ],
    publications: ""
  },
  projects: [
    {
      id: "keaap-kshv-immune",
      title: "KEAAP Project 2: KSHV Immune Response",
      program: "KEAAP",
      countries: ["Zambia", "Tanzania", "United States"],
      theme: "Viral oncology",
      status: "Active",
      leads: "Consortium investigators",
      description: "2026 progress update: Project 2 has accumulated 155 Kaposi sarcoma cases across the two study sites, including 86 in Zambia and 69 in Tanzania. Ongoing work includes KSHV-specific T-cell response assays, metabolomics/proteomics analyses, and spatial immune proteomics analyses of KS tissues.",
      publications: "See Publications page"
    },
    {
      id: "keaap-kshv-reservoirs",
      title: "KEAAP Project 3: KSHV Reservoirs",
      program: "KEAAP",
      countries: ["Zambia", "Tanzania", "United States"],
      theme: "Biobank",
      status: "Active",
      leads: "Consortium investigators",
      description: "2026 progress update: Project 3 includes 65 full-body autopsy cases across Zambia and Tanzania; site-specific updates include 61 cases recruited in Zambia and 6 full-body autopsies conducted at ORCI in Tanzania. ORCI autopsy facility expansion and rehabilitation were completed, and the Last Gift of Life initiative was introduced for autopsy and tissue donation sensitization.",
      publications: "See Publications page"
    },
    {
      id: "zamdapp-ks-art",
      title: "ZAMDAPP Project 1: Early-Diagnosed Kaposi Sarcoma and ART Outcomes",
      program: "ZAMDAPP",
      countries: ["Zambia"],
      theme: "Kaposi sarcoma",
      status: "Active",
      leads: "Consortium investigators",
      description: "This project focuses on early recognition, referral, diagnosis, and clinical outcomes among people with Kaposi sarcoma. It supports Zambia-led research on ART-era cancer outcomes and care pathways.",
      publications: "See Publications page"
    },
    {
      id: "zamdapp-ossn-pathology",
      title: "ZAMDAPP Project 2: Pathological Diagnosis and Etiology of OSSN",
      program: "ZAMDAPP",
      countries: ["Zambia"],
      theme: "OSSN",
      status: "Active",
      leads: "Consortium investigators",
      description: "This project examines ocular surface squamous neoplasia in Zambia, with attention to pathology, diagnostic classification, viral associations, HIV-related risk factors, and tumor characteristics.",
      publications: "See Publications page"
    },
    {
      id: "amtrip-training-projects",
      title: "AMTRIP Zambia Student Training Projects",
      program: "AMTRIP",
      countries: ["Zambia"],
      theme: "Training",
      status: "Training Project",
      leads: "Program mentors",
      description: "AMTRIP training projects support student- and fellow-led research in Zambia through mentorship, methods training, pathology and laboratory capacity strengthening, and scientific writing.",
      publications: "See Publications page"
    },
    {
      id: "trmtrip-training-projects",
      title: "TRMTRIP/TAMTRP Tanzania Training Projects",
      program: "TRMTRIP/TAMTRP",
      countries: ["Tanzania"],
      theme: "Training",
      status: "Training Project",
      leads: "Program mentors",
      description: "TRMTRIP/TAMTRP training projects support Tanzania-led research capacity across HIV-associated and infection-associated cancers, molecular diagnostics, pathology, cancer genomics, bioinformatics, epidemiology, biostatistics, biobanking, cancer registry systems, clinical research, and translational research.",
      publications: "See Publications page"
    },
    {
      id: "ossn-pathology",
      title: "OSSN Pathology and Diagnostic Research",
      program: "ZAMDAPP",
      countries: ["Zambia"],
      theme: "Pathology",
      status: "Active",
      leads: "Pathology collaborators",
      description: "This research area focuses on ocular surface squamous neoplasia pathology, diagnostic classification, tumor characterization, and related research questions.",
      publications: "See Publications page"
    },
    {
      id: "pot-pathology",
      title: "POT / Pathology Research Section",
      program: "ZAMDAPP",
      countries: ["Zambia", "Tanzania", "United States"],
      theme: "Pathology",
      status: "Active",
      leads: "Pathology collaborators",
      description: "The pathology/POT section supports diagnostic strengthening, tissue-based research systems, pathology workflows, pathology training, capacity development, governance, and research methods.",
      publications: "See Publications page"
    },
    {
      id: "data-core",
      title: "Biostatistics and Data Management Core",
      program: "Data Core",
      countries: ["Zambia", "Tanzania", "United States"],
      theme: "Data",
      status: "Active",
      leads: "Data Management and Biostatistics Core",
      description: "The Data Management and Biostatistics Core supports database development, data quality workflows, harmonization, statistical analysis planning, reproducible reporting, and manuscript and grant support.",
      publications: "See Publications page"
    },
    {
      id: "biobank-tissue",
      title: "Biobank and Tissue Research Capacity Section",
      program: "Pathology/POT",
      countries: ["Zambia", "Tanzania", "United States"],
      theme: "Biobank",
      status: "Active",
      leads: "Pathology and tissue research collaborators",
      description: "Ethical tissue research infrastructure, specimen governance, documentation, storage systems, quality control, and regulatory workflows.",
      publications: "See Publications page"
    }
  ],
  labFacilities: [
    {
      name: "KEAAP / UNZA / UTH Laboratory and Biorepository Facilities",
      location: "University of Zambia and University Teaching Hospitals, Zambia",
      image: "assets/img/kaposi-sarcoma-clinic-zambia.webp",
      alt: "Kaposi Sarcoma Clinic, Pathology, Biorepository and Laboratory at University Teaching Hospitals in Zambia",
      description: "Zambia-based KEAAP/UNZA/UTH infrastructure supports clinical research, immunology and molecular testing workflows, specimen storage, pathology-linked research, and data entry for consortium studies. The Kaposi Sarcoma Clinic houses the Zambia component of KEAAP Project 3, the pathology laboratory and biospecimen refrigerators.",
      equipment: ["FACScan for CD4 counts", "high-speed centrifuges", "blood chemistry machine", "real-time PCR machine", "solution-based PCR machines", "three -80°C specimen freezers", "DNA sequencer", "HIV genotyping machine", "two Corbett real-time PCR analyzers", "microscope digital camera", "three computer data-entry workstations"],
      services: ["CD4 testing support", "blood chemistry testing support", "PCR-based molecular workflows", "HIV genotyping support", "specimen processing and storage", "microscopy documentation", "data entry and study documentation"]
    },
    {
      name: "Ocean Road Cancer Institute Oncology and Research Facilities",
      location: "Dar es Salaam, Tanzania",
      image: "assets/img/orci-front.jpg",
      alt: "Ocean Road Cancer Institute building in Dar es Salaam, Tanzania",
      description: "Tanzania-based oncology, pathology, autopsy, and translational research infrastructure supporting Kaposi sarcoma research, training, and tissue-based research activities.",
      equipment: ["2-8°C refrigerators", "-20°C freezers", "-80°C freezers", "general laboratory equipment", "molecular laboratory equipment", "pathology and cytology laboratory equipment"],
      services: ["oncology research coordination", "pathology and cytology workflows", "molecular laboratory support", "specimen handling and cold storage", "autopsy and tissue donation workflows", "training activities"]
    },
    {
      name: "Data Management and Biostatistics Core",
      location: "Cross-site",
      image: "assets/img/hero-research.svg",
      alt: "Research data and collaboration graphic",
      description: "A cross-program core supporting data systems, study monitoring, data quality, harmonization, statistical analysis planning, reporting, and manuscript and grant support.",
      equipment: ["REDCap systems", "secure databases", "quality-control workflows", "analysis workstations", "reporting templates"],
      services: ["database development", "data quality review", "statistical analysis planning", "study monitoring", "reproducible reporting"]
    },
    {
      name: "Collaborating U.S. Partner Laboratories",
      location: "United States",
      image: "assets/img/lsu-health-new-orleans-logo.png",
      alt: "LSU Health New Orleans logo",
      fit: "contain",
      description: "U.S. academic partner laboratories and analytic teams support collaborative research methods, viral oncology, molecular assays, data analysis, mentorship, and scientific dissemination.",
      equipment: ["Illumina NextSeq 500", "MiSeq", "iScan", "PCR systems", "cryostats", "microscopes", "imaging systems", "flow cytometers", "cell sorters", "centrifuges and related instruments"],
      services: ["sequencing and genomics collaboration", "PCR-based assay support", "imaging and microscopy collaboration", "flow cytometry and cell sorting support", "methodologic support", "mentorship", "manuscript and grant support"]
    }
  ],
  facilityServices: [
    {
      type: "Clinical Research",
      title: "Study coordination and clinical workflows",
      description: "Support for recruitment workflows, clinical data collection, study documentation, referral coordination, and trainee participation in research activities."
    },
    {
      type: "Pathology",
      title: "Diagnostic and tissue-linked research support",
      description: "Pathology collaboration, diagnostic classification support, tissue documentation, quality workflows, and integration with translational research questions."
    },
    {
      type: "Biorepository",
      title: "Specimen governance and storage workflows",
      description: "Specimen processing, documentation, cold storage coordination, chain-of-custody practices, and ethical tissue research support."
    },
    {
      type: "Laboratory",
      title: "Molecular and immunology-linked research methods",
      description: "Support for KSHV-related assays, molecular methods, collaborative proteomics/metabolomics workflows, and training in laboratory research practice."
    },
    {
      type: "Data",
      title: "Data management and biostatistics",
      description: "REDCap/database support, data quality review, harmonization, study monitoring, statistical analysis planning, and reproducible reporting."
    },
    {
      type: "Training",
      title: "Hands-on research capacity development",
      description: "Training activities for fellows, students, clinicians, laboratory scientists, pathologists, and data teams through mentored project-based research."
    }
  ],
  themes: ["Kaposi sarcoma", "Ocular surface squamous neoplasia", "HIV-associated malignancies", "Viral oncology", "Pathology and diagnostics", "Biostatistics and data management", "Biobanking and tissue research", "Training and mentorship", "Cancer epidemiology", "Implementation science"],
  sites: [
    {
      country: "Zambia",
      homeImage: "assets/img/kaposi-sarcoma-clinic-zambia.webp",
      homeImageAlt: "Kaposi Sarcoma Clinic building in Zambia",
      institutions: ["University Teaching Hospitals", "Cancer Diseases Hospital", "University of Zambia", "Local research partners"],
      summary: "Zambia-based activities include clinical, pathology, diagnostic, laboratory, epidemiologic, and data-focused research on HIV-associated malignancies.",
      programs: ["KEAAP", "ZAMDAPP", "AMTRIP"],
      image: "assets/img/uth-main-entrance.jpg",
      imageAlt: "University Teaching Hospital entrance in Zambia"
    },
    {
      country: "Tanzania",
      institutions: ["Ocean Road Cancer Institute", "Collaborating clinical and research sites"],
      summary: "Tanzania-based activities include Kaposi sarcoma research, oncology collaboration, pathology, diagnostics, training, and translational research.",
      programs: ["KEAAP", "TRMTRIP/TAMTRP"],
      image: "assets/img/orci-front.jpg",
      imageAlt: "Ocean Road Cancer Institute building in Dar es Salaam, Tanzania"
    },
    {
      country: "United States",
      institutions: ["LSU Health New Orleans", "University of Nebraska-Lincoln", "Collaborating academic partners"],
      summary: "U.S. partner institutions provide collaborative support in research design, training, laboratory science, viral oncology, pathology, cancer genomics, biostatistics, data systems, mentorship, and scientific dissemination.",
      programs: ["KEAAP", "ZAMDAPP", "AMTRIP", "TRMTRIP/TAMTRP"]
    }
  ],
  collaboratingSiteLogos: [
    {
      name: "LSU Health New Orleans",
      logos: [{ src: "assets/img/lsu-health-new-orleans-logo.png", alt: "LSU Health New Orleans logo" }],
      description: "U.S. partner institution supporting collaborative research design, training, laboratory science, viral oncology, pathology, cancer genomics, biostatistics, data systems, mentorship, and scientific dissemination."
    },
    {
      name: "Ocean Road Cancer Institute",
      logos: [{ src: "assets/img/orci-logo.png", alt: "Ocean Road Cancer Institute logo" }],
      description: "Tanzania-based oncology partner supporting Kaposi sarcoma research, clinical collaboration, pathology, diagnostics, training, and translational research activities."
    },
    {
      name: "University Teaching Hospitals / Cancer Diseases Hospital, Zambia",
      logos: [
        { src: "assets/img/uth-ministry-of-health-logo.png", alt: "Ministry of Health University Teaching Hospitals Zambia logo" },
        { src: "assets/img/cancer-diseases-hospital-logo.jpg", alt: "Cancer Diseases Hospital logo" }
      ],
      description: "Zambia-based clinical and institutional partners supporting pathology, diagnostics, laboratory, epidemiologic, clinical, and data-focused research on HIV-associated malignancies."
    }
  ],
  tanzaniaImages: [
    {
      src: "assets/img/orci-front.jpg",
      alt: "Ocean Road Cancer Institute front building in Dar es Salaam",
      caption: "Ocean Road Cancer Institute, Dar es Salaam"
    },
    {
      src: "assets/img/orci-block-d-entrance.jpg",
      alt: "Ocean Road Cancer Institute Block D entrance",
      caption: "ORCI Block D entrance"
    },
    {
      src: "assets/img/orci-heritage-building.jpg",
      alt: "Historic Ocean Road Cancer Institute building",
      caption: "Historic ORCI campus building"
    }
  ],
  zambiaImages: [
    {
      src: "assets/img/uth-main-entrance.jpg",
      alt: "University Teaching Hospital entrance in Zambia",
      caption: "University Teaching Hospitals, Zambia"
    },
    {
      src: "assets/img/kaposi-sarcoma-clinic.jpg",
      alt: "Kaposi Sarcoma Laboratory at University Teaching Hospitals in Zambia",
      caption: "Kaposi Sarcoma Laboratory, UTHs"
    },
    {
      src: "assets/img/kaposi-sarcoma-clinic-zambia.webp",
      alt: "Kaposi Sarcoma Clinic, Pathology, Biorepository and Laboratory at University Teaching Hospitals in Zambia",
      caption: "Kaposi Sarcoma Clinic, Zambia — home to KEAAP Project 3, the pathology laboratory and biospecimen storage."
    }
  ],
  homePillars: [
    {
      title: "Early Detection and Referral Systems",
      text: "Activities that strengthen recognition, referral, and study workflows for HIV-associated malignancies, including Kaposi sarcoma and ocular surface squamous neoplasia."
    },
    {
      title: "Pathology and Molecular Diagnostics",
      text: "Collaborative pathology, diagnostic classification, viral oncology, and molecular research capacity across consortium studies."
    },
    {
      title: "Autopsy and Biobank Research Capacity",
      text: "General descriptions of ethical tissue research infrastructure, autopsy-based discovery, specimen governance, and research readiness."
    },
    {
      title: "Training, Data Systems, and Biostatistics",
      text: "Mentorship, fellow training, REDCap/data workflows, biostatistics, and reproducible reporting support across consortium programs."
    }
  ],
  homeImpactStats: [
    { value: "3", label: "Partner countries", text: "Zambia, Tanzania, and the United States." },
    { value: "4", label: "Research and training platforms", text: "KEAAP, ZAMDAPP, AMTRIP Zambia, and TRMTRIP/TAMTRP Tanzania." },
    { value: "37", label: "Publication records", text: "Current citations listed in the publications database." },
    { value: "5", label: "Structured project areas", text: "Research, training, pathology, tissue research capacity, and data systems." }
  ],
  nihFunding: {
    title: "NIH Funding and Supported Programs",
    intro: "The consortium's research, training, and capacity-building activities have been supported through NIH-funded programs focused on HIV-associated cancers, AIDS malignancies, pathology, cancer diagnostics, and research training in Zambia, Tanzania, and the United States. These programs have supported collaborative research infrastructure, trainee development, laboratory and pathology capacity, and multi-country studies addressing HIV-associated malignancies in Sub-Saharan Africa.",
    programs: [
      {
        acronym: "KEAAP",
        fullName: "Kaposi Sarcoma in the Era of ART in Africa Program",
        award: "U54CA277846",
        institute: "National Cancer Institute",
        duration: "2024-2028",
        focus: "Kaposi sarcoma outcomes, early detection, diagnosis, treatment pathways, and HIV-associated cancer research in Zambia and Tanzania."
      },
      {
        acronym: "ZAMDAPP",
        fullName: "Zambia AIDS Malignancies Diagnosis and Pathogenesis Program",
        award: "U54CA221204",
        institute: "National Cancer Institute",
        duration: "2017-2025",
        focus: "AIDS malignancies diagnosis, pathogenesis, pathology, viral oncology, Kaposi sarcoma, ocular surface squamous neoplasia, and HIV-associated cancer research in Zambia."
      },
      {
        acronym: "AMTRIP Zambia",
        fullName: "AIDS Malignancies Training and Research International Program",
        award: "D43TW010354",
        institute: "Fogarty International Center, with NIH partner support from the National Cancer Institute",
        duration: "2022-2026",
        focus: "Research training and capacity strengthening in AIDS malignancies, pathology, cancer diagnostics, and HIV-associated cancer research in Zambia."
      },
      {
        acronym: "TAMTRP / TRMTRIP",
        fullName: "Tanzania AIDS Malignancies Training and Research Program",
        award: "D43TW012277",
        institute: "Fogarty International Center, with NIH partner support from the National Cancer Institute",
        duration: "2022-2027",
        focus: "Research training and capacity strengthening in AIDS malignancies and HIV-associated cancer research in Tanzania, including collaboration with Ocean Road Cancer Institute."
      }
    ],
    associatedTitle: "Associated NIH Support",
    associated: [
      {
        acronym: "AITRP",
        fullName: "AIDS International Training and Research Program",
        award: "D43TW001429",
        note: "Earlier Fogarty-supported training program that contributed to the research training foundation for investigators involved in later AIDS malignancies and HIV-associated cancer programs."
      },
      {
        acronym: "Fred & Pamela Buffett Cancer Center Support Grant",
        fullName: "Cancer Center Support Grant",
        award: "P30CA036727",
        institute: "National Cancer Institute",
        note: "Associated cancer center support grant appearing in related publications and institutional research support acknowledgements."
      }
    ]
  },
  teamGovernance: {
    institutions: [
      "Ocean Road Cancer Institute (ORCI), Tanzania",
      "Muhimbili University of Health and Allied Sciences (MUHAS)",
      "Stanley S. Scott Cancer Center, LSUHSC-New Orleans, USA",
      "Tulane University School of Public Health",
      "University of Zambia School of Medicine"
    ],
    administration: [
      { name: "Dr. Charles Wood", role: "Principal Investigator", affiliation: "LSU", image: "assets/img/profile-placeholder.svg", orcid: "" },
      { name: "Dr. Owen Ngalamika", role: "Multiple Principal Investigator (MPI)", affiliation: "University Teaching Hospitals", image: "assets/img/profile-placeholder.svg", orcid: "0000-0002-0648-4128" },
      { name: "Dr. Julius Mwaiselage", role: "Principal Investigator", affiliation: "Ocean Road Cancer Institute", image: "assets/img/profile-placeholder.svg", orcid: "" },
      { name: "Dr. Salum Lidenge", role: "Program Coordinator, Tanzania", affiliation: "Ocean Road Cancer Institute, Dar es Salaam, Tanzania", image: "assets/img/profile-placeholder.svg", orcid: "" }
    ],
    zambiaAdministrativeCore: [
      { name: "Mr. Irwin Kabinje", role: "Project Coordinator, Zambia", affiliation: "Zambia Administrative Core", image: "assets/img/profile-placeholder.svg", orcid: "" }
    ],
    advisoryBoard: [
      {
        "name": "Victoria Seewaldt",
        "role": "Chair, Advisory Board",
        "affiliation": "Department of Population Sciences, City of Hope",
        "image": "assets/img/victoria-seewaldt-board.jpg",
        "orcid": ""
      },
      {
        "name": "Mary Mayige",
        "role": "Advisory Board Member",
        "affiliation": "Tanzania National Institute for Medical Research",
        "image": "assets/img/mary-mayige-board.jpg",
        "orcid": ""
      },
      {
        "name": "Andrea Pembe",
        "role": "Advisory Board Member",
        "affiliation": "Muhimbili University of Health and Allied Sciences (MUHAS)",
        "image": "assets/img/andrea-pembe-board.jpg",
        "orcid": ""
      },
      {
        "name": "Khamza Maunda",
        "role": "Advisory Board Member",
        "affiliation": "Ocean Road Cancer Institute (ORCI)",
        "image": "assets/img/khamza-maunda-board.png",
        "orcid": ""
      },
      {
        "name": "William Bertrand",
        "role": "Advisory Board Member",
        "affiliation": "School of Public Health, Tulane University",
        "image": "assets/img/william-bertrand-board.jpg",
        "orcid": ""
      },
      {
        "name": "Nicholas Mwale",
        "role": "Advisory Board Member",
        "affiliation": "Assistant Dean (Postgraduates), University of Zambia School of Medicine",
        "image": "assets/img/nicolas-mwale-board.jpg",
        "orcid": ""
      },
      {
        "name": "Augusto Ochoa",
        "role": "Advisory Board Member",
        "affiliation": "LSU-LCMC Cancer Center, LSU Health New Orleans",
        "image": "assets/img/augusto-ochoa-board.jpg",
        "orcid": ""
      },
      {
        "name": "Aaron Mujajati",
        "role": "Advisory Board Member",
        "affiliation": "Consultant Internal Medicine Physician, University of Zambia School of Medicine",
        "image": "assets/img/aaron-mujajati-board.webp",
        "orcid": ""
      }
    ]
  },
  organizationChart: {
    image: "assets/img/consortium-organization-chart.png",
    alt: "Consortium organization chart showing principal investigators, advisory board, administrative core, data management and integration core, developmental core, and project teams.",
    sections: [
      {
        title: "Principal Investigators",
        type: "Leadership",
        people: [
          { name: "Charles Wood", affiliation: "LSU" },
          { name: "Owen Ngalamika", affiliation: "UTH", role: "Multiple Principal Investigator (MPI)" },
          { name: "Julius Mwaiselage", affiliation: "ORCI" }
        ]
      },
      {
        "title": "Advisory Board",
        "type": "Governance",
        "people": [
          {
            "name": "Victoria Seewaldt",
            "role": "Chair, Advisory Board",
            "affiliation": "Department of Population Sciences, City of Hope",
            "image": "assets/img/victoria-seewaldt-board.jpg",
            "orcid": ""
          },
          {
            "name": "Mary Mayige",
            "role": "Advisory Board Member",
            "affiliation": "Tanzania National Institute for Medical Research",
            "image": "assets/img/mary-mayige-board.jpg",
            "orcid": ""
          },
          {
            "name": "Andrea Pembe",
            "role": "Advisory Board Member",
            "affiliation": "Muhimbili University of Health and Allied Sciences (MUHAS)",
            "image": "assets/img/andrea-pembe-board.jpg",
            "orcid": ""
          },
          {
            "name": "Khamza Maunda",
            "role": "Advisory Board Member",
            "affiliation": "Ocean Road Cancer Institute (ORCI)",
            "image": "assets/img/khamza-maunda-board.png",
            "orcid": ""
          },
          {
            "name": "William Bertrand",
            "role": "Advisory Board Member",
            "affiliation": "School of Public Health, Tulane University",
            "image": "assets/img/william-bertrand-board.jpg",
            "orcid": ""
          },
          {
            "name": "Nicholas Mwale",
            "role": "Advisory Board Member",
            "affiliation": "Assistant Dean (Postgraduates), University of Zambia School of Medicine",
            "image": "assets/img/nicolas-mwale-board.jpg",
            "orcid": ""
          },
          {
            "name": "Augusto Ochoa",
            "role": "Advisory Board Member",
            "affiliation": "LSU-LCMC Cancer Center, LSU Health New Orleans",
            "image": "assets/img/augusto-ochoa-board.jpg",
            "orcid": ""
          },
          {
            "name": "Aaron Mujajati",
            "role": "Advisory Board Member",
            "affiliation": "Consultant Internal Medicine Physician, University of Zambia School of Medicine",
            "image": "assets/img/aaron-mujajati-board.webp",
            "orcid": ""
          }
        ]
      },
      {
        title: "Administrative Core",
        type: "Core",
        people: [
          { name: "Directors", role: "Principal Investigators" },
          { name: "John West", affiliation: "LSU", role: "Associate Director" },
          { name: "Catherine Chunda-Liyoka", affiliation: "UTH", role: "Associate Director" },
          { name: "John Ngowi", affiliation: "ORCI", role: "Associate Director" }
        ]
      },
      {
        title: "Data Management and Integration Core",
        type: "Core",
        people: [
          { name: "Tekeda Ferguson", affiliation: "LSU", role: "Director" },
          { name: "Stepfanie Siyumbwa", affiliation: "UTH", role: "Director" },
          { name: "Chacha Mwita", affiliation: "ORCI", role: "Co-Director" }
        ]
      },
      {
        title: "Developmental Core",
        type: "Core",
        people: [
          { name: "Chipepo Kankasa", affiliation: "UTH", role: "Director" },
          { name: "Julius Mwaiselage", affiliation: "ORCI", role: "Director" },
          { name: "John West", affiliation: "LSU", role: "Director" }
        ]
      },
      {
        title: "Project 2: KS immune response",
        type: "Project",
        people: [
          { name: "Salum Lidenge", affiliation: "ORCI" },
          { name: "Owen Ngalamika", affiliation: "UTH" },
          { name: "John West", affiliation: "LSU" }
        ]
      },
      {
        title: "Project 3: KS reservoirs",
        type: "Project",
        people: [
          { name: "Peter Julius", affiliation: "UTH", role: "Co-Principal Investigator (Co-PI)" },
          { name: "For Yue Tso", affiliation: "LSU" },
          { name: "Angela Mlole", affiliation: "ORCI" }
        ]
      }
    ]
  },
  publications: [
    {"title":"Humoral response against Epstein-Barr virus follows a strain-specific and HIV-driven pattern","authors":"Eymard ED, Yalcin D, Ngalamika O, Lidenge SJ, West JT, Wood C","year":"2026","journal":"J Virol. 2026 Nov 17;100(11):e01043-26","doi":"10.1128/jvi.01043-26","pubmed":"PMID: 42841646; PMCID: PMC13776683","program":"Consortium collaboration","topic":"Coinfections","country":"Multi-country"},
    {"title":"Knowledge and practice gaps despite favourable attitudes towards Kaposi sarcoma among people living with HIV in Tanzania","authors":"Ernesti Zakayo, Lugina Emanuel, Mwita Chacha J, Tupa Felister, Noah Herriethsiah S, Ngowi John R, Wood Charles, Mwaiselage Julius, Lidenge Salum J","year":"2026","journal":"ecancer. 2026 Oct 13;20:2232","doi":"10.3332/ecancer.2026.2232","pubmed":"","program":"Consortium collaboration","topic":"Kaposi sarcoma","country":"Tanzania"},
    {"title":"Adequacy of Visual Inspection with Acetic Acid (VIA) in Comparison to Pap Smear for Cervical Cancer Screening in Urban and Rural Settings of Tanzania","authors":"Kahesa C, Gonzalez D, Samwel K, Loy D, Klein C, Shotwell A, Ricaurte M, Mwaiselage J, Kweyamba BB, Munema A, Angeletti MK, Godwin K, Brown E, Haynatzki G, Minhas V, West JT, Wood C, Angeletti PC","year":"2026","journal":"Cancers (Basel). 2026 Aug 29;18(17):2811","doi":"10.3390/cancers18172811","pubmed":"PMID: 42738332; PMCID: PMC13565719","program":"Consortium collaboration","topic":"Cervical cancer","country":"Tanzania"},
    {"title":"Primary nasopharyngeal Kaposi's sarcoma without cutaneous manifestations: a case report","authors":"Lugina EL, Ernesti ZM, Nundu EL, Mlole AT, Tupa F, StanleyNoah H, Mwita CJ, Mosha IJ, Iddy S, Kahesa CA, Ngalamika O, Wood C, Mwaiselage JD, Lidenge SJ","year":"2026","journal":"J Med Case Rep. 2026 Jul 8;20(1):404","doi":"10.1186/s13256-026-06190-w","pubmed":"PMID: 42421086; PMCID: PMC13383425","program":"Consortium collaboration","topic":"Kaposi sarcoma","country":"Tanzania","type":"Case report"},
    {"title":"Overall survival and associated factors among patients with pulmonary Kaposi's sarcoma in sub-Saharan Africa","authors":"Lidenge SJ, Noah HS, Zakayo EM, Tupa FM, Lugina EL, Ngowi JR, Abeid SK, Iramu R, Ngalamika O, Mwita CJ, Wood C, Mwaiselage J","year":"2026","journal":"PLOS Glob Public Health. 2026 Jun 26;6(6):e0006741","doi":"10.1371/journal.pgph.0006741","pubmed":"PMID: 42361132; PMCID: PMC13309032","program":"Consortium collaboration","topic":"Kaposi sarcoma","country":"Tanzania"},
    {"title":"Disseminated iatrogenic upper gastrointestinal Kaposi sarcoma following prolonged steroid use in a patient with Crohn's disease: a case report","authors":"Makupa G, Serventi F, Mwakipunda L, Nnko G, Liwa E, Lidenge SJ, Herman A, Gasper L, Mwasamwaja A, Kombole B, Mremi A","year":"2026","journal":"J Med Case Rep. 2026 Mar 12;20(1):244","doi":"10.1186/s13256-026-05937-9","pubmed":"PMID: 41821115; PMCID: PMC13147781","program":"KEAAP","topic":"Kaposi sarcoma","country":"Tanzania"},
    {"title":"Institutional management factors influencing compliance with National Cancer Treatment Guidelines for cervical cancer: a case study from ocean road cancer institute, Tanzania","authors":"Tupa F, Ruwaichi T, Luoga P, Mwaiselage J, Lidenge SJ, Tungu M","year":"2025","journal":"BMC Cancer. 2025 Aug 2;25(1):1259","doi":"10.1186/s12885-025-14702-y","pubmed":"PMID: 40753383; PMCID: PMC12317438","program":"KEAAP","topic":"Cervical cancer","country":"Tanzania"},
    {"title":"Genotype distribution of human papillomavirus among women with cervical cancer stratified by HIV status in Tanzania","authors":"Mrema A, Ngoma M, Lugina EL, Kahakwa A, Mwita CJ, Iddy S, Rugengamizi E, Samwel K, Ngowi J, Lidenge SJ, Wood C, Mwaiselage J","year":"2025","journal":"PLoS One. 2025 Aug 1;20(8):e0322311","doi":"10.1371/journal.pone.0322311","pubmed":"PMID: 40748896; PMCID: PMC12316304","program":"KEAAP","topic":"Cervical cancer","country":"Tanzania"},
    {"title":"Prevalence and impact on quality of life of dermatological disorders and their associated factors among the elderly in urban areas of Dar es Salaam, Tanzania","authors":"Muki U, Shayo G, Minja E, Bakari M, Kazema A, Lidenge SJ","year":"2025","journal":"Sci Rep. 2025 Jul 18;15(1):26019","doi":"10.1038/s41598-025-06166-8","pubmed":"PMID: 40676040; PMCID: PMC12271310","program":"KEAAP","topic":"Dermatology","country":"Tanzania"},
    {"title":"Factors associated with depression among women living with HIV and cervical cancer in Tanzania: a cross-sectional study","authors":"Mrema A, Tarimo Q, Lidenge SJ, Shungu R, Noah H","year":"2026","journal":"Ecancermedicalscience. 2026","doi":"DOI not added","pubmed":"PubMed not added","program":"KEAAP","topic":"Cervical cancer","country":"Tanzania"},
    {"title":"The social and clinical profile of patients with ocular surface squamous cell carcinoma in Tanzania","authors":"Malangwa G, Banzi MO, Makupa G, Nnko G, Mwakipunda L, Rugengemanzi E, Karia A, Ramadhan A, Mashashi G, Idrisa C, Gisiri M, Kashabano J, Mabruk NA, Moturi M, Mushi B, Ndumbalo J, Kahesa C, Maunda K, DeBoer RJ, Mmbaga E, Lugina EL","year":"2026","journal":"BMC Cancer. 2026 May 30. Epub ahead of print","doi":"10.1186/s12885-026-16178-w","pubmed":"PMID: 42218433","program":"KEAAP","topic":"OSSN","country":"Tanzania"},
    {"title":"Clinical and Pathologic Presentation of Primary Ocular Surface Tumors among Zambians","authors":"Julius P, Siyumbwa SN, Moonga P, Maate F, Kaile T, Kang G, West JT, Wood C, Angeletti PC","year":"2021","journal":"Ocular Oncology and Pathology. 2021;7(2):108-120","doi":"10.1159/000511610","pmid":"33869164","pmcid":"PMC8024974","program":"ZAMDAPP","topic":"OSSN","country":"Zambia","categoryIds":["ossn-pathology-viral-etiology"]},
    {"title":"Epstein-Barr Virus, But Not Human Papillomavirus, Is Associated With Preinvasive and Invasive Ocular Surface Squamous Neoplasias in Zambian Patients","authors":"Julius P, Siyumbwa SN, Moonga P, Maate F, Kaile T, Haynatski G, Minhas V, Snow J, Peterson K, Gihozo P, Streeter S, Kaur S, Evans A, Gonzalez D, Samwel K, Kang G, West JT, Wood C, Angeletti PC","year":"2022","journal":"Frontiers in Oncology. 2022;12:864066","doi":"10.3389/fonc.2022.864066","pmid":"35494029","pmcid":"PMC9047892","program":"ZAMDAPP","topic":"OSSN","country":"Zambia","categoryIds":["ossn-pathology-viral-etiology"]},
    {"title":"Yes-associated protein-1 overexpression in ocular surface squamous neoplasia; a potential diagnostic marker and therapeutic target","authors":"Julius P, Siyumbwa SN, Maate F, Moonga P, Kang G, Kaile T, West JT, Wood C, Angeletti PC","year":"2023","journal":"Frontiers in Oncology. 2023;13:1213426","doi":"10.3389/fonc.2023.1213426","pmid":"37476371","pmcid":"PMC10354641","program":"ZAMDAPP","topic":"OSSN","country":"Zambia","categoryIds":["ossn-pathology-viral-etiology"]},
    {"title":"Co-infection and Co-localization of Kaposi sarcoma-associated herpesvirus and Epstein-Barr virus in HIV-Associated Kaposi Sarcoma: A Case Report","authors":"Julius P, Kang G, Siyumbwa S, Musumali J, Tso FY, Ngalamika O, Kaile T, Maate F, Moonga P, West JT, Angeletti P, Wood C","year":"2023","journal":"Frontiers in Cellular and Infection Microbiology. 2023;13:1270935","doi":"10.3389/fcimb.2023.1270935","pmid":"37928187","pmcid":"PMC10623342","program":"ZAMDAPP","topic":"Kaposi sarcoma","country":"Zambia","categoryIds":["ks-hiv-treatment-outcomes","ossn-pathology-viral-etiology"]},
    {"title":"Accuracy of diagnosing early ocular surface squamous neoplasia using methylene blue in Zambia","authors":"Morapelo A, Julius PD, Munachonga EM, Siyumbwa SN, Moonga P","year":"2024","journal":"African Vision and Eye Health. 2024;83(1):897","doi":"10.4102/aveh.v83i1.897","pmid":"","pmcid":"","program":"ZAMDAPP","topic":"OSSN","country":"Zambia","categoryIds":["ossn-pathology-viral-etiology"]},
    {"title":"Upregulation of cell surface glycoproteins in correlation with KSHV LANA in the Kaposi sarcoma tumor microenvironment","authors":"Privatt SR, Ngalamika O, Zhang J, Li Q, Wood C, West JT","year":"2023","journal":"Cancers. 2023;15(7):2171","doi":"","pmid":"","pmcid":"","program":"ZAMDAPP","topic":"Kaposi sarcoma","country":"Zambia","categoryIds":["ks-hiv-treatment-outcomes"]},
    {"title":"Elevated iNOS and 3'-nitrotyrosine in Kaposi's sarcoma tumors and mouse model","authors":"Vladimirova O, Soldan S, Su C, Kossenkov A, Ngalamika O, Tso FY, West JT, Wood C, Lieberman PM","year":"2023","journal":"Tumour Virus Research. 2023;15:200259","doi":"","pmid":"","pmcid":"","program":"ZAMDAPP","topic":"Kaposi sarcoma","country":"Zambia","categoryIds":["ks-hiv-treatment-outcomes"]},
    {"title":"Antibody profiling and predictive modeling discriminate between Kaposi sarcoma and asymptomatic KSHV infection","authors":"Bennett SJ, Yalcin D, Privatt SR, Ngalamika O, Lidenge SJ, West JT, Wood C","year":"2024","journal":"PLoS Pathogens. 2024;20(2):e1012023","doi":"","pmid":"","pmcid":"","program":"ZAMDAPP","topic":"KSHV","country":"Zambia","categoryIds":["ks-hiv-treatment-outcomes"]},
    {"title":"Brain is a potential sanctuary for subtype C HIV-1 irrespective of ART treatment outcome","authors":"Tso FY, Kang G, Kwon EH, Julius P, Li Q, West JT, Wood C","year":"2018","journal":"PLoS One. 2018;13(7)","doi":"","pmid":"","pmcid":"","program":"ZAMDAPP","topic":"HIV neuropathogenesis","country":"Zambia","categoryIds":["hiv-neuropathogenesis-coinfections"]},
    {"title":"Prevalence of Human Immunodeficiency Virus, Hepatitis B, and Hepatitis C viral infections among forensic autopsy cases at the University Teaching Hospital in Lusaka, Zambia","authors":"Himwaze C, Mucheleng'anga L, Siyumbwa SN, Kaile T, Julius P","year":"2020","journal":"Forensic Science International: Reports. 2020;2:100133","doi":"","pmid":"","pmcid":"","program":"ZAMDAPP","topic":"Coinfections","country":"Zambia","categoryIds":["hiv-neuropathogenesis-coinfections"]},
    {"title":"Systematic post-mortem analysis of brain tissue from an HIV-1 subtype C viremic decedent revealed a paucity of infection and pathology","authors":"Musumali J, Julius P, Siyumbwa SN, Yalcin D, Kang G, Munsaka S, West JT, Wood C","year":"2022","journal":"Journal of NeuroVirology. 2022;28(4-6):527-536","doi":"10.1007/s13365-022-01099-8","pmid":"36198990","pmcid":"PMC11307658","program":"ZAMDAPP","topic":"HIV neuropathogenesis","country":"Zambia","categoryIds":["hiv-neuropathogenesis-coinfections"]},
    {"title":"Subtype C HIV-1 reservoirs throughout the body in ART-suppressed individuals","authors":"Liu Z, Julius P, Kang G, West JT, Wood C","year":"2022","journal":"JCI Insight. 2022;7(20)","doi":"","pmid":"","pmcid":"","program":"ZAMDAPP","topic":"HIV reservoirs","country":"Zambia","categoryIds":["hiv-neuropathogenesis-coinfections"]},
    {"title":"High-risk human papillomavirus-associated vulvar neoplasia among women living with human immunodeficiency virus in Zambia","authors":"Maate F, Julius P, Siyumbwa S, Pinder L, Kaile T, Mwanahamuntu M, Parham G","year":"2022","journal":"African Journal of Laboratory Medicine. 2022;11(1):1-10","doi":"","pmid":"","pmcid":"","program":"ZAMDAPP","topic":"HPV-associated cancer","country":"Zambia","categoryIds":["hiv-neuropathogenesis-coinfections"]},
    {"title":"Cannabis use associates with reduced proviral burden and inflammatory cytokine in tissues from men with clade C HIV-1 on suppressive antiretroviral therapy","authors":"Liu Z, Julius P, Himwaze CM, Mucheleng'anga LA, Chapple AG, West JT, Wood C","year":"2024","journal":"The Journal of Infectious Diseases. 2024;229(5):1306-1316","doi":"10.1093/infdis/jiad575","pmid":"38243412","pmcid":"PMC11095553","program":"ZAMDAPP","topic":"HIV reservoirs","country":"Zambia","categoryIds":["hiv-neuropathogenesis-coinfections"]},
    {"title":"Limited HIV-associated neuropathologies and lack of immune activation in Sub-Saharan African individuals with late-stage subtype C HIV-1 infection","authors":"Liu Z, Julius P, Mudenda V, Kang G, Del Valle L, West JT, Wood C","year":"2024","journal":"Journal of NeuroVirology. 2024;30(3):303-315","doi":"","pmid":"","pmcid":"","program":"ZAMDAPP","topic":"HIV neuropathogenesis","country":"Zambia","categoryIds":["hiv-neuropathogenesis-coinfections"]},
    {"title":"A rare presentation of a 17-year-old female with primary colon lymphoma, presenting as intussusception: a case report","authors":"Uledi MA, Mvugalo AA, Nyondo HC, Kashabano JJ, Mashaka AB, Lugina EL","year":"2026","journal":"Ann Med Surg (Lond). 2026 May 14;88(6):3658-3662","doi":"10.1097/MS9.0000000000005139","pubmed":"PMID: 42254171; PMCID: PMC13236291","program":"KEAAP","topic":"Lymphoma","country":"Tanzania"},
    {"title":"Insights Into Kaposi Sarcoma-Associated Herpesvirus-Specific Humoral Responses","authors":"Yalcin D, Eymard ED, Kiran K, Kibanga W, Liu Z, Wood C, Tso FY","year":"2025","journal":"J Med Virol. 2025 Sep;97(9):e70597","doi":"10.1002/jmv.70597","pubmed":"PMID: 40916576","program":"KEAAP","topic":"KSHV","country":"Multi-country"},
    {"title":"Primary Orbital Extranodal Natural Killer/T-Cell Lymphoma in a Young African Male: A Case Report","authors":"Pupwe G, Julius P, Mumba C, Guobin K, Munsaka S, Ngalamika O","year":"2026","journal":"Case Rep Oncol. 2026 Jan 2;19(1):211-217","doi":"10.1159/000550181","pubmed":"PMID: 41613514; PMCID: PMC12851611","program":"KEAAP","topic":"Lymphoma","country":"Zambia"},
    {"title":"CD4 and CD8 T-cell lymphocytes from penile squamous cell carcinoma tumors are more differentiated with higher PD-1 expression compared to lymphocytes in peripheral circulation","authors":"Mumba C, Mwale NK, Mapulanga V, Ngalamika O","year":"2026","journal":"Immunol Lett. 2026 Feb;277:107099","doi":"DOI not added","pubmed":"PubMed not added","program":"KEAAP","topic":"Penile cancer","country":"Zambia"},
    {"title":"Low yield of pathological lymph node metastasis among patients with invasive penile squamous cell carcinoma in the context of high HIV burden: evidence from a prospective cohort study in Zambia","authors":"Mapulanga V, Ngalamika O, Mumba C, Muhimbe Z, Pettaway CA, Bowa K, Sinkala E","year":"2026","journal":"Front Urol. 2026 Feb 13;6:1727689","doi":"DOI not added","pubmed":"PubMed not added","program":"KEAAP","topic":"Penile cancer","country":"Zambia"},
    {"title":"Smoking and presence of human papillomavirus correlates with lymphocyte density in the stroma of penile squamous cell carcinoma","authors":"Mumba C, Mapulanga V, Mwale NK, Ngalamika O","year":"2025","journal":"Front Oncol. 2025 Mar 31;15:1568764","doi":"DOI not added","pubmed":"PubMed not added","program":"KEAAP","topic":"Penile cancer","country":"Zambia"},
    {"title":"Presence of Kaposi Sarcoma–Associated Herpesvirus Tissue Reservoirs in Seronegative Postmortem Cases From Zambia","authors":"Kibanga W, Lai CY, Julius P, Kang G, Siyumbwa SN, Himwaze C, Mucheleng’anga LA, West JT, Wood C, Tso FY","year":"2026","journal":"The Journal of Infectious Diseases. 2026 Nov 16;jiag560. Advance online publication","doi":"10.1093/infdis/jiag560","pmid":"43038355","pmcid":"","program":"Consortium collaboration","topic":"KSHV","country":"Zambia","type":"Journal article"},
    {"title":"Absence of tissue evidence for Kaposi sarcoma-associated herpesvirus in osteosarcomna from a KSHV-endemic African setting","authors":"Lidenge SJ, Rukoijo S, Mbezi M, Kibanga WA, Tarimo QG, Ngowi JR, Siyumbwa SN, Mlole AT, Munema A, Kweyamba BB, Kessy G, Noah H, Ernesti Z, Mwaiselage J, West JT, Wood C, Tso FY","year":"2026","journal":"Infectious Agents and Cancer. 2026 Nov 2. Advance online publication (brief report)","doi":"10.1186/s13027-026-00821-z","pmid":"","pmcid":"","program":"KEAAP","topic":"KSHV","country":"Tanzania","type":"Journal article"},
    {"title":"Abstract C013: Uncovering bacterial taxa associated with ocular surface squamous neoplasia (OSSN) through 16s rRNA gene sequencing","authors":"Kugel K, Julius P, Siyumbwa SN, Maate F, Moonga P, Kang G, Kaile T, West JT, Wood C, Fernando SC, Angeletti PC","year":"2025","journal":"Cancer Epidemiology, Biomarkers & Prevention. 2025 Sep 18;34(9 Suppl):C013. Published conference abstract","doi":"10.1158/1538-7755.disp25-c013","pmid":"","pmcid":"","program":"Consortium collaboration","topic":"OSSN","country":"Zambia","type":"Published conference abstract"},
    {"title":"Cellular Tropism and Viral Genetics in Appendix Tissue Reservoirs of Subtype C HIV-1–Infected Aviremic Persons","authors":"Liu Z, Julius P, Yalcin D, Kang G, Himwaze CM, Mucheleng’anga LA, Del Valle L, West JT, Wood C","year":"2025","journal":"The Journal of Infectious Diseases. 2025 Jul;232(1):90–100","doi":"10.1093/infdis/jiaf201","pmid":"40279384","pmcid":"PMC12308663","program":"ZAMDAPP","topic":"HIV reservoirs","country":"Zambia","type":"Journal article","categoryIds":["hiv-neuropathogenesis-coinfections"]},
    {"title":"Outcome markers of ART-treated HIV+ patients with early stage Kaposi’s sarcoma","authors":"Ngalamika O, Tso FY, Lidenge S, Munsaka S, Shea D, Wood C, West J","year":"2020","journal":"PLOS ONE. 2020 Jul 7;15(7):e0235865","doi":"10.1371/journal.pone.0235865","pmid":"32634155","pmcid":"PMC7340279","program":"ZAMDAPP","topic":"Kaposi sarcoma","country":"Zambia","type":"Journal article","categoryIds":["ks-hiv-treatment-outcomes"]}
  ],
  news: [
    { title: "KEAAP progress shared at AORTIC 2025", type: "Dissemination", date: "2025", summary: "KEAAP progress and impact were communicated during the AORTIC meeting held in Tunisia in October 2025." },
    { title: "Project 3 preliminary findings presented at CROI 2026", type: "Conference", date: "2026", summary: "Project 3 preliminary findings were presented as a poster at the Conference on Retroviruses and Opportunistic Infections (CROI) 2026 in Denver, Colorado. A manuscript on these findings is in preparation." },
    { title: "KSHV workshop presentations planned for Hamburg, Germany", type: "Conference", date: "2026", summary: "Selected Project 2 and Project 3 findings are planned for presentation at the 2026 International Workshop on KSHV and Related Agents in Hamburg, Germany." },
    { title: "Tanzania research updates shared at ORCI, MUHAS, and Tanzania Oncology Society meetings", type: "Dissemination", date: "2026", summary: "Project 2-related data and research updates were reported through the ORCI International Conference, the MUHAS Scientific Conference in Dar es Salaam, and the Tanzania Oncology Society annual meeting." },
    { title: "2026 publications list added", type: "Publications", date: "2026", summary: "The Publications page reflects the current publication list, with DOI and PubMed information included in citation cards." }
  ],
  trainingAreas: ["Research methods", "Biostatistics", "Data management", "REDCap", "Pathology", "Molecular diagnostics", "Viral oncology", "Cancer genomics", "Bioinformatics", "Scientific writing", "Ethics and regulatory training"],
  dataCoreFunctions: ["REDCap project design and maintenance", "Data dictionaries and case report forms", "Data quality checks", "Query resolution workflows", "Data harmonization across countries", "Statistical analysis plans", "Reproducible reports", "Manuscript tables and figures", "Training in data management and analysis", "Study monitoring and documentation"],
  pathologySections: ["OSSN pathology", "Kaposi sarcoma pathology", "Tissue diagnostics", "Autopsy and cause-of-death research", "Biobank and tissue systems", "Training in pathology research methods"]
};

const SITE_I18N = {
  en: {
    langName: "English",
    altLangName: "Kiswahili",
    reviewNote: "",
    siteTitle: "HIV-Associated Cancer Research Consortium",
    shortTitle: "HIV Cancer Research Consortium",
    tagline: "A collaborative research and training platform strengthening HIV-associated cancer research, pathology, diagnostics, biostatistics, and training capacity across Zambia, Tanzania, and U.S. partner institutions.",
    nav: [
      ["Home", "index.html", "home"],
      ["About", "about.html", "about"],
      ["Programs", "programs.html", "programs"],
      ["Projects", "projects.html", "projects"],
      ["Sites", "sites.html", "sites"],
      ["Facilities", "facilities.html", "facilities"],
      ["Fellows & Training", "training.html", "training"],
      ["Organization", "organization.html", "organization"],
      ["Publications", "publications.html", "publications"],
      ["News", "news.html", "news"],
      ["Contact", "contact.html", "contact"]
    ],
    labels: {
      skip: "Skip to content",
      menu: "Menu",
      language: "Language",
      primaryNav: "Primary navigation",
      learnMore: "Learn More",
      viewAll: "View All",
      filter: "Filter",
      search: "Search",
      all: "All",
      program: "Program",
      country: "Country",
      theme: "Theme",
      status: "Status",
      year: "Year",
      topic: "Topic",
      clear: "Clear filters",
      noResults: "No records match the current filters.",
      profileAlt: "Profile image",
      siteAlt: "Research site image",
      exportCitation: "Export citation",
      submitInquiry: "Submit inquiry",
      name: "Name",
      email: "Email",
      institution: "Institution",
      interest: "Area of interest",
      message: "Message",
      mission: "Mission",
      vision: "Vision",
      crossCutting: "Cross-cutting sections",
      suggestedProjects: "Related project cards",
      type: "Type",
      programFocus: "Program focus",
      relatedProjects: "Related projects",
      leads: "Leads",
      relatedOutputs: "Related outputs",
      zamdappInformation: "ZAMDAPP Information",
      zamdappInformationIntro: "",
      keyInstitutions: "Key institutions",
      fellowsGallery: "Fellows gallery",
      trainingAreas: "Training areas",
      studentProjects: "Student projects",
      mentorshipModel: "Mentorship model",
      coreFunctions: "Core functions",
      subsections: "Subsections",
      publicContact: "Contact details",
      publicContactText: "Online enquiries are temporarily unavailable.",
      biobankResearch: "Biobank / tissue research",
      searchProjects: "Search projects",
      projectFilters: "Explore the portfolio",
      projectFiltersText: "",
      viewDetails: "View summary",
      moreInformation: "More Information",
      projectStatus: "Status",
      projectArea: "Research area",
      homeResearchProjects: "Research projects",
      regionalTrainingInitiatives: "Regional training initiatives",
      zamdappIncludesTraining: "Includes regional training initiatives, including AMTRIP Zambia and TRMTRIP/TAMTRP Tanzania."
    },
    pages: {
      home: {
        eyebrow: "HIV-associated cancer research and training",
        title: "HIV-Associated Cancer Research Across Zambia, Tanzania, and the United States",
        intro: "A collaborative research and training consortium advancing early detection, pathology, autopsy-based discovery, biobanking readiness, data systems, and research training for HIV-associated malignancies in Sub-Saharan Africa.",
        primary: ["Explore Research", "programs.html"],
        secondary: ["View Publications", "publications.html"],
        tertiary: ["Meet the Consortium", "about.html"],
        introTitle: "Advancing locally grounded research through international collaboration",
        introText: "The consortium brings together investigators, clinicians, pathologists, laboratory scientists, data specialists, and trainees working to improve public knowledge and research capacity for HIV-associated cancers in Sub-Saharan Africa.",
        pillarTitle: "Research pillars",
        pillarIntro: "",
        programTitle: "Research and training programs",
        themeTitle: "Cross-cutting research themes",
        whereTitle: "Where we work",
        whereIntro: "Consortium activities are organized across Zambia, Tanzania, and U.S. partner institutions, with country-specific summaries of research and training activity.",
        siteTitle: "Collaborating institutions",
        siteIntro: "",
        impactTitle: "Consortium at a glance",
        impactIntro: "",
        trainingTitle: "Training the next generation of African cancer researchers",
        trainingText: "The consortium supports fellows, students, clinicians, scientists, and data teams through mentorship, research methods training, laboratory and pathology capacity strengthening, data management support, and collaborative research projects.",
        publicationsTitle: "Latest publications",
        contactTitle: "Collaborate with the consortium",
        contactText: "The contact page provides information on the availability of online enquiries.",
        contactPrimary: ["Contact Us", "contact.html"],
        contactSecondary: ["View Sites", "sites.html"]
      },
      about: {
        eyebrow: "About",
        title: "About the Consortium",
        intro: "The consortium is a collaborative HIV-associated cancer research and training platform connecting investigators and institutions in Zambia, Tanzania, and the United States.",
        body: "",
        mission: "To strengthen locally led HIV-associated cancer research, diagnostics, data systems, and training capacity across Zambia and Tanzania through equitable international collaboration.",
        vision: "To contribute to improved cancer research capacity, earlier diagnosis, stronger evidence generation, and better outcomes for people affected by HIV-associated malignancies in sub-Saharan Africa.",
        thesisEyebrow: "Consortium model",
        thesisTitle: "A partnership built around place, people, and research capacity",
        thesisText: "The consortium brings together African and U.S. investigators, clinicians, pathologists, laboratory scientists, data teams, and trainees working across institutions where HIV-associated cancers remain a major public-health concern.",
        placeTitle: "Research grounded in collaborating institutions",
        placeText: "Zambia and Tanzania are institutional centers of clinical care, pathology, diagnostics, training, data systems, and locally led cancer research.",
        valuesTitle: "Core values",
        valuesIntro: "These principles shape how the consortium approaches collaboration, training, data, tissue research, publication, and public communication.",
        values: ["Scientific rigor", "Equity in collaboration", "Local leadership", "Capacity strengthening", "Ethical research", "Data quality", "Sustainable training", "Public health impact"],
        valueDetails: [
          ["Scientific rigor", "Research questions, methods, data systems, and dissemination are expected to meet high scientific standards."],
          ["Equity in collaboration", "Partnerships should recognize local expertise, shared authorship, institutional priorities, and reciprocal training."],
          ["Local leadership", "Programs support African investigators, trainees, clinicians, and technical teams as leaders in cancer research."],
          ["Ethical research", "The consortium emphasizes responsible conduct, governance, privacy, and respectful tissue and data practices."],
          ["Sustainable training", "Mentorship, degree pathways, workshops, and technical training are designed to strengthen long-term institutional capacity."],
          ["Public health impact", "The work is oriented toward evidence, diagnostics, earlier recognition, and research capacity for HIV-associated malignancies."]
        ],
        imagePanelTitle: "People, institutions, and research environments",
        imagePanelText: "Existing consortium photography shows the institutional settings and training communities that anchor the work across Tanzania and Zambia.",
        images: [
          { src: "assets/img/orci-front.jpg", alt: "Ocean Road Cancer Institute building in Dar es Salaam, Tanzania", caption: "Ocean Road Cancer Institute, Tanzania" },
          { src: "assets/img/uth-main-entrance.jpg", alt: "University Teaching Hospital entrance in Zambia", caption: "University Teaching Hospitals, Zambia" },
          { src: "assets/img/kaposi-sarcoma-clinic-zambia.webp", alt: "Kaposi Sarcoma Clinic, Pathology, Biorepository and Laboratory at University Teaching Hospitals in Zambia", caption: "Kaposi Sarcoma Clinic, Zambia — home to KEAAP Project 3, the pathology laboratory and biospecimen storage." }
        ],
        countryLabel: "Consortium countries",
        heroImage: { src: "assets/img/consortium-research-hero.png", alt: "Illustrated globe and laboratory equipment representing international research collaboration", caption: "International research collaboration", fit: "illustration" },
        spotlightPrompt: "Highlight for more",
        spotlightInstruction: "Choose a partnership story",
        spotlights: [
          {
            label: "Full Consortium",
            title: "One consortium, shared expertise",
            text: "Collaborating institutions connect clinical and laboratory research, pathology, diagnostics, data systems and mentorship to strengthen locally led HIV-associated cancer research.",
            src: "assets/img/consortium-research-hero.png",
            alt: "Illustrated globe and laboratory equipment representing international research collaboration",
            caption: "International research collaboration",
            fit: "illustration"
          },
          {
            label: "Zambia",
            title: "Zambia: clinical, pathology, and laboratory research capacity",
            text: "Zambia anchors consortium work through University Teaching Hospitals, Cancer Diseases Hospital, University of Zambia partners, and teams working across clinical research, pathology, diagnostics, Kaposi sarcoma, OSSN, data quality, and training.",
            src: "assets/img/uth-main-entrance.jpg",
            alt: "University Teaching Hospital entrance in Zambia",
            caption: "University Teaching Hospitals, Zambia"
          },
          {
            label: "Tanzania",
            title: "Tanzania: oncology care, training, and institutional research infrastructure",
            text: "Tanzania activities are centered around Ocean Road Cancer Institute and collaborating academic partners, with work spanning oncology, pathology, research training, autopsy and tissue research capacity, and HIV-associated cancer studies.",
            src: "assets/img/orci-front.jpg",
            alt: "Ocean Road Cancer Institute building in Dar es Salaam, Tanzania",
            caption: "Ocean Road Cancer Institute, Tanzania"
          },
          {
            label: "United States",
            title: "United States: academic partnership and methodological support",
            text: "U.S. partner institutions contribute academic collaboration, mentorship, laboratory and analytic expertise, data systems, biostatistics, and training support while working with African-led research priorities and institutional leadership.",
            src: "assets/img/lsu-health-new-orleans-logo.png",
            alt: "LSU Health New Orleans logo",
            caption: "United States academic partner institutions",
            fit: "contain"
          }
        ],
        workTitle: "How the consortium works",
        workIntro: "",
        fundingContextTitle: "Funding and institutional context",
        fundingContextIntro: "",
        sections: [["Partner Institutions", "The consortium connects collaborating institutions in Zambia, Tanzania, and the United States through research, training, pathology, diagnostics, and data systems."], ["Research Approach", "The consortium emphasizes African-priority driven questions, cross-country collaboration, rigorous methods, and scholarly dissemination."], ["Training Approach", "The training model emphasizes mentorship, hands-on research participation, scientific writing, data quality, laboratory and pathology skills, and locally relevant cancer research questions."]]
      },
      programs: { eyebrow: "Programs", title: "Programs that anchor the consortium", intro: "KEAAP and ZAMDAPP serve as parent research platforms, with linked projects, training initiatives, cores, pathology sections, and publication structures. AMTRIP Zambia and TRMTRIP/TAMTRP Tanzania are regional training initiatives under ZAMDAPP." },
      projects: {
        eyebrow: "Projects",
        title: "Consortium Project Portfolio",
        intro: "Our research portfolio brings together clinical, pathology, laboratory, epidemiologic, biostatistical, and training projects across Zambia, Tanzania, and U.S. partner institutions. Projects are organized by program, country, and research theme to help visitors understand the scope of the consortium's work.",
        groups: {
          keaap: { title: "KEAAP Projects", intro: "Kaposi sarcoma and KSHV-focused research conducted through the KEAAP collaborative platform." },
          zamdapp: { title: "ZAMDAPP Projects", intro: "Zambia-led research on HIV-associated malignancies, diagnostics, pathology, and cancer outcomes." },
          training: { title: "Training Projects", intro: "Fellow, student, and trainee research activities supported through AMTRIP and TRMTRIP/TAMTRP." },
          pathology: { title: "Pathology and Diagnostic Research", intro: "Pathology, diagnostic strengthening, OSSN, POT, and tissue research capacity sections." },
          data: { title: "Data Management and Biostatistics Core", intro: "Cross-program data management, biostatistics, harmonization, reporting, and study support." }
        }
      },
      sites: { eyebrow: "Sites", title: "Collaborating countries and institutions", intro: "Consortium activities are organized across Zambia, Tanzania, and U.S. partner institutions." },
      facilities: {
        eyebrow: "Facilities",
        title: "Laboratory, Pathology, Biorepository, and Data Facilities",
        intro: "The consortium uses clinical, laboratory, pathology, biorepository, autopsy, data, and training infrastructure across Zambia, Tanzania, and U.S. partner institutions.",
        typesTitle: "Facility types",
        servicesTitle: "Services and capabilities"
      },
      training: { eyebrow: "Fellows & Training", title: "Fellows and Training", intro: "Fellows, student trainees, clinicians, laboratory scientists, pathologists, and data-focused teams participate in mentorship, workshops, degree training, and project-based research." },
      organization: { eyebrow: "Organization", title: "Consortium Organization", intro: "The consortium structure brings together principal investigators, project teams, core leadership, the advisory board.", directoryTitle: "Organization Directory", directoryIntro: "Structured listing of the leadership, advisory, core, and project groups shown in the organization chart." },
      publications: { eyebrow: "Publications", title: "Publication database", intro: "Search and filter scholarly outputs by program, year, topic, and country. Citations include DOI, PMID, and PMCID details." },
      news: { eyebrow: "News", title: "News and Updates", intro: "Updates for training workshops, fellows' achievements, publications, conference presentations, new collaborations, and program milestones." },
      contact: { eyebrow: "Contact", title: "Contact the consortium", intro: "For collaboration, training, publication, or program-related inquiries, please contact the consortium team using the form below.", formTitle: "Program inquiry", consent: "I consent to being contacted about this inquiry.", success: "Thank you. The consortium team will review your inquiry." },
      "data-core": { eyebrow: "Core", title: "Data Management and Biostatistics Core", intro: "The Data Management and Biostatistics Core supports high-quality research through database development, REDCap systems, data quality control, statistical analysis, reproducible reporting, study monitoring, and manuscript and grant support.", note: "The core supports study workflows, harmonization, analysis planning, and reporting across consortium programs." },
      pathology: { eyebrow: "Pathology / POT", title: "Pathology and Diagnostic Research", intro: "The pathology section supports diagnostic strengthening and research on HIV-associated and infection-related malignancies, including pathology review, tissue-based research, diagnostic classification, tumor characterization, and translational research.", biobankTitle: "Biobank and Tissue Research Capacity", biobankText: "The consortium is working to strengthen ethical, high-quality tissue research systems that support pathology, diagnostics, viral oncology, and cancer research." }
    },
    footer: {
      quickLinks: "Quick links",
      programs: "Programs"
    }
  },
  sw: {
    langName: "Kiswahili",
    altLangName: "English",
    reviewNote: "",
    siteTitle: "Muungano wa Utafiti wa Saratani Zinazohusiana na VVU",
    shortTitle: "Muungano wa Utafiti wa VVU na Saratani",
    tagline: "Jukwaa shirikishi la utafiti na mafunzo linaloimarisha utafiti wa saratani zinazohusiana na VVU, patholojia, uchunguzi, biostatistiki, na uwezo wa mafunzo Zambia, Tanzania, na taasisi washirika za Marekani.",
    nav: [
      ["Nyumbani", "index.html", "home"],
      ["Kuhusu", "about.html", "about"],
      ["Programu", "programs.html", "programs"],
      ["Miradi", "projects.html", "projects"],
      ["Maeneo", "sites.html", "sites"],
      ["Miundombinu", "facilities.html", "facilities"],
      ["Watafiti & Mafunzo", "training.html", "training"],
      ["Muundo", "organization.html", "organization"],
      ["Machapisho", "publications.html", "publications"],
      ["Habari", "news.html", "news"],
      ["Mawasiliano", "contact.html", "contact"]
    ],
    labels: {
      skip: "Ruka hadi kwenye maudhui",
      menu: "Menyu",
      language: "Lugha",
      primaryNav: "Urambazaji mkuu",
      learnMore: "Jifunze zaidi",
      viewAll: "Tazama yote",
      filter: "Chuja",
      search: "Tafuta",
      all: "Zote",
      program: "Programu",
      country: "Nchi",
      theme: "Mada",
      status: "Hali",
      year: "Mwaka",
      topic: "Mada",
      clear: "Futa vichujio",
      noResults: "Hakuna rekodi zinazolingana na vichujio hivi.",
      profileAlt: "Picha ya wasifu",
      siteAlt: "Picha ya eneo la utafiti",
      exportCitation: "Hamisha nukuu",
      submitInquiry: "Tuma swali",
      name: "Jina",
      email: "Barua pepe",
      institution: "Taasisi",
      interest: "Eneo la kuvutiwa",
      message: "Ujumbe",
      mission: "Dhamira",
      vision: "Maono",
      crossCutting: "Sehemu zinazovuka programu",
      suggestedProjects: "Kadi za miradi inayohusiana",
      type: "Aina",
      programFocus: "Mwelekeo wa programu",
      relatedProjects: "Miradi inayohusiana",
      leads: "Viongozi",
      relatedOutputs: "Matokeo yanayohusiana",
      zamdappInformation: "Taarifa za ZAMDAPP",
      zamdappInformationIntro: "",
      keyInstitutions: "Taasisi muhimu",
      fellowsGallery: "Orodha ya watafiti",
      trainingAreas: "Maeneo ya mafunzo",
      studentProjects: "Miradi ya wanafunzi",
      mentorshipModel: "Mfumo wa ushauri",
      coreFunctions: "Majukumu ya kitengo",
      subsections: "Sehemu ndogo",
      publicContact: "Maelezo ya mawasiliano",
      publicContactText: "Huduma ya mawasiliano mtandaoni haipatikani kwa sasa.",
      biobankResearch: "Biobank / utafiti wa tishu",
      searchProjects: "Tafuta miradi",
      projectFilters: "Chunguza orodha ya miradi",
      projectFiltersText: "",
      viewDetails: "Tazama muhtasari",
      moreInformation: "Maelezo zaidi",
      projectStatus: "Hali",
      projectArea: "Eneo la utafiti",
      homeResearchProjects: "Miradi ya utafiti",
      regionalTrainingInitiatives: "Mipango ya mafunzo ya kikanda",
      zamdappIncludesTraining: "Inajumuisha mipango ya mafunzo ya kikanda, ikiwemo AMTRIP Zambia na TRMTRIP/TAMTRP Tanzania."
    },
    pages: {
      home: {
        eyebrow: "Utafiti na mafunzo kuhusu saratani zinazohusiana na VVU",
        title: "Utafiti wa Saratani Zinazohusiana na VVU Zambia, Tanzania, na Marekani",
        intro: "Muungano shirikishi wa utafiti na mafunzo unaoendeleza utambuzi wa mapema, patholojia, utafiti wa autopsy, maandalizi ya biobank, mifumo ya data, na mafunzo ya utafiti kuhusu saratani zinazohusiana na VVU Afrika kusini mwa Sahara.",
        primary: ["Chunguza Utafiti", "programs.html"],
        secondary: ["Tazama Machapisho", "publications.html"],
        tertiary: ["Fahamu Muungano", "about.html"],
        introTitle: "Kuendeleza utafiti unaotokana na mahitaji ya ndani kupitia ushirikiano wa kimataifa",
        introText: "Muungano huwaleta pamoja wachunguzi, wahudumu wa kliniki, wanapatholojia, wanasayansi wa maabara, wataalamu wa data, na wanafunzi wanaofanya kazi kuboresha maarifa ya umma na uwezo wa utafiti kuhusu saratani zinazohusiana na VVU Afrika kusini mwa Sahara.",
        pillarTitle: "Nguzo za utafiti",
        pillarIntro: "",
        programTitle: "Programu za utafiti na mafunzo",
        themeTitle: "Mada zinazovuka programu",
        whereTitle: "Tunapofanya kazi",
        whereIntro: "Shughuli za muungano zimepangwa katika taasisi washirika Zambia, Tanzania, na Marekani.",
        siteTitle: "Taasisi shirikishi",
        siteIntro: "",
        impactTitle: "Muungano kwa ufupi",
        impactIntro: "",
        trainingTitle: "Kufundisha kizazi kijacho cha watafiti wa saratani Afrika",
        trainingText: "Muungano unasaidia watafiti, wanafunzi, wahudumu wa kliniki, wanasayansi, na timu za data kupitia ushauri, mafunzo ya mbinu za utafiti, kuimarisha maabara na patholojia, msaada wa usimamizi wa data, na miradi shirikishi ya utafiti.",
        publicationsTitle: "Machapisho ya hivi karibuni",
        contactTitle: "Shirikiana na muungano",
        contactText: "Maswali kuhusu ushirikiano wa utafiti, mafunzo, machapisho, na ushirikiano wa taasisi yanaweza kutumwa kupitia ukurasa wa mawasiliano.",
        contactPrimary: ["Wasiliana Nasi", "contact.html"],
        contactSecondary: ["Tazama Maeneo", "sites.html"]
      },
      about: {
        eyebrow: "Kuhusu",
        title: "Kuhusu Muungano",
        intro: "Muungano ni jukwaa shirikishi la utafiti na mafunzo kuhusu saratani zinazohusiana na VVU linalounganisha wachunguzi na taasisi Zambia, Tanzania, na Marekani.",
        body: "",
        mission: "Kuimarisha utafiti unaoongozwa ndani kuhusu saratani zinazohusiana na VVU, uchunguzi, mifumo ya data, na uwezo wa mafunzo Zambia na Tanzania kupitia ushirikiano wa haki wa kimataifa.",
        vision: "Kuchangia uwezo bora wa utafiti wa saratani, utambuzi wa mapema, ushahidi thabiti, na matokeo bora kwa watu walioathiriwa na saratani zinazohusiana na VVU Afrika kusini mwa Sahara.",
        thesisEyebrow: "Mfumo wa muungano",
        thesisTitle: "Ushirikiano unaojengwa katika maeneo, watu, na uwezo wa utafiti",
        thesisText: "Muungano unawaleta pamoja wachunguzi wa Afrika na Marekani, madaktari, wataalamu wa patholojia, wanasayansi wa maabara, timu za data, na washiriki wa mafunzo wanaofanya kazi katika taasisi ambako saratani zinazohusiana na VVU zinaendelea kuwa suala muhimu la afya ya umma.",
        placeTitle: "Utafiti unaotegemea taasisi shirikishi",
        placeText: "Zambia na Tanzania ni vituo vya taasisi kwa huduma za kliniki, patholojia, uchunguzi, mafunzo, mifumo ya data, na utafiti wa saratani unaoongozwa ndani.",
        valuesTitle: "Maadili ya msingi",
        valuesIntro: "Kanuni hizi zinaongoza namna muungano unavyoshughulikia ushirikiano, mafunzo, data, utafiti wa tishu, machapisho, na mawasiliano kwa umma.",
        values: ["Umakini wa kisayansi", "Usawa katika ushirikiano", "Uongozi wa ndani", "Kuimarisha uwezo", "Utafiti wa kimaadili", "Ubora wa data", "Mafunzo endelevu", "Athari kwa afya ya umma"],
        valueDetails: [
          ["Umakini wa kisayansi", "Maswali ya utafiti, mbinu, mifumo ya data, na usambazaji wa matokeo vinapaswa kufuata viwango thabiti vya kisayansi."],
          ["Usawa katika ushirikiano", "Ushirikiano unatambua utaalamu wa ndani, uandishi wa pamoja, vipaumbele vya taasisi, na mafunzo ya pande zote."],
          ["Uongozi wa ndani", "Programu zinaunga mkono wachunguzi, washiriki wa mafunzo, madaktari, na timu za kiufundi za Afrika kama viongozi wa utafiti wa saratani."],
          ["Utafiti wa kimaadili", "Muungano unasisitiza mwenendo wa kuwajibika, usimamizi, faragha, na matumizi ya heshima ya tishu na data."],
          ["Mafunzo endelevu", "Ushauri, njia za shahada, warsha, na mafunzo ya kiufundi yanalenga kuimarisha uwezo wa taasisi kwa muda mrefu."],
          ["Athari kwa afya ya umma", "Kazi inalenga ushahidi, uchunguzi, utambuzi wa mapema, na uwezo wa utafiti kuhusu saratani zinazohusiana na VVU."]
        ],
        imagePanelTitle: "Watu, taasisi, na mazingira ya utafiti",
        imagePanelText: "Picha zilizopo za muungano zinaonyesha mazingira ya taasisi na jamii za mafunzo zinazobeba kazi Tanzania na Zambia.",
        images: [
          { src: "assets/img/orci-front.jpg", alt: "Jengo la Ocean Road Cancer Institute Dar es Salaam, Tanzania", caption: "Ocean Road Cancer Institute, Tanzania" },
          { src: "assets/img/uth-main-entrance.jpg", alt: "Mlango wa University Teaching Hospital Zambia", caption: "University Teaching Hospitals, Zambia" },
          { src: "assets/img/kaposi-sarcoma-clinic-zambia.webp", alt: "Kliniki ya Kaposi Sarcoma, patholojia, biorepository, na maabara katika University Teaching Hospitals Zambia", caption: "Kaposi Sarcoma Clinic, Zambia — home to KEAAP Project 3, the pathology laboratory and biospecimen storage." }
        ],
        countryLabel: "Nchi za muungano",
        heroImage: { src: "assets/img/consortium-research-hero.png", alt: "Mchoro wa dunia na vifaa vya maabara unaowakilisha ushirikiano wa kimataifa wa utafiti", caption: "Ushirikiano wa kimataifa wa utafiti", fit: "illustration" },
        spotlightPrompt: "Chagua ili kuona zaidi",
        spotlightInstruction: "Chagua simulizi ya ushirikiano",
        spotlights: [
          {
            label: "Muungano Mzima",
            title: "Muungano mmoja, utaalamu wa pamoja",
            text: "Taasisi washirika huunganisha utafiti wa kliniki na maabara, patholojia, uchunguzi, mifumo ya data na ushauri ili kuimarisha utafiti wa saratani zinazohusiana na VVU unaoongozwa na watafiti wa ndani.",
            src: "assets/img/consortium-research-hero.png",
            alt: "Mchoro wa dunia na vifaa vya maabara unaowakilisha ushirikiano wa kimataifa wa utafiti",
            caption: "Ushirikiano wa kimataifa wa utafiti",
            fit: "illustration"
          },
          {
            label: "Zambia",
            title: "Zambia: uwezo wa utafiti wa kliniki, patholojia, na maabara",
            text: "Zambia inabeba kazi za muungano kupitia University Teaching Hospitals, Cancer Diseases Hospital, washirika wa University of Zambia, na timu zinazofanya utafiti wa kliniki, patholojia, uchunguzi, Kaposi sarcoma, OSSN, ubora wa data, na mafunzo.",
            src: "assets/img/uth-main-entrance.jpg",
            alt: "Mlango wa University Teaching Hospital Zambia",
            caption: "University Teaching Hospitals, Zambia"
          },
          {
            label: "Tanzania",
            title: "Tanzania: huduma za oncology, mafunzo, na miundombinu ya utafiti",
            text: "Shughuli za Tanzania zinajikita katika Ocean Road Cancer Institute na washirika wa kitaaluma, zikiwa na kazi katika oncology, patholojia, mafunzo ya utafiti, uwezo wa autopsy na utafiti wa tishu, na tafiti za saratani zinazohusiana na VVU.",
            src: "assets/img/orci-front.jpg",
            alt: "Jengo la Ocean Road Cancer Institute Dar es Salaam, Tanzania",
            caption: "Ocean Road Cancer Institute, Tanzania"
          },
          {
            label: "Marekani",
            title: "Marekani: ushirikiano wa kitaaluma na msaada wa mbinu",
            text: "Taasisi washirika za Marekani huchangia ushirikiano wa kitaaluma, ushauri, utaalamu wa maabara na uchambuzi, mifumo ya data, biostatistiki, na msaada wa mafunzo kwa kuzingatia vipaumbele na uongozi wa utafiti wa Afrika.",
            src: "assets/img/lsu-health-new-orleans-logo.png",
            alt: "Nembo ya LSU Health New Orleans",
            caption: "Taasisi washirika za kitaaluma Marekani",
            fit: "contain"
          }
        ],
        workTitle: "Jinsi muungano unavyofanya kazi",
        workIntro: "",
        fundingContextTitle: "Muktadha wa ufadhili na taasisi",
        fundingContextIntro: "",
        sections: [["Taasisi Washirika", "Muungano unaunganisha taasisi shirikishi Zambia, Tanzania, na Marekani kupitia utafiti, mafunzo, patholojia, uchunguzi, na mifumo ya data."], ["Mbinu ya Utafiti", "Muungano unasisitiza maswali yanayotokana na vipaumbele vya Afrika, ushirikiano wa nchi mbalimbali, mbinu thabiti, na usambazaji wa kisayansi."], ["Mbinu ya Mafunzo", "Mfano wa mafunzo unasisitiza ushauri, ushiriki wa vitendo katika utafiti, uandishi wa kisayansi, ubora wa data, na maswali ya utafiti yanayohusiana na mahitaji ya ndani."]]
      },
      programs: { eyebrow: "Programu", title: "Programu zinazoongoza muungano", intro: "KEAAP na ZAMDAPP ni majukwaa makuu ya utafiti, pamoja na miradi, mipango ya mafunzo, vitengo, sehemu za patholojia, na machapisho. AMTRIP Zambia na TRMTRIP/TAMTRP Tanzania zinaonyeshwa kama mipango ya mafunzo ya kikanda chini ya ZAMDAPP." },
      projects: {
        eyebrow: "Miradi",
        title: "Orodha ya Miradi ya Muungano",
        intro: "Orodha hii inaleta pamoja miradi ya kliniki, patholojia, maabara, epidemiolojia, biostatistiki, na mafunzo katika Zambia, Tanzania, na taasisi washirika za Marekani. Miradi imepangwa kwa programu, nchi, na mada ya utafiti ili kusaidia wageni kuelewa wigo wa kazi za muungano.",
        groups: {
          keaap: { title: "Miradi ya KEAAP", intro: "Utafiti kuhusu Kaposi sarcoma na KSHV kupitia jukwaa shirikishi la KEAAP." },
          zamdapp: { title: "Miradi ya ZAMDAPP", intro: "Utafiti unaoongozwa Zambia kuhusu saratani zinazohusiana na VVU, uchunguzi, patholojia, na matokeo ya saratani." },
          training: { title: "Miradi ya Mafunzo", intro: "Shughuli za utafiti za watafiti, wanafunzi, na washiriki wa mafunzo kupitia AMTRIP na TRMTRIP/TAMTRP." },
          pathology: { title: "Patholojia na Utafiti wa Uchunguzi", intro: "Patholojia, kuimarisha uchunguzi, OSSN, POT, na uwezo wa utafiti wa tishu." },
          data: { title: "Kitengo cha Usimamizi wa Data na Biostatistiki", intro: "Usimamizi wa data, biostatistiki, ulinganishaji wa data, ripoti, na msaada wa utafiti katika programu zote." }
        }
      },
      sites: { eyebrow: "Maeneo", title: "Nchi na taasisi shirikishi", intro: "Shughuli za muungano zimepangwa Zambia, Tanzania, na taasisi washirika za Marekani." },
      facilities: {
        eyebrow: "Miundombinu",
        title: "Maabara, Patholojia, Biorepository, na Mifumo ya Data",
        intro: "Muungano hutumia miundombinu ya kliniki, maabara, patholojia, biorepository, autopsy, data, na mafunzo katika Zambia, Tanzania, na taasisi washirika za Marekani.",
        typesTitle: "Aina za miundombinu",
        servicesTitle: "Huduma na uwezo"
      },
      training: { eyebrow: "Watafiti & Mafunzo", title: "Watafiti na Mafunzo", intro: "Watafiti, wanafunzi, wahudumu wa kliniki, wanasayansi wa maabara, wataalamu wa patholojia, na timu za data hushiriki katika ushauri, warsha, mafunzo ya shahada, na utafiti wa miradi." },
      organization: { eyebrow: "Muundo", title: "Muundo wa Muungano", intro: "Muundo wa muungano unaunganisha wachunguzi wakuu, timu za miradi, uongozi wa vitengo, bodi ya ushauri.", directoryTitle: "Orodha ya Muundo", directoryIntro: "Orodha ya vikundi vya uongozi, ushauri, vitengo, na miradi vinavyoonyeshwa katika chati ya muundo." },
      publications: { eyebrow: "Machapisho", title: "Hifadhidata ya machapisho", intro: "Tafuta na chuja matokeo ya kisayansi kwa programu, mwaka, mada, na nchi. Nukuu zinajumuisha maelezo ya DOI, PMID, na PMCID." },
      news: { eyebrow: "Habari", title: "Habari na Taarifa", intro: "Taarifa kuhusu warsha za mafunzo, mafanikio ya watafiti, machapisho, mawasilisho ya mikutano, ushirikiano mpya, na hatua za programu." },
      contact: { eyebrow: "Mawasiliano", title: "Wasiliana na muungano", intro: "Huduma ya mawasiliano mtandaoni haipatikani kwa sasa.", formTitle: "Swali kuhusu programu", consent: "Ninakubali kuwasiliana nami kuhusu swali hili.", success: "Asante. Timu ya muungano itapitia swali lako." },
      "data-core": { eyebrow: "Kitengo", title: "Kitengo cha Usimamizi wa Data na Biostatistiki", intro: "Kitengo hiki kinaunga mkono utafiti wa ubora kupitia ujenzi wa hifadhidata, mifumo ya REDCap, udhibiti wa ubora wa data, uchambuzi wa takwimu, ripoti zinazoweza kurudiwa, ufuatiliaji wa utafiti, na msaada wa machapisho na ruzuku.", note: "Kitengo hiki kinaunga mkono mtiririko wa tafiti, ulinganishaji wa data, mipango ya uchambuzi, na ripoti katika programu za muungano." },
      pathology: { eyebrow: "Patholojia / POT", title: "Patholojia na Utafiti wa Uchunguzi", intro: "Sehemu ya patholojia inaunga mkono kuimarisha uchunguzi na utafiti wa saratani zinazohusiana na VVU na maambukizi, ikijumuisha mapitio ya patholojia, utafiti wa tishu, uainishaji wa uchunguzi, na utafiti wa translational.", biobankTitle: "Uwezo wa Biobank na Utafiti wa Tishu", biobankText: "Muungano unaimarisha mifumo ya kimaadili na yenye ubora ya utafiti wa tishu inayosaidia patholojia, uchunguzi, viral oncology, na utafiti wa saratani." }
    },
    footer: {
      quickLinks: "Viungo vya haraka",
      programs: "Programu"
    }
  }
};

// Shared investigator metadata. Add verified ORCID IDs or https://orcid.org/ URLs here.
const INVESTIGATOR_PROFILES = {
  "alick-bwanga": {
    "name": "Alick Bwanga",
    "displayName": "Alick Bwanga, MBChB, MMed, FACS, FCS(ECSA), FZCMS",
    "professionalTitle": "Consultant General Surgeon, Lecturer and Researcher",
    "affiliation": "University Teaching Hospitals / University of Zambia",
    "country": "Zambia",
    "orcid": "0000-0002-4831-1022",
    "image": "assets/img/alick-bwanga-portrait.webp",
    "qualifications": "MBChB, MMed (General Surgery), FACS, FCS(ECSA), FZCMS",
    "biography": "Dr. Alick Bwanga is a consultant general surgeon based at University Teaching Hospital in Lusaka and an academic in the Department of Surgery at the University of Zambia. His clinical work includes complex general surgical care, and he has experience in undergraduate surgical education, postgraduate research supervision and surgical leadership. He is pursuing a PhD in General Surgery and undertook a doctoral research fellowship at the Louisiana Cancer Research Center, LSU Health Sciences Center, New Orleans, from January 2024 to July 2025, focusing on the tumour microenvironment. His CV identifies him as President of the Zambia Association of General Surgeons and a fellow of the American College of Surgeons and the College of Surgeons of East, Central and Southern Africa.",
    "interests": [
      "Surgical oncology",
      "Tumour microenvironment",
      "Translational cancer research",
      "General and gastrointestinal surgery",
      "Surgical education and mentorship"
    ],
    "additionalGroups": [
      "Clinical and surgical research",
      "AMTRIP",
      "AMTRIP Current Fellows"
    ],
    "projectRoles": [
      {
        "role": "Current Fellow",
        "program": "AMTRIP",
        "href": "training.html?program=AMTRIP#fellows-directory"
      }
    ],
    "publicationSource": "Selected journal articles verified against published bibliographic records.",
    "publications": [
      {
        "title": "Clinical Outcomes of Patients with Gangrenous Sigmoid Volvulus After Resection and Primary Anastomosis or Hartmann’s Procedure at the University Teaching, Adult Hospital in Lusaka, Zambia",
        "authors": "Mwamba CC, Zulu R, Michelo F, Bwanga A.",
        "journal": "East and Central African Journal of Surgery",
        "year": 2026,
        "volume": "31",
        "issue": "2",
        "type": "Journal article",
        "url": "https://doi.org/10.4314/ecajs.v31i2.5"
      },
      {
        "title": "Choosing the Path: Insights Into Zambian Medical Students' Specialty Selections",
        "authors": "Musa G, Chilawa S, Bwanga A, Mwela BM, Chikoya L, Chaurasia B.",
        "journal": "Health Science Reports",
        "year": 2025,
        "volume": "8",
        "issue": "2",
        "pages": "e70463",
        "type": "Journal article",
        "url": "https://doi.org/10.1002/hsr2.70463"
      },
      {
        "title": "Massive facial keloid precipitated by chronic suppuration and mechanical skin traction: A case report",
        "authors": "Banda CH, Ngalamika O, Zuze VM, Bwanga A, Mumba C.",
        "journal": "Skin Health and Disease",
        "year": 2024,
        "volume": "4",
        "issue": "4",
        "pages": "e387",
        "type": "Journal article",
        "url": "https://doi.org/10.1002/ski2.387"
      },
      {
        "title": "Applications of Electrospun Drug-Eluting Nanofibers in Wound Healing: Current and Future Perspectives",
        "authors": "Akombaetwa N, Bwanga A, Makoni PA, Witika BA.",
        "journal": "Polymers",
        "year": 2022,
        "volume": "14",
        "issue": "14",
        "pages": "2931",
        "type": "Journal article",
        "url": "https://doi.org/10.3390/polym14142931"
      },
      {
        "title": "Predictors of musculoskeletal manifestations in paediatric patients presenting with sickle cell disease at a tertiary teaching hospital in Lusaka, Zambia",
        "authors": "Musowoya RM, Kaonga P, Bwanga A, Chunda-Lyoka C, Lavy C, Munthali J.",
        "journal": "Bone & Joint Open",
        "year": 2020,
        "type": "Journal article",
        "url": "https://doi.org/10.1302/2633-1462.16.BJO-2020-0013.R1"
      }
    ]
  },
  "danielle-shea": {
    "name": "Danielle Shea",
    "professionalTitle": "Laboratory Manager",
    "projectRoles": [
      {
        "role": "Laboratory Manager",
        "program": "U.S. Research & Laboratory Team",
        "href": "country-united-states.html#us-research-team"
      }
    ],
    "affiliation": "LSU Health New Orleans",
    "country": "United States",
    "image": "assets/img/danielle-shea-portrait.webp",
    "additionalGroups": [
      "Laboratory and Research Operations"
    ],
    "displayName": "Danielle Shea"
  },
  "jane-musumali-musonda": {
    "name": "Jane Musumali-Musonda",
    "affiliation": "University Teaching Hospitals, Department of Pathology and Microbiology",
    "country": "Zambia",
    "orcid": "0000-0002-2248-0776",
    "image": "assets/img/jane-musumali.webp",
    "professionalTitle": "Clinical Pathology Specialist and Senior Biomedical Scientist",
    "qualifications": "PhD candidate (Cellular and Molecular Pathology), University of Zambia; MSc (Clinical Pathology), University of Zambia; BSc (Biomedical Sciences), University of Zambia; Diploma (Biomedical Sciences), Evelyn Hone College",
    "biography": "Jane Musumali-Musonda is a clinical pathology specialist, senior biomedical scientist and research scholar at University Teaching Hospitals in Lusaka, Zambia. She has experience in histopathology, cytology, molecular pathology, laboratory quality management and biomedical science mentorship. She leads tissue processing, immunohistochemistry, tissue block storage and shipping in support of OSSN, POT and KEAAP Project 3 at the Kaposi Sarcoma Clinic. Her research interests encompass HIV tissue reservoirs, oncogenic viruses, cancer and diagnostic innovations.",
    "interests": [
      "HIV reservoirs and cure strategies",
      "Oncogenic viruses and cancer",
      "Diagnostic innovations in pathology",
      "Biobanking",
      "Quality improvement and patient safety"
    ],
    "projectRoles": [
      {
        "role": "Biomedical Scientist in Charge — tissue processing, immunohistochemistry, tissue block storage and shipping",
        "program": "OSSN Pathology and Diagnostic Research",
        "href": "project-ossn-pathology.html"
      },
      {
        "role": "Biomedical Scientist in Charge — tissue processing, immunohistochemistry, tissue block storage and shipping",
        "program": "POT / Pathology Research",
        "href": "project-pot-pathology.html"
      },
      {
        "role": "Biomedical Scientist in Charge — tissue processing, immunohistochemistry, tissue block storage and shipping",
        "program": "KEAAP Project 3: KSHV Reservoirs",
        "href": "project-keaap-kshv-reservoirs.html"
      },
      {
        "role": "Laboratory base",
        "program": "Kaposi Sarcoma Clinic, Zambia",
        "href": "project-keaap-kshv-reservoirs.html#zambia-ks-clinic"
      },
      {
        "role": "Alumni Fellow",
        "program": "AMTRIP",
        "href": "training.html?program=AMTRIP#fellows-directory"
      }
    ],
    "additionalGroups": [
      "Pathology and laboratory research",
      "AMTRIP",
      "AMTRIP Alumni"
    ],
    "publicationSource": "Selected publications listed in the investigator-supplied CV.",
    "publications": [
      {
        "title": "The effects of HIV and oncogenic human papillomavirus on the tumor immune microenvironment of penile squamous cell carcinoma",
        "authors": "Mumba, C., Muhimbe, Z., Mapulanga, V., Kawimbe, M., Mutale, K., Hamasuku, A., Musumali, J., Mwale, N. K., and Ngalamika, O.",
        "year": "2024",
        "journal": "PLOS ONE",
        "volume": "19",
        "issue": "5",
        "pages": "e0300729",
        "type": "Journal article"
      },
      {
        "title": "Co-infection and Co-localization of Kaposi sarcoma-associated herpesvirus and Epstein-Barr virus in HIV-Associated Kaposi Sarcoma: A Case Report",
        "authors": "Julius P, Kang G, Siyumbwa S, Musumali J, Tso FY, Ngalamika O, Kaile T, Maate F, Moonga P, West JT, Angeletti P, Wood C",
        "year": "2023",
        "journal": "Frontiers in Cellular and Infection Microbiology",
        "volume": "13",
        "pages": "1270935",
        "type": "Journal article",
        "url": "https://doi.org/10.3389/fcimb.2023.1270935",
        "doi": "10.3389/fcimb.2023.1270935"
      },
      {
        "title": "Systematic post-mortem analysis of brain tissue from an HIV-1 subtype C viremic decedent revealed a paucity of infection and pathology",
        "authors": "Musumali J, Julius P, Siyumbwa SN, Yalcin D, Kang G, Munsaka S, West JT, Wood C",
        "year": "2022",
        "journal": "Journal of NeuroVirology",
        "volume": "28",
        "issue": "4",
        "pages": "527–536",
        "type": "Journal article",
        "url": "https://doi.org/10.1007/s13365-022-01099-8",
        "doi": "10.1007/s13365-022-01099-8"
      }
    ],
    "displayName": "Jane Musumali-Musonda, MSc, BSc"
  },
  "watson-zulu": {
    "name": "Watson Zulu",
    "professionalTitle": "Medical Statistician, Epidemiologist and Data Manager",
    "additionalGroups": [
      "AMTRIP",
      "AMTRIP Alumni"
    ],
    "projectRoles": [
      {
        "role": "Alumni Fellow",
        "program": "AMTRIP",
        "href": "training.html?program=AMTRIP#fellows-directory"
      }
    ],
    "affiliation": "Cancer Diseases Hospital, Lusaka",
    "country": "Zambia",
    "orcid": "0000-0002-1907-6625",
    "image": "assets/img/watson-zulu-portrait.webp",
    "qualifications": "MSc (Medical Statistics), University of Zambia (2022–2024); Bachelor of Education (Mathematics), Mukuba University (2013–2016)",
    "biography": "Watson Zulu is a medical statistician, epidemiologist and Data Manager at Cancer Diseases Hospital in Lusaka, Zambia. An AMTRIP Alumni Fellow and Co-Principal Investigator of the CHE pilot project, he holds an MSc in Medical Statistics from the University of Zambia and a Bachelor of Education in Mathematics from Mukuba University. His work includes oncology research data management, REDCap database development, data quality assurance, statistical modelling and the analysis of clinical and public health data. He has experience supporting multidisciplinary cancer research, scientific writing, and retrospective and prospective studies.",
    "interests": [
      "Cancer epidemiology",
      "Hepatitis B and infectious disease epidemiology",
      "Biostatistics and health outcomes research",
      "Survival analysis and disease progression modelling",
      "Clinical and research data management"
    ],
    "publicationSource": "Selected publications verified against journal and bibliographic records; author lists follow published records.",
    "publications": [
      {
        "title": "The impact of HIV and antiretroviral therapy on cervical cancer burden in Zambia: a modelling study",
        "authors": "John Andoh, Herbert Kapesa, Susan Citonje Msadabwe, Albert Manasyan, Paul Kamfwa, Watson Zulu, Cliff Kerr, Matthias Egger, Eliane Rohner, Robyn Stuart, and Cari van Schalkwyk",
        "journal": "Scientific Reports",
        "year": "2026",
        "volume": "16",
        "pages": "32260",
        "type": "Journal article",
        "url": "https://doi.org/10.1038/s41598-026-67046-3"
      },
      {
        "title": "Changes in cervical cancer stage at diagnosis in Zambia over 15 years",
        "authors": "Rongyi Wu, Mulele Kalima, Susan Msadabwe, Catherine Mwaba, Fred Ng’uni, Zulu Watson, Paul Kamfwa, Simoonga Chonga, Kennedy Lishimpi, Batya Elul, and Amr S. Soliman",
        "journal": "Cancer Causes & Control",
        "year": "2026",
        "volume": "37",
        "issue": "4",
        "pages": "65",
        "type": "Journal article",
        "url": "https://doi.org/10.1007/s10552-025-02111-2"
      },
      {
        "title": "The use a virtual interactive system to enhance gynecologic oncology multi-disciplinary care in Zambia",
        "authors": "Katerina Pattee, Susan Msadabwe, Krista Pfaendler, Songwe Mupeta, Emily Lishimpi, Wila Zambezi, Charity Sinkala, Mercy Chipampe, Mutinta Nteeni, Sydney Jere, Mukatimui Kalima-Munalula, Paul Kamfwa, Mulindi Mwanahamuntu, Groesbeck Parham, Watson Zulu, Bernadette Njala, and Dorothy Lombe",
        "journal": "Journal of Cancer Policy",
        "year": "2021",
        "volume": "29",
        "pages": "100298",
        "type": "Journal article",
        "url": "https://doi.org/10.1016/j.jcpo.2021.100298"
      }
    ],
    "displayName": "Watson Zulu, MSc, BEd"
  },
  "michael-paraskevas": {
    "name": "Michael Paraskevas",
    "country": "Zambia",
    "orcid": "0009-0009-4548-8074",
    "image": "assets/img/michael-paraskevas.webp",
    "professionalTitle": "MSc Researcher, Clinical Pathology",
    "displayName": "Michael Paraskevas"
  },
  "charles-wood": {
    "name": "Charles Wood",
    "displayName": "Charles Wood, PhD",
    "affiliation": "LSU Health New Orleans",
    "country": "United States",
    "orcid": "",
    "image": "assets/img/charles-wood-portrait.webp",
    "professionalTitle": "Consortium Principal Investigator",
    "qualifications": "PhD (Microbiology), Columbia University",
    "biography": "Charles Wood is Professor of Interdisciplinary Oncology at LSU Health New Orleans and leads research into HIV and Kaposi sarcoma-associated herpesvirus (KSHV). He serves as a principal investigator of the consortium.",
    "interests": [
      "HIV and KSHV transmission and pathogenesis",
      "Viral oncology and Kaposi sarcoma",
      "International research partnerships and research training"
    ],
    "projectRoles": [
      {
        "role": "Principal Investigator",
        "program": "KEAAP",
        "href": "keaap.html"
      },
      {
        "role": "Wood Lab",
        "program": "LSU Health New Orleans",
        "href": "https://medschool.lsuhsc.edu/interdisciplinary_oncology/labs/wood_lab.aspx"
      }
    ],
    "publications": [
      {
        "title": "Humoral response against Epstein-Barr virus follows a strain-specific and HIV-driven pattern",
        "authors": "Eymard ED, Yalcin D, Ngalamika O, Lidenge SJ, West JT, Wood C",
        "journal": "J Virol",
        "year": 2026,
        "volume": "100",
        "issue": "11",
        "pages": "e01043-26",
        "type": "Journal article",
        "url": "https://doi.org/10.1128/jvi.01043-26"
      },
      {
        "title": "Knowledge and practice gaps despite favourable attitudes towards Kaposi sarcoma among people living with HIV in Tanzania",
        "authors": "Ernesti Zakayo, Lugina Emanuel, Mwita Chacha J, Tupa Felister, Noah Herriethsiah S, Ngowi John R, Wood Charles, Mwaiselage Julius, Lidenge Salum J",
        "journal": "ecancer",
        "year": 2026,
        "volume": "20",
        "pages": "2232",
        "type": "Journal article",
        "url": "https://doi.org/10.3332/ecancer.2026.2232"
      },
      {
        "title": "Adequacy of Visual Inspection with Acetic Acid (VIA) in Comparison to Pap Smear for Cervical Cancer Screening in Urban and Rural Settings of Tanzania",
        "authors": "Kahesa C, Gonzalez D, Samwel K, Loy D, Klein C, Shotwell A, Ricaurte M, Mwaiselage J, Kweyamba BB, Munema A, Angeletti MK, Godwin K, Brown E, Haynatzki G, Minhas V, West JT, Wood C, Angeletti PC",
        "journal": "Cancers (Basel)",
        "year": 2026,
        "volume": "18",
        "issue": "17",
        "pages": "2811",
        "type": "Journal article",
        "url": "https://doi.org/10.3390/cancers18172811"
      },
      {
        "title": "Primary nasopharyngeal Kaposi's sarcoma without cutaneous manifestations: a case report",
        "authors": "Lugina EL, Ernesti ZM, Nundu EL, Mlole AT, Tupa F, StanleyNoah H, Mwita CJ, Mosha IJ, Iddy S, Kahesa CA, Ngalamika O, Wood C, Mwaiselage JD, Lidenge SJ",
        "journal": "J Med Case Rep",
        "year": 2026,
        "volume": "20",
        "issue": "1",
        "pages": "404",
        "type": "Case report",
        "url": "https://doi.org/10.1186/s13256-026-06190-w"
      },
      {
        "title": "Overall survival and associated factors among patients with pulmonary Kaposi's sarcoma in sub-Saharan Africa",
        "authors": "Lidenge SJ, Noah HS, Zakayo EM, Tupa FM, Lugina EL, Ngowi JR, Abeid SK, Iramu R, Ngalamika O, Mwita CJ, Wood C, Mwaiselage J",
        "journal": "PLOS Glob Public Health",
        "year": 2026,
        "volume": "6",
        "issue": "6",
        "pages": "e0006741",
        "type": "Journal article",
        "url": "https://doi.org/10.1371/journal.pgph.0006741"
      }
    ],
    "publicationSource": "Selected publications verified against journal and bibliographic records; author lists may be abbreviated."
  },
  "owen-ngalamika": {
    "name": "Owen Ngalamika",
    "displayName": "Owen Ngalamika, MBBS, MMed",
    "affiliation": "University of Zambia School of Medicine / University Teaching Hospitals",
    "country": "Zambia",
    "orcid": "0000-0002-0648-4128",
    "image": "",
    "professionalTitle": "Consultant Dermatologist and Senior Lecturer",
    "qualifications": "MBBS, MMed",
    "biography": "Dr. Owen Ngalamika is a clinician-scientist, consultant dermatologist and senior lecturer affiliated with the University of Zambia and University Teaching Hospitals. His research encompasses HIV-associated malignancies, tumour immunology, viral oncology and clinical treatment outcomes in sub-Saharan Africa. He serves as a Multiple Principal Investigator for KEAAP and as Principal Investigator for the Kaposi Sarcoma and HIV Treatment Outcomes research programme. He is also an AMTRIP alumni fellow. His work integrates clinical and molecular research to investigate determinants of disease progression, treatment response and recurrence, with particular emphasis on HIV-associated Kaposi sarcoma and other virus-associated malignancies.",
    "interests": [
      "HIV-associated malignancies",
      "Kaposi sarcoma",
      "KSHV / HHV-8",
      "Tumour immunology",
      "HIV and cancer treatment outcomes",
      "HPV-associated cancers",
      "Dermatology"
    ],
    "projectRoles": [
      {
        "role": "Multiple Principal Investigator (MPI)",
        "program": "KEAAP",
        "href": "keaap.html"
      },
      {
        "role": "Principal Investigator (PI)",
        "program": "Kaposi Sarcoma and HIV Treatment Outcomes Research",
        "href": "project-zamdapp-ks-art.html"
      },
      {
        "role": "Alumni Fellow",
        "program": "AMTRIP",
        "href": "training.html?program=AMTRIP#fellows-directory"
      }
    ],
    "additionalGroups": [
      "Kaposi Sarcoma and HIV Treatment Outcomes Research",
      "AMTRIP Alumni"
    ],
    "publicationSource": "Selected publications verified against journal and bibliographic records; author lists may be abbreviated.",
    "publications": [
      {
        "title": "Humoral response against Epstein-Barr virus follows a strain-specific and HIV-driven pattern",
        "authors": "Eymard ED, Yalcin D, Ngalamika O, Lidenge SJ, West JT, Wood C",
        "journal": "J Virol",
        "year": 2026,
        "volume": "100",
        "issue": "11",
        "pages": "e01043-26",
        "type": "Journal article",
        "url": "https://doi.org/10.1128/jvi.01043-26"
      },
      {
        "title": "Primary nasopharyngeal Kaposi's sarcoma without cutaneous manifestations: a case report",
        "authors": "Lugina EL, Ernesti ZM, Nundu EL, Mlole AT, Tupa F, StanleyNoah H, Mwita CJ, Mosha IJ, Iddy S, Kahesa CA, Ngalamika O, Wood C, Mwaiselage JD, Lidenge SJ",
        "journal": "J Med Case Rep",
        "year": 2026,
        "volume": "20",
        "issue": "1",
        "pages": "404",
        "type": "Case report",
        "url": "https://doi.org/10.1186/s13256-026-06190-w"
      },
      {
        "title": "Overall survival and associated factors among patients with pulmonary Kaposi's sarcoma in sub-Saharan Africa",
        "authors": "Lidenge SJ, Noah HS, Zakayo EM, Tupa FM, Lugina EL, Ngowi JR, Abeid SK, Iramu R, Ngalamika O, Mwita CJ, Wood C, Mwaiselage J",
        "journal": "PLOS Glob Public Health",
        "year": 2026,
        "volume": "6",
        "issue": "6",
        "pages": "e0006741",
        "type": "Journal article",
        "url": "https://doi.org/10.1371/journal.pgph.0006741"
      },
      {
        "title": "The effects of HIV and oncogenic human papillomavirus on the tumor immune microenvironment of penile squamous cell carcinoma",
        "authors": "Mumba C, Muhimbe Z, Mapulanga V, Kawimbe M, Mutale K, Hamasuku A, Musumali J, Mwale NK, Ngalamika O",
        "journal": "PLOS ONE",
        "year": "2024",
        "volume": "19",
        "issue": "5",
        "pages": "e0300729",
        "type": "Journal article",
        "url": "https://doi.org/10.1371/journal.pone.0300729"
      },
      {
        "title": "SARS-CoV-2-Specific T Cell Immunity in HIV-Associated Kaposi Sarcoma Patients in Zambia",
        "authors": "Ngalamika O, Mukasine MC, Kamanzi P, Kawimbe M, Mujajati A, Tso FY, Lidenge SJ, Mumba C",
        "journal": "Journal of Immunology Research",
        "year": "2022",
        "volume": "2022",
        "issue": "",
        "pages": "2114285",
        "type": "Journal article",
        "url": "https://doi.org/10.1155/2022/2114285"
      },
      {
        "title": "Viral and immunological markers of HIV-associated Kaposi sarcoma recurrence",
        "authors": "Ngalamika O, Mukasine MC, Kawimbe M, Vally F",
        "journal": "PLOS ONE",
        "year": "2021",
        "volume": "16",
        "issue": "7",
        "pages": "e0254177",
        "type": "Journal article",
        "url": "https://doi.org/10.1371/journal.pone.0254177"
      },
      {
        "title": "Outcome markers of ART-treated HIV+ patients with early stage Kaposi’s sarcoma",
        "authors": "Ngalamika O, Tso FY, Lidenge S, Munsaka S, Shea D, Wood C, West J",
        "journal": "PLOS ONE",
        "year": "2020",
        "volume": "15",
        "issue": "7",
        "pages": "e0235865",
        "type": "Journal article",
        "url": "https://doi.org/10.1371/journal.pone.0235865",
        "doi": "10.1371/journal.pone.0235865"
      }
    ]
  },
  "julius-mwaiselage": {
    "name": "Julius Mwaiselage",
    "displayName": "Julius Mwaiselage",
    "affiliation": "Ocean Road Cancer Institute",
    "country": "Tanzania",
    "orcid": "",
    "image": "",
    "publications": [
      {
        "title": "Knowledge and practice gaps despite favourable attitudes towards Kaposi sarcoma among people living with HIV in Tanzania",
        "authors": "Ernesti Zakayo, Lugina Emanuel, Mwita Chacha J, Tupa Felister, Noah Herriethsiah S, Ngowi John R, Wood Charles, Mwaiselage Julius, Lidenge Salum J",
        "journal": "ecancer",
        "year": 2026,
        "volume": "20",
        "pages": "2232",
        "type": "Journal article",
        "url": "https://doi.org/10.3332/ecancer.2026.2232"
      },
      {
        "title": "Adequacy of Visual Inspection with Acetic Acid (VIA) in Comparison to Pap Smear for Cervical Cancer Screening in Urban and Rural Settings of Tanzania",
        "authors": "Kahesa C, Gonzalez D, Samwel K, Loy D, Klein C, Shotwell A, Ricaurte M, Mwaiselage J, Kweyamba BB, Munema A, Angeletti MK, Godwin K, Brown E, Haynatzki G, Minhas V, West JT, Wood C, Angeletti PC",
        "journal": "Cancers (Basel)",
        "year": 2026,
        "volume": "18",
        "issue": "17",
        "pages": "2811",
        "type": "Journal article",
        "url": "https://doi.org/10.3390/cancers18172811"
      },
      {
        "title": "Primary nasopharyngeal Kaposi's sarcoma without cutaneous manifestations: a case report",
        "authors": "Lugina EL, Ernesti ZM, Nundu EL, Mlole AT, Tupa F, StanleyNoah H, Mwita CJ, Mosha IJ, Iddy S, Kahesa CA, Ngalamika O, Wood C, Mwaiselage JD, Lidenge SJ",
        "journal": "J Med Case Rep",
        "year": 2026,
        "volume": "20",
        "issue": "1",
        "pages": "404",
        "type": "Case report",
        "url": "https://doi.org/10.1186/s13256-026-06190-w"
      },
      {
        "title": "Overall survival and associated factors among patients with pulmonary Kaposi's sarcoma in sub-Saharan Africa",
        "authors": "Lidenge SJ, Noah HS, Zakayo EM, Tupa FM, Lugina EL, Ngowi JR, Abeid SK, Iramu R, Ngalamika O, Mwita CJ, Wood C, Mwaiselage J",
        "journal": "PLOS Glob Public Health",
        "year": 2026,
        "volume": "6",
        "issue": "6",
        "pages": "e0006741",
        "type": "Journal article",
        "url": "https://doi.org/10.1371/journal.pgph.0006741"
      }
    ],
    "publicationSource": "Selected publications verified against journal and bibliographic records; author lists may be abbreviated."
  },
  "salum-lidenge": {
    "name": "Salum Lidenge",
    "displayName": "Salum Lidenge",
    "affiliation": "Ocean Road Cancer Institute, Dar es Salaam, Tanzania",
    "country": "Tanzania",
    "orcid": "",
    "image": "",
    "publications": [
      {
        "title": "Humoral response against Epstein-Barr virus follows a strain-specific and HIV-driven pattern",
        "authors": "Eymard ED, Yalcin D, Ngalamika O, Lidenge SJ, West JT, Wood C",
        "journal": "J Virol",
        "year": 2026,
        "volume": "100",
        "issue": "11",
        "pages": "e01043-26",
        "type": "Journal article",
        "url": "https://doi.org/10.1128/jvi.01043-26"
      },
      {
        "title": "Knowledge and practice gaps despite favourable attitudes towards Kaposi sarcoma among people living with HIV in Tanzania",
        "authors": "Ernesti Zakayo, Lugina Emanuel, Mwita Chacha J, Tupa Felister, Noah Herriethsiah S, Ngowi John R, Wood Charles, Mwaiselage Julius, Lidenge Salum J",
        "journal": "ecancer",
        "year": 2026,
        "volume": "20",
        "pages": "2232",
        "type": "Journal article",
        "url": "https://doi.org/10.3332/ecancer.2026.2232"
      },
      {
        "title": "Primary nasopharyngeal Kaposi's sarcoma without cutaneous manifestations: a case report",
        "authors": "Lugina EL, Ernesti ZM, Nundu EL, Mlole AT, Tupa F, StanleyNoah H, Mwita CJ, Mosha IJ, Iddy S, Kahesa CA, Ngalamika O, Wood C, Mwaiselage JD, Lidenge SJ",
        "journal": "J Med Case Rep",
        "year": 2026,
        "volume": "20",
        "issue": "1",
        "pages": "404",
        "type": "Case report",
        "url": "https://doi.org/10.1186/s13256-026-06190-w"
      },
      {
        "title": "Overall survival and associated factors among patients with pulmonary Kaposi's sarcoma in sub-Saharan Africa",
        "authors": "Lidenge SJ, Noah HS, Zakayo EM, Tupa FM, Lugina EL, Ngowi JR, Abeid SK, Iramu R, Ngalamika O, Mwita CJ, Wood C, Mwaiselage J",
        "journal": "PLOS Glob Public Health",
        "year": 2026,
        "volume": "6",
        "issue": "6",
        "pages": "e0006741",
        "type": "Journal article",
        "url": "https://doi.org/10.1371/journal.pgph.0006741"
      }
    ],
    "publicationSource": "Selected publications verified against journal and bibliographic records; author lists may be abbreviated."
  },
  "irwin-kabinje": {
    "name": "Irwin Kabinje",
    "displayName": "Irwin Kabinje Mawani, BSc",
    "affiliation": "University Teaching Hospitals / Cancer Diseases Hospital (UTH/CDH)",
    "country": "Zambia",
    "orcid": "0009-0007-5563-0981",
    "image": "assets/img/irwin-kabinje-mawani.webp",
    "professionalTitle": "Study Coordinator, KEAAP Program",
    "qualifications": "BSc in Public Health, University of Lusaka (2020)",
    "biography": "Irwin Kabinje Mawani is a public health professional and Study Coordinator for the KEAAP Program at UTH/CDH in Zambia, a role he has held since October 2023. He coordinates multi-country research studies, supervises data collection and reporting, supports ethical clearance processes, manages study logistics and budgets, and trains research staff. His previous experience includes health promotion, community health programmes, disease prevention, COVID-19 surveillance and outbreak response. He has training in Good Clinical Practice, human subjects protection, monitoring and evaluation, and biostatistics.",
    "interests": [
      "Research coordination and study implementation",
      "Monitoring and evaluation",
      "Public health data analysis (SPSS, Stata and SmartCare)",
      "Research ethics and regulatory compliance",
      "Health promotion and disease prevention",
      "Stakeholder engagement and community mobilisation"
    ],
    "publications": [
      {
        "authors": "Mawani, I.K. et al.",
        "title": "Assessment of Non-Communicable Diseases Awareness Among Pupils with Hearing Impairment at Munali High School in Lusaka, Zambia",
        "journal": "",
        "year": "",
        "type": "Research output listed in CV (bibliographic details unverified)",
        "url": "https://www.researchgate.net/publication/341741491_Assessment_of_Non_Communicable_Diseases_Awareness_Among_Pupils_with_hearing_impairment_at_Munali_High_School_in_Lusaka_Zambia"
      }
    ]
  },
  "augusto-ochoa": {
    "name": "Augusto Ochoa",
    "displayName": "Augusto Ochoa, MD",
    "affiliation": "LSU-LCMC Cancer Center, LSU Health New Orleans",
    "country": "United States",
    "orcid": "",
    "image": "assets/img/augusto-ochoa-board.jpg"
  },
  "mary-mayige": {
    "name": "Mary Mayige",
    "displayName": "Mary Mayige, MBChB, MPH, PhD",
    "affiliation": "Tanzania National Institute for Medical Research",
    "country": "Tanzania",
    "orcid": "",
    "image": "assets/img/mary-mayige-board.jpg"
  },
  "andrea-pembe": {
    "name": "Andrea Pembe",
    "displayName": "Andrea Pembe, MD, MMed, PhD",
    "affiliation": "Muhimbili University of Health and Allied Sciences (MUHAS)",
    "country": "Tanzania",
    "orcid": "",
    "image": "assets/img/andrea-pembe-board.jpg"
  },
  "khamza-maunda": {
    "name": "Khamza Maunda",
    "displayName": "Khamza Maunda",
    "affiliation": "Ocean Road Cancer Institute (ORCI)",
    "country": "Tanzania",
    "orcid": "",
    "image": "assets/img/khamza-maunda-board.png"
  },
  "nicolas-mwale": {
    "name": "Nicholas Mwale",
    "displayName": "Nicholas Mwale",
    "affiliation": "Assistant Dean (Postgraduates), University of Zambia School of Medicine",
    "country": "Zambia",
    "orcid": "",
    "image": "assets/img/nicolas-mwale-board.jpg"
  },
  "victoria-seewaldt": {
    "name": "Victoria Seewaldt",
    "displayName": "Victoria Seewaldt, MD",
    "affiliation": "Department of Population Sciences, City of Hope",
    "country": "United States",
    "orcid": "",
    "image": "assets/img/victoria-seewaldt-board.jpg"
  },
  "william-bertrand": {
    "name": "William Bertrand",
    "displayName": "William Bertrand, PhD",
    "affiliation": "School of Public Health, Tulane University",
    "country": "United States",
    "orcid": "",
    "image": "assets/img/william-bertrand-board.jpg"
  },
  "aaron-mujajati": {
    "name": "Aaron Mujajati",
    "displayName": "Aaron Mujajati",
    "affiliation": "Consultant Internal Medicine Physician, University of Zambia School of Medicine",
    "country": "Zambia",
    "orcid": "",
    "image": "assets/img/aaron-mujajati-board.webp"
  },
  "john-west": {
    "name": "John West",
    "displayName": "John West, PhD",
    "affiliation": "LSU Health New Orleans",
    "country": "United States",
    "orcid": "",
    "image": "",
    "publications": [
      {
        "title": "Humoral response against Epstein-Barr virus follows a strain-specific and HIV-driven pattern",
        "authors": "Eymard ED, Yalcin D, Ngalamika O, Lidenge SJ, West JT, Wood C",
        "journal": "J Virol",
        "year": 2026,
        "volume": "100",
        "issue": "11",
        "pages": "e01043-26",
        "type": "Journal article",
        "url": "https://doi.org/10.1128/jvi.01043-26"
      },
      {
        "title": "Adequacy of Visual Inspection with Acetic Acid (VIA) in Comparison to Pap Smear for Cervical Cancer Screening in Urban and Rural Settings of Tanzania",
        "authors": "Kahesa C, Gonzalez D, Samwel K, Loy D, Klein C, Shotwell A, Ricaurte M, Mwaiselage J, Kweyamba BB, Munema A, Angeletti MK, Godwin K, Brown E, Haynatzki G, Minhas V, West JT, Wood C, Angeletti PC",
        "journal": "Cancers (Basel)",
        "year": 2026,
        "volume": "18",
        "issue": "17",
        "pages": "2811",
        "type": "Journal article",
        "url": "https://doi.org/10.3390/cancers18172811"
      }
    ],
    "publicationSource": "Selected publications verified against journal and bibliographic records; author lists may be abbreviated."
  },
  "catherine-chunda-liyoka": {
    "name": "Catherine Chunda-Liyoka",
    "displayName": "Catherine Chunda-Liyoka",
    "affiliation": "University Teaching Hospitals",
    "country": "Zambia",
    "orcid": "",
    "image": ""
  },
  "john-ngowi": {
    "name": "John Ngowi",
    "displayName": "John Ngowi",
    "affiliation": "Ocean Road Cancer Institute",
    "country": "Tanzania",
    "orcid": "",
    "image": "",
    "publications": [
      {
        "title": "Knowledge and practice gaps despite favourable attitudes towards Kaposi sarcoma among people living with HIV in Tanzania",
        "authors": "Ernesti Zakayo, Lugina Emanuel, Mwita Chacha J, Tupa Felister, Noah Herriethsiah S, Ngowi John R, Wood Charles, Mwaiselage Julius, Lidenge Salum J",
        "journal": "ecancer",
        "year": 2026,
        "volume": "20",
        "pages": "2232",
        "type": "Journal article",
        "url": "https://doi.org/10.3332/ecancer.2026.2232"
      },
      {
        "title": "Overall survival and associated factors among patients with pulmonary Kaposi's sarcoma in sub-Saharan Africa",
        "authors": "Lidenge SJ, Noah HS, Zakayo EM, Tupa FM, Lugina EL, Ngowi JR, Abeid SK, Iramu R, Ngalamika O, Mwita CJ, Wood C, Mwaiselage J",
        "journal": "PLOS Glob Public Health",
        "year": 2026,
        "volume": "6",
        "issue": "6",
        "pages": "e0006741",
        "type": "Journal article",
        "url": "https://doi.org/10.1371/journal.pgph.0006741"
      }
    ],
    "publicationSource": "Selected publications verified against journal and bibliographic records; author lists may be abbreviated."
  },
  "tekeda-ferguson": {
    "name": "Tekeda Ferguson",
    "displayName": "Tekeda Ferguson, MPH, MSPH, PhD",
    "affiliation": "LSU Health New Orleans",
    "country": "United States",
    "orcid": "",
    "image": ""
  },
  "stepfanie-siyumbwa": {
    "name": "Stepfanie Siyumbwa",
    "affiliation": "University Teaching Hospitals",
    "country": "Zambia",
    "orcid": "0000-0003-2726-1748",
    "image": "assets/img/stepfanie-siyumbwa.webp",
    "displayName": "Stepfanie Namatama Siyumbwa, MPH, MASc, BSc",
    "professionalTitle": "Biostatistician and Co-Director, Data Management and Integration Core",
    "qualifications": "Master of Public Health (concentration in Biostatistics), Master of Applied Science (Research), BSc (Biotechnology)",
    "biography": "Stepfanie Namatama Siyumbwa is a biostatistician and global health researcher serving as Co-Director of the KEAAP Data Management and Integration Core in Zambia. She holds a Master of Public Health with a concentration in Biostatistics from the University of Nebraska Medical Center and a Master of Applied Science by Research from UCSI University. Her research focuses on HIV-associated malignancies, cancer epidemiology and health disparities in sub-Saharan Africa. She is committed to reproducible research and transparent analytical workflows. Her future research direction includes responsible applications of artificial intelligence in health. She combines expertise in quantitative methods, clinical research, digital pathology and research data infrastructure. As a Fogarty AMTRIP fellow, she is committed to research capacity strengthening, mentorship and evidence-based cancer care.",
    "interests": [
      "Artificial intelligence in health (emerging research direction)",
      "Research reproducibility and transparent analytical workflows",
      "HIV-associated cancer epidemiology",
      "Social determinants of cancer risk and outcomes",
      "Implementation science and integrated HIV–cancer care",
      "Digital pathology and research informatics",
      "Biostatistics and research data management",
      "Global health and research capacity strengthening"
    ],
    "publications": [
      {
        "authors": "Lidenge SJ, Rukoijo S, Mbezi M, Kibanga WA, Tarimo QG, Ngowi JR, Siyumbwa SN, Mlole AT, Munema A, Kweyamba BB, Kessy G, Noah H, Ernesti Z, Mwaiselage J, West JT, Wood C, Tso FY",
        "title": "Absence of tissue evidence for Kaposi sarcoma-associated herpesvirus in osteosarcomna from a KSHV-endemic African setting",
        "journal": "Infectious Agents and Cancer",
        "year": "2026",
        "volume": "",
        "issue": "",
        "pages": "",
        "type": "Journal article — advance online publication",
        "url": "https://doi.org/10.1186/s13027-026-00821-z",
        "doi": "10.1186/s13027-026-00821-z"
      },
      {
        "authors": "Kibanga W, Lai CY, Julius P, Kang G, Siyumbwa SN, Himwaze C, Mucheleng’anga LA, West JT, Wood C, Tso FY",
        "title": "Presence of Kaposi Sarcoma–Associated Herpesvirus Tissue Reservoirs in Seronegative Postmortem Cases From Zambia",
        "journal": "The Journal of Infectious Diseases",
        "year": "2026",
        "volume": "",
        "issue": "",
        "pages": "jiag560",
        "type": "Journal article — advance online publication",
        "url": "https://doi.org/10.1093/infdis/jiag560",
        "doi": "10.1093/infdis/jiag560"
      },
      {
        "authors": "Siyumbwa, Stepfanie N; Julius, Peter; Nkhata, Tabitha; Chilyabanyama, Obvious N; Mengist, Abraham; Haynatzki, Gleb; Wood, Charles",
        "title": "Ocular Surface Squamous Neoplasia (OSSN) Risk Factors in Lusaka, Zambia: The Role of HIV and Socioeconomic Status",
        "journal": "",
        "year": "2025",
        "volume": "",
        "issue": "",
        "pages": "",
        "type": "Research output (publication status unconfirmed)"
      },
      {
        "authors": "Kugel K, Julius P, Siyumbwa SN, Maate F, Moonga P, Kang G, Kaile T, West JT, Wood C, Fernando SC, Angeletti PC",
        "title": "Abstract C013: Uncovering bacterial taxa associated with ocular surface squamous neoplasia (OSSN) through 16s rRNA gene sequencing",
        "journal": "Cancer Epidemiology, Biomarkers & Prevention",
        "year": "2025",
        "volume": "34",
        "issue": "9 Suppl",
        "pages": "C013",
        "type": "Published conference abstract",
        "url": "https://doi.org/10.1158/1538-7755.disp25-c013",
        "doi": "10.1158/1538-7755.disp25-c013"
      },
      {
        "authors": "Morapelo, Amogelang; Julius, Peter D; Munachonga, Elijah M; Siyumbwa, Stepfanie N; Moonga, Phyllis",
        "title": "Accuracy of diagnosing early ocular surface squamous neoplasia using methylene blue in Zambia",
        "journal": "African Vision and Eye Health",
        "year": "2024",
        "volume": "83",
        "issue": "1",
        "pages": "897",
        "type": "Journal article"
      },
      {
        "authors": "Kibanga, Wema; Julius, Peter; Siyumbwa, Stepfanie",
        "title": "Impact of HIV-1 Infection on Kaposi Sarcoma-Associated Herpesvirus Tissue and Cellular Reservoirs: A Postmortem Study",
        "journal": "",
        "year": "2024",
        "volume": "",
        "issue": "",
        "pages": "",
        "type": "Research output (publication status unconfirmed)"
      },
      {
        "authors": "Balachandran, Abbirami; Choi, Sy Bing; Beata, Morak-Młodawska; Małgorzata, Jeleń; Froemming, Gabriele RA; Lavilla Jr, Charlie A; Billacura, Merell P; Siyumbwa, Stepfanie N; Okechukwu, Patrick N",
        "title": "Antioxidant, wound healing potential and in silico assessment of naringin, eicosane and octacosane",
        "journal": "Molecules",
        "year": "2023",
        "volume": "28",
        "issue": "3",
        "pages": "1043",
        "type": "Journal article"
      },
      {
        "authors": "Balachandran, Abbirami; Siyumbwa, Stepfanie N; Froemming, Gabriele RA; Beata, Morak-Młodawska; Małgorzata, Jeleń; Lavilla Jr, Charlie A; Billacura, Merell P; Okechukwu, Patrick N",
        "title": "In vitro antioxidant and fibroblast migration activities of fractions eluded from dichloromethane leaf extract of Marantodes pumilum",
        "journal": "Life",
        "year": "2023",
        "volume": "13",
        "issue": "6",
        "pages": "1409",
        "type": "Journal article"
      },
      {
        "authors": "Julius, Peter; Siyumbwa, Stepfanie N; Maate, Fred; Moonga, Phyllis; Kang, Guobin; Kaile, Trevor; West, John T; Wood, Charles; Angeletti, Peter C",
        "title": "Yes-associated protein-1 overexpression in ocular surface squamous neoplasia; a potential diagnostic marker and therapeutic target",
        "journal": "Frontiers in Oncology",
        "year": "2023",
        "volume": "13",
        "issue": "",
        "pages": "1213426",
        "type": "Journal article"
      },
      {
        "authors": "Julius P, Kang G, Siyumbwa S, Musumali J, Tso FY, Ngalamika O, Kaile T, Maate F, Moonga P, West JT, Angeletti P, Wood C",
        "title": "Co-infection and Co-localization of Kaposi sarcoma-associated herpesvirus and Epstein-Barr virus in HIV-Associated Kaposi Sarcoma: A Case Report",
        "journal": "Frontiers in Cellular and Infection Microbiology",
        "year": "2023",
        "volume": "13",
        "issue": "",
        "pages": "1270935",
        "type": "Journal article",
        "url": "https://doi.org/10.3389/fcimb.2023.1270935",
        "doi": "10.3389/fcimb.2023.1270935"
      },
      {
        "authors": "Musumali J, Julius P, Siyumbwa SN, Yalcin D, Kang G, Munsaka S, West JT, Wood C",
        "title": "Systematic post-mortem analysis of brain tissue from an HIV-1 subtype C viremic decedent revealed a paucity of infection and pathology",
        "journal": "Journal of neurovirology",
        "year": "2022",
        "volume": "28",
        "issue": "4",
        "pages": "527-536",
        "type": "Journal article",
        "url": "https://doi.org/10.1007/s13365-022-01099-8",
        "doi": "10.1007/s13365-022-01099-8"
      },
      {
        "authors": "Julius P, Siyumbwa SN, Moonga P, Maate F, Kaile T, Haynatski G, Minhas V, Snow J, Peterson K, Gihozo P, Streeter S, Kaur S, Evans A, Gonzalez D, Samwel K, Kang G, West JT, Wood C, Angeletti PC",
        "title": "Epstein-Barr Virus, But Not Human Papillomavirus, Is Associated With Preinvasive and Invasive Ocular Surface Squamous Neoplasias in Zambian Patients",
        "journal": "Frontiers in oncology",
        "year": "2022",
        "volume": "12",
        "issue": "",
        "pages": "864066",
        "type": "Journal article",
        "url": "https://doi.org/10.3389/fonc.2022.864066",
        "doi": "10.3389/fonc.2022.864066"
      },
      {
        "authors": "Maate, Fred; Julius, Peter; Siyumbwa, Stepfanie; Pinder, Leeya; Kaile, Trevor; Mwanahamuntu, Mulindi; Parham, Groesbeck",
        "title": "High-risk human papillomavirus-associated vulvar neoplasia among women living with human immunodeficiency virus in Zambia",
        "journal": "African Journal of Laboratory Medicine",
        "year": "2022",
        "volume": "11",
        "issue": "1",
        "pages": "1563",
        "type": "Journal article"
      },
      {
        "authors": "Shilika, Edgar P; Mwale, Maurice; Siyumbwa, Stepfanie N; Julius, Peter",
        "title": "Kristen rat sarcoma viral oncogene mutations in colorectal carcinomas at the university teaching hospital in Lusaka, Zambia",
        "journal": "Medical Journal of Zambia",
        "year": "2022",
        "volume": "49",
        "issue": "2",
        "pages": "128-137",
        "type": "Journal article"
      },
      {
        "authors": "Julius, Peter; Siyumbwa, Stepfanie N; Moonga, Phyllis; Maate, Fred; Kaile, Trevor; Kang, Guobin; West, John T; Wood, Charles; Angeletti, Peter C",
        "title": "Clinical and pathologic presentation of primary ocular surface tumors among Zambians",
        "journal": "Ocular oncology and pathology",
        "year": "2021",
        "volume": "7",
        "issue": "2",
        "pages": "108-120",
        "type": "Journal article"
      },
      {
        "authors": "Amadi, Beatrice; Zyambo, Kanekwa; Chandwe, Kanta; Besa, Ellen; Mulenga, Chola; Mwakamui, Simutanyi; Siyumbwa, Stepfanie; Croft, Sophie; Banda, Rose; Chipunza, Miyoba",
        "title": "Adaptation of the small intestine to microbial enteropathogens in Zambian children with stunting",
        "journal": "Nature Microbiology",
        "year": "2021",
        "volume": "6",
        "issue": "4",
        "pages": "445-454",
        "type": "Journal article"
      },
      {
        "authors": "Siyumbwa, Stepfanie; Ekeuku, Sophia; Amini, Farahnaz; Emerald, Naw; Sharma, Deepali; Okechukwu, Patrick",
        "title": "Wound healing and antibacterial activities of 2-Pentadecanone in streptozotocin-induced Type 2 diabetic rats.",
        "journal": "Pharmacognosy Magazine",
        "year": "2019",
        "volume": "15",
        "issue": "62",
        "pages": "71-71",
        "type": "Journal article"
      },
      {
        "authors": "Ogechi Ekeuku, Sophia; Nwabueze Okechukwu, Patrick; Akyirem Akowoah, Gabriel; Swee Sen, Teo; Namatama Siyumbwa, Stepfanie; Ruth Anisah Froemming, Gabriele",
        "title": "Plasma glucose lowering activity of palmatine and its effect on liver, kidney and antioxidant enzymes parameters in STZ induced diabetic rat model",
        "journal": "Current Bioactive Compounds",
        "year": "2015",
        "volume": "11",
        "issue": "4",
        "pages": "256-263",
        "type": "Journal article"
      },
      {
        "authors": "Okechukwu, Patrick; Siyumbwa, Stepfanie; Nomishan, Ngizan",
        "title": "In vivo Anti‐ulcer and Antioxidant Enzyme Effect of Partially Purified Leaf Extract from Labisia Pumila in Indomethacin‐Induced Ulcer Animal Model (LB585)",
        "journal": "The FASEB Journal",
        "year": "2014",
        "volume": "28",
        "issue": "",
        "pages": "LB585",
        "type": "Conference abstract"
      }
    ]
  },
  "chacha-mwita": {
    "name": "Chacha Mwita",
    "displayName": "Chacha Mwita",
    "affiliation": "Ocean Road Cancer Institute",
    "country": "Tanzania",
    "orcid": "",
    "image": "",
    "publications": [
      {
        "title": "Knowledge and practice gaps despite favourable attitudes towards Kaposi sarcoma among people living with HIV in Tanzania",
        "authors": "Ernesti Zakayo, Lugina Emanuel, Mwita Chacha J, Tupa Felister, Noah Herriethsiah S, Ngowi John R, Wood Charles, Mwaiselage Julius, Lidenge Salum J",
        "journal": "ecancer",
        "year": 2026,
        "volume": "20",
        "pages": "2232",
        "type": "Journal article",
        "url": "https://doi.org/10.3332/ecancer.2026.2232"
      },
      {
        "title": "Primary nasopharyngeal Kaposi's sarcoma without cutaneous manifestations: a case report",
        "authors": "Lugina EL, Ernesti ZM, Nundu EL, Mlole AT, Tupa F, StanleyNoah H, Mwita CJ, Mosha IJ, Iddy S, Kahesa CA, Ngalamika O, Wood C, Mwaiselage JD, Lidenge SJ",
        "journal": "J Med Case Rep",
        "year": 2026,
        "volume": "20",
        "issue": "1",
        "pages": "404",
        "type": "Case report",
        "url": "https://doi.org/10.1186/s13256-026-06190-w"
      },
      {
        "title": "Overall survival and associated factors among patients with pulmonary Kaposi's sarcoma in sub-Saharan Africa",
        "authors": "Lidenge SJ, Noah HS, Zakayo EM, Tupa FM, Lugina EL, Ngowi JR, Abeid SK, Iramu R, Ngalamika O, Mwita CJ, Wood C, Mwaiselage J",
        "journal": "PLOS Glob Public Health",
        "year": 2026,
        "volume": "6",
        "issue": "6",
        "pages": "e0006741",
        "type": "Journal article",
        "url": "https://doi.org/10.1371/journal.pgph.0006741"
      }
    ],
    "publicationSource": "Selected publications verified against journal and bibliographic records; author lists may be abbreviated."
  },
  "chipepo-kankasa": {
    "name": "Chipepo Kankasa",
    "displayName": "Chipepo Kankasa",
    "affiliation": "University Teaching Hospitals",
    "country": "Zambia",
    "orcid": "",
    "image": ""
  },
  "susan-msadabwe": {
    "name": "Susan Msadabwe",
    "displayName": "Susan Msadabwe",
    "affiliation": "Cancer Diseases Hospital",
    "country": "Zambia",
    "orcid": "",
    "image": ""
  },
  "mike-hagensee": {
    "name": "Mike Hagensee",
    "displayName": "Mike Hagensee, MD, PhD",
    "affiliation": "LSU Health New Orleans",
    "country": "United States",
    "orcid": "",
    "image": ""
  },
  "peter-julius": {
    "name": "Peter Julius",
    "displayName": "Peter Julius, BScHB, MBChB, MMed",
    "affiliation": "University of Zambia School of Medicine / University Teaching Hospitals",
    "country": "Zambia",
    "orcid": "0000-0002-7187-6101",
    "image": "",
    "professionalTitle": "Pathologist, Head of Department and Lecturer",
    "qualifications": "BScHB, MBChB, MMed (Pathology), University of Zambia",
    "biography": "Dr. Peter Julius is a pathologist and researcher at the University of Zambia School of Medicine, where he is listed as Head of the Department of Pathology and Microbiology and Lecturer. His research focuses on cancer pathology, infection-associated malignancies and molecular diagnostics, including ocular surface squamous neoplasia (OSSN), tumour biomarkers and tissue-based HIV research. He serves as Co-Principal Investigator for KEAAP Project 3: KSHV Reservoirs and as Principal Investigator for the POT and OSSN research projects. He is also an AMTRIP alumnus. His work brings together histopathology, immunohistochemistry and molecular research to improve the characterization of infection-associated cancers and strengthen diagnostic research in Zambia.",
    "interests": [
      "Anatomical and molecular pathology",
      "Ocular surface squamous neoplasia (OSSN)",
      "HIV-associated and infection-associated malignancies",
      "Tumour biomarkers and immunohistochemistry",
      "HIV and KSHV tissue reservoirs",
      "Diagnostic pathology"
    ],
    "projectRoles": [
      {
        "role": "Co-Principal Investigator (Co-PI)",
        "program": "KEAAP Project 3: KSHV Reservoirs",
        "href": "project-keaap-kshv-reservoirs.html"
      },
      {
        "role": "Principal Investigator (PI)",
        "program": "POT / Pathology Research",
        "href": "project-pot-pathology.html"
      },
      {
        "role": "Principal Investigator (PI)",
        "program": "OSSN Pathology and Diagnostic Research",
        "href": "project-ossn-pathology.html"
      },
      {
        "role": "Alumni Fellow",
        "program": "AMTRIP",
        "href": "training.html?program=AMTRIP#fellows-directory"
      }
    ],
    "additionalGroups": [
      "POT / Pathology Research",
      "OSSN Pathology and Diagnostic Research",
      "AMTRIP Alumni"
    ],
    "publicationSource": "Selected publications verified against PubMed. Author lists may be abbreviated.",
    "publications": [
      {
        "title": "Yes-associated protein-1 overexpression in ocular surface squamous neoplasia; a potential diagnostic marker and therapeutic target",
        "authors": "Julius P, Siyumbwa SN, Maate F, Moonga P, Kang G, Kaile T, West JT, Wood C, Angeletti PC",
        "journal": "Frontiers in Oncology",
        "year": "2023",
        "volume": "13",
        "issue": "",
        "pages": "1213426",
        "type": "Journal article",
        "url": "https://doi.org/10.3389/fonc.2023.1213426"
      },
      {
        "title": "Epstein-Barr Virus, But Not Human Papillomavirus, Is Associated With Preinvasive and Invasive Ocular Surface Squamous Neoplasias in Zambian Patients",
        "authors": "Julius P, Siyumbwa SN, Moonga P, Maate F, Kaile T, Haynatski G, Minhas V, Snow J, Peterson K, Gihozo P, Streeter S, Kaur S, Evans A, Gonzalez D, Samwel K, Kang G, West JT, Wood C, Angeletti PC",
        "journal": "Frontiers in Oncology",
        "year": "2022",
        "volume": "12",
        "issue": "",
        "pages": "864066",
        "type": "Journal article",
        "url": "https://doi.org/10.3389/fonc.2022.864066",
        "doi": "10.3389/fonc.2022.864066"
      },
      {
        "title": "Clinical and Pathologic Presentation of Primary Ocular Surface Tumors among Zambians",
        "authors": "Julius P, Siyumbwa SN, Moonga P, Maate F, Kaile T, Kang G, West JT, Wood C, Angeletti PC",
        "journal": "Ocular Oncology and Pathology",
        "year": "2021",
        "volume": "7",
        "issue": "2",
        "pages": "108–120",
        "type": "Journal article",
        "url": "https://doi.org/10.1159/000511610"
      }
    ]
  },
  "for-yue-tso": {
    "name": "For Yue Tso",
    "displayName": "For Yue Tso, PhD",
    "affiliation": "LSU Health New Orleans",
    "country": "United States",
    "orcid": "",
    "image": ""
  },
  "angela-mlole": {
    "name": "Angela Mlole",
    "displayName": "Angela Mlole",
    "affiliation": "Ocean Road Cancer Institute",
    "country": "Tanzania",
    "orcid": "",
    "image": "",
    "publications": [
      {
        "title": "Primary nasopharyngeal Kaposi's sarcoma without cutaneous manifestations: a case report",
        "authors": "Lugina EL, Ernesti ZM, Nundu EL, Mlole AT, Tupa F, StanleyNoah H, Mwita CJ, Mosha IJ, Iddy S, Kahesa CA, Ngalamika O, Wood C, Mwaiselage JD, Lidenge SJ",
        "journal": "J Med Case Rep",
        "year": 2026,
        "volume": "20",
        "issue": "1",
        "pages": "404",
        "type": "Case report",
        "url": "https://doi.org/10.1186/s13256-026-06190-w"
      }
    ],
    "publicationSource": "Selected publications verified against journal and bibliographic records; author lists may be abbreviated."
  }
};

// Confirmed public fellow profiles only. See README for schema.
SITE_DATA.fellowDirectory = [
  {
    "name": "Dr. Alick Bwanga",
    "program": "AMTRIP",
    "country": "Zambia",
    "affiliation": "University Teaching Hospitals / University of Zambia",
    "status": "Current fellow",
    "cohort": "",
    "orcid": "0000-0002-4831-1022",
    "image": "assets/img/alick-bwanga-portrait.webp",
    "approved": true,
    "photoApproved": true,
    "qualifications": "MBChB, MMed (General Surgery), FACS, FCS(ECSA), FZCMS",
    "interests": "Surgical oncology; Tumour microenvironment; Translational cancer research; General and gastrointestinal surgery; Surgical education and mentorship"
  },
  {
    "name": "Dr. Owen Ngalamika",
    "program": "AMTRIP",
    "country": "Zambia",
    "affiliation": "University of Zambia School of Medicine / University Teaching Hospitals",
    "status": "Alumni",
    "cohort": "",
    "orcid": "0000-0002-0648-4128",
    "image": "",
    "approved": true,
    "photoApproved": false,
    "interests": "HIV-associated malignancies; Kaposi sarcoma; KSHV / HHV-8; Tumour immunology; HIV and cancer treatment outcomes; HPV-associated cancers; Dermatology"
  },
  {
    "name": "Dr. Peter Julius",
    "program": "AMTRIP",
    "country": "Zambia",
    "affiliation": "University of Zambia School of Medicine / University Teaching Hospitals",
    "status": "Alumni",
    "cohort": "",
    "orcid": "0000-0002-7187-6101",
    "image": "",
    "approved": true,
    "photoApproved": false,
    "interests": "Anatomical and molecular pathology; Ocular surface squamous neoplasia (OSSN); HIV-associated and infection-associated malignancies; Tumour biomarkers and immunohistochemistry; HIV and KSHV tissue reservoirs; Diagnostic pathology"
  },
  {
    "name": "Dr. Cordelia Maria Himwaze",
    "displayName": "Cordelia Maria Himwaze, MMed",
    "program": "AMTRIP",
    "country": "Zambia",
    "affiliation": "Office of the State Forensic Pathologist, Lusaka",
    "status": "",
    "cohort": "",
    "orcid": "0000-0003-3989-0314",
    "image": "assets/img/cordelia-himwaze.jpg",
    "approved": true,
    "photoApproved": true,
    "qualifications": "Medical degree, Ryazan State Medical University; MMed in Pathology, University of Zambia; clinical fellowship training in forensic pathology, University of Toronto",
    "interests": "Forensic pathology; medicolegal autopsy research; HIV tissue reservoirs and viral genetics; infectious disease pathology; pathology education and training",
    "bio": "Dr. Cordelia Maria Himwaze is a forensic pathologist in Lusaka, Zambia, affiliated with the Office of the State Forensic Pathologist. Her work encompasses medicolegal autopsies, pathology education and research on infectious diseases, including HIV tissue reservoirs and post-mortem investigations. She contributes to forensic pathology training and research capacity strengthening in Zambia.",
    "publicationRecords": [
      {
        "year": "2025",
        "title": "Cellular Tropism and Viral Genetics in Appendix Tissue Reservoirs of Subtype C HIV-1–Infected Aviremic Persons",
        "authors": "Liu Z, Julius P, Yalcin D, Kang G, Himwaze CM, Mucheleng’anga LA, Del Valle L, West JT, Wood C",
        "journal": "The Journal of Infectious Diseases. 232(1):90–100",
        "doi": "10.1093/infdis/jiaf201"
      },
      {
        "year": "2024",
        "title": "Cannabis Use Associates With Reduced Proviral Burden and Inflammatory Cytokine in Tissues From Men With Clade C HIV-1 on Suppressive Antiretroviral Therapy",
        "authors": "Liu Z, Julius P, Himwaze CM, Mucheleng’anga LA, Chapple AG, West JT, Wood C",
        "journal": "The Journal of Infectious Diseases. 229(5):1306–1316",
        "doi": "10.1093/infdis/jiad575"
      },
      {
        "year": "2022",
        "title": "Cardiac cysticercosis and neurocysticercosis in sudden and unexpected community deaths in Lusaka, Zambia: a descriptive medico-legal post-mortem examination study",
        "authors": "Himwaze C, Mucheleng’anga LA, Telendiy V, Hamukale A, Tembo J, Kapata N, Ntoumi F, Zumla A",
        "journal": "International Journal of Infectious Diseases. 115",
        "doi": "10.1016/j.ijid.2021.11.042"
      },
      {
        "year": "2021",
        "title": "Forensic exhumations and autopsies in Zambia, Africa",
        "authors": "Mucheleng’anga L, Telendiy V, Simumba S, Himwaze C",
        "journal": "Forensic Science International: Reports. 4",
        "doi": "10.1016/j.fsir.2021.100229"
      },
      {
        "year": "2021",
        "title": "COVID-19 and Sudden Unexpected Community Deaths in Lusaka, Zambia, Africa - A Medico-Legal Whole-Body Autopsy Case Series",
        "authors": "Mucheleng’anga LA, Telendiy V, Hamukale A, Shibemba AL, Zumla A, Himwaze CM",
        "journal": "International Journal of Infectious Diseases. 109",
        "doi": "10.1016/j.ijid.2021.07.001"
      },
      {
        "year": "2021",
        "title": "“Medicolegal Masquerade” a ruptured brain arteriovenous malformation mimicking homicide: A case report",
        "authors": "Nyirenda A, Himwaze C, Mucheleng’anga L",
        "journal": "Forensic Science International: Reports. 3",
        "doi": "10.1016/j.fsir.2021.100186"
      },
      {
        "year": "2021",
        "title": "A case series of child suicides in Lusaka, Zambia",
        "authors": "Himwaze C, Mucheleng’anga L",
        "journal": "Forensic Science International: Reports. 3",
        "doi": "10.1016/j.fsir.2021.100191"
      },
      {
        "year": "2021",
        "title": "Post-mortem examination of Hospital Inpatient COVID-19 Deaths in Lusaka, Zambia - A Descriptive Whole-body Autopsy Series",
        "authors": "Himwaze CM, Telendiy V, Maate F, Mupeta S, Chitalu C, Chanda D, Julius P, Mumba C, Marimo C, Hamukale A, et al.",
        "journal": "International Journal of Infectious Diseases. 108",
        "doi": "10.1016/j.ijid.2021.06.013"
      },
      {
        "year": "2020",
        "title": "Prevalence of Human Immunodificency Virus, Hepatitis B, and Hepatitis C viral infections among forensic autopsy cases at the University Teaching Hospital in Lusaka, Zambia",
        "authors": "Himwaze C, Mucheleng’anga L, Siyumbwa SN, Kaile T, Julius P",
        "journal": "Forensic Science International: Reports. 2",
        "doi": "10.1016/j.fsir.2020.100133"
      },
      {
        "year": "2020",
        "title": "Homicides with marginal injuries, a case series in Zambia",
        "authors": "Mucheleng’anga L, Himwaze C",
        "journal": "Forensic Science International: Reports. 2",
        "doi": "10.1016/j.fsir.2020.100157"
      },
      {
        "year": "2020",
        "title": "The role of forensic pathology in the COVID-19 pandemic in Zambia",
        "authors": "Mucheleng’anga L, Himwaze C",
        "journal": "Forensic Science International: Reports. 2",
        "doi": "10.1016/j.fsir.2020.100147"
      }
    ]
  },
  {
    "name": "Simon Zulu",
    "program": "AMTRIP",
    "country": "Zambia",
    "affiliation": "",
    "status": "",
    "cohort": "",
    "orcid": "",
    "image": "assets/img/simon-zulu.jpg",
    "approved": true,
    "photoApproved": true,
    "bio": "",
    "publicationRecords": []
  },
  {
    "name": "Jane Musumali-Musonda",
    "program": "AMTRIP",
    "country": "Zambia",
    "affiliation": "University Teaching Hospitals, Department of Pathology and Microbiology",
    "status": "Alumni",
    "cohort": "",
    "orcid": "0000-0002-2248-0776",
    "image": "assets/img/jane-musumali.webp",
    "approved": true,
    "photoApproved": true
  },
  {
    "name": "Watson Zulu",
    "program": "AMTRIP",
    "country": "Zambia",
    "affiliation": "Cancer Diseases Hospital, Lusaka",
    "status": "Alumni",
    "cohort": "",
    "orcid": "0000-0002-1907-6625",
    "image": "assets/img/watson-zulu-portrait.webp",
    "approved": true,
    "photoApproved": true,
    "qualifications": "MSc (Medical Statistics), University of Zambia (2022–2024); Bachelor of Education (Mathematics), Mukuba University (2013–2016)",
    "interests": "Cancer epidemiology; Hepatitis B and infectious disease epidemiology; Biostatistics and health outcomes research; Survival analysis and disease progression modelling; Clinical and research data management"
  }
];

// Reuse the approved investigator profile for AMTRIP membership.
{
  const p = INVESTIGATOR_PROFILES["stepfanie-siyumbwa"];
  SITE_DATA.fellowDirectory.push({
    name: p.displayName, program: "AMTRIP", country: p.country,
    affiliation: p.affiliation, status: "", cohort: "", orcid: p.orcid,
    image: p.image, approved: true, photoApproved: true,
    qualifications: p.qualifications, interests: p.interests.join("; "),
    bio: p.biography, publicationRecords: p.publications.map(r => ({...r,
      journal: [r.journal, r.volume, r.issue ? "Issue " + r.issue : "", r.pages, r.type === "Journal article" ? "" : r.type].filter(Boolean).join("; ")
    }))
  });
}

// Public website policy text. Institutional approval required before launch.
const SITE_POLICIES = {
  "privacy": {
    "en": {
      "title": "Privacy Policy",
      "intro": "How this website handles personal information and how to contact us about privacy.",
      "sections": [
        [
          "Scope",
          "This notice concerns the public consortium website. It does not govern clinical care, research participant records, REDCap systems, biobanks or individual research studies. Those activities have their own arrangements and approvals."
        ],
        [
          "Information submitted through this site",
          "The online enquiry form is temporarily disabled. This website does not currently collect enquiry information through a form. Do not send HIV status, patient identifiers, medical records, research datasets, specimens or other confidential information through public website channels."
        ],
        [
          "Services and transfers",
          "The site is hosted on GitHub Pages; GitHub may process technical request information such as IP addresses and browser details, including outside your country. Its privacy notice provides further details. The website itself does not operate a patient database."
        ],
        [
          "Preferences and analytics",
          "When you select English or Kiswahili, the site remembers that choice only in your browser tab’s session storage. It does not set its own cookies or load advertising or analytics scripts. Fonts are served with the site. External websites have their own privacy practices. The language choice is cleared when the browser tab session ends."
        ],
        [
          "Access, retention and requests",
          "For information about earlier enquiries, access, retention, corrections or privacy concerns, use the relevant institution’s approved privacy process. Do not disclose confidential health or research information in an initial enquiry."
        ],
        [
          "Contact",
          "The website contact page indicates whether online enquiries are available. For a privacy concern, use the relevant institution’s approved privacy process."
        ]
      ]
    },
    "sw": {
      "title": "Sera ya faragha",
      "intro": "Jinsi tovuti hii inavyoshughulikia taarifa binafsi na namna ya kuwasiliana nasi kuhusu faragha.",
      "sections": [
        [
          "Wigo",
          "Taarifa hii inahusu tovuti ya umma ya muungano. Haihusu huduma za kliniki, kumbukumbu za washiriki wa utafiti, mifumo ya REDCap, hifadhi za sampuli au tafiti binafsi. Shughuli hizo zina taratibu na idhini zake."
        ],
        [
          "Taarifa zinazotumwa kupitia tovuti hii",
          "Fomu ya mawasiliano mtandaoni imezimwa kwa muda. Kwa sasa tovuti hii haikusanyi taarifa za maswali kupitia fomu. Usitume hali ya VVU, taarifa zinazomtambulisha mgonjwa, rekodi za matibabu, seti za data za utafiti, sampuli au taarifa nyingine za siri kupitia njia za mawasiliano za umma za tovuti."
        ],
        [
          "Huduma na uhamishaji wa taarifa",
          "Tovuti inahifadhiwa kwenye GitHub Pages; GitHub inaweza kuchakata taarifa za kiufundi kama anwani za IP na maelezo ya kivinjari, ikiwemo nje ya nchi yako. Sera yake ya faragha ina maelezo zaidi. Tovuti yenyewe haina kanzidata ya wagonjwa."
        ],
        [
          "Mapendeleo na takwimu za matumizi",
          "Unapochagua Kiingereza au Kiswahili, tovuti hukumbuka chaguo hilo katika hifadhi ya muda ya kichupo cha kivinjari pekee. Tovuti haiweki vidakuzi vyake wala kupakia misimbo ya matangazo au ufuatiliaji wa takwimu. Fonti hutolewa pamoja na tovuti. Tovuti za nje zina taratibu zao za faragha. Chaguo la lugha hufutwa kipindi cha kichupo cha kivinjari kinapoisha."
        ],
        [
          "Ufikiaji, uhifadhi na maombi",
          "Kwa taarifa kuhusu maswali ya awali, ufikiaji, uhifadhi, marekebisho au wasiwasi kuhusu faragha, tumia utaratibu ulioidhinishwa wa faragha wa taasisi husika. Usitoe taarifa za siri za afya au utafiti katika ombi la kwanza."
        ],
        [
          "Mawasiliano",
          "Ukurasa wa mawasiliano unaonyesha kama huduma ya maswali mtandaoni inapatikana. Kwa wasiwasi kuhusu faragha, tumia utaratibu ulioidhinishwa wa faragha wa taasisi husika."
        ]
      ]
    }
  },
  "terms": {
    "en": {
      "title": "Terms of Use",
      "intro": "Responsible use of the consortium's public research information.",
      "sections": [
        [
          "Public information",
          "The site presents research, training, institutional and publication information for general informational purposes. Information may change as projects and collaborations develop. Verify important details using the linked primary sources or through the relevant institution."
        ],
        [
          "Acceptable use",
          "Use the site lawfully. Do not attempt to disrupt the service, impersonate a consortium representative, gain unauthorized access, submit harmful or unsolicited material, or collect personal information for harassment or misuse."
        ],
        [
          "Research access",
          "The descriptions of studies, data cores and biobanks do not constitute permission to access data, samples or research participants. Access is subject to applicable ethical, regulatory and institutional approval and appropriate agreements."
        ],
        [
          "External links and content",
          "Links to journals, institutions and services are provided as references. Their content, access rules and privacy practices are determined by those providers."
        ],
        [
          "Reuse and questions",
          "See Copyright and Permissions for information about reuse. For corrections and suspected security issues, use the relevant institution’s approved contact process; do not send credentials or confidential material."
        ]
      ]
    },
    "sw": {
      "title": "Masharti ya matumizi",
      "intro": "Matumizi ya kuwajibika ya taarifa za umma za utafiti za muungano.",
      "sections": [
        [
          "Taarifa za umma",
          "Tovuti inatoa taarifa za utafiti, mafunzo, taasisi na machapisho kwa madhumuni ya taarifa za jumla. Taarifa zinaweza kubadilika kadri miradi na ushirikiano unavyoendelea. Hakiki taarifa muhimu kwa kutumia vyanzo vya msingi au taasisi husika."
        ],
        [
          "Matumizi yanayokubalika",
          "Tumia tovuti kwa mujibu wa sheria. Usijaribu kuvuruga huduma, kujifanya mwakilishi wa muungano, kupata ufikiaji usioidhinishwa, kutuma maudhui hatarishi au yasiyoombwa, au kukusanya taarifa binafsi kwa unyanyasaji au matumizi mabaya."
        ],
        [
          "Ufikiaji wa utafiti",
          "Maelezo ya tafiti, vitengo vya data na hifadhi za sampuli hayatoi ruhusa ya kupata data, sampuli au washiriki wa utafiti. Ufikiaji unategemea idhini za kimaadili, kisheria na kitaasisi pamoja na makubaliano husika."
        ],
        [
          "Viungo vya nje na maudhui",
          "Viungo vya majarida, taasisi na huduma vinatolewa kama marejeleo. Maudhui, masharti ya ufikiaji na taratibu za faragha huamuliwa na watoa huduma hao."
        ],
        [
          "Matumizi tena na maswali",
          "Tazama Hakimiliki na ruhusa kwa maelezo ya matumizi tena. Kwa marekebisho na matatizo yanayoshukiwa ya usalama, tumia njia iliyoidhinishwa ya mawasiliano ya taasisi husika; usitume taarifa za kuingia kwenye mifumo au nyenzo za siri."
        ]
      ]
    }
  },
  "research-disclaimer": {
    "en": {
      "title": "Research and Medical Disclaimer",
      "intro": "Distinguishing scientific information from individual medical advice.",
      "sections": [
        [
          "Research information",
          "The material on this website describes scientific research and training relating to HIV-associated cancers. It is intended to inform readers about the consortium and its work. It is not a clinical guideline or a substitute for an individualized assessment."
        ],
        [
          "Medical care",
          "This site does not provide diagnosis, treatment, emergency assistance or patient referrals. Discuss health concerns and treatment decisions with qualified healthcare professionals. For an emergency, seek local emergency medical care."
        ],
        [
          "Research participation and evidence",
          "Information about research projects does not establish eligibility for a study, promise clinical benefit or imply that a treatment is approved or effective. Scientific findings should be interpreted in the context of study design, evidence and limitations."
        ],
        [
          "Conceptual illustrations and artwork",
          "The digitally created artwork accompanying our research, publication highlights and historical features, including AI-generated illustrations, is intended for conceptual and editorial purposes. These illustrations are not clinical photographs, microscopy images, experimental results or evidence of scientific findings. For research methods, data and conclusions, refer to the original publications."
        ],
        [
          "Historical milestones",
          "The historical milestones and years of research collaboration presented on this website trace the documented history of the research partnership. They do not establish a formal founding date for the HACRC name."
        ],
        [
          "Data and specimens",
          "Use the appropriate institutional process for any request involving research data, biological samples or participant information. Never send these materials through public website channels."
        ]
      ]
    },
    "sw": {
      "title": "Kanusho la utafiti na matibabu",
      "intro": "Kutofautisha taarifa za kisayansi na ushauri wa matibabu kwa mtu binafsi.",
      "sections": [
        [
          "Taarifa za utafiti",
          "Maudhui ya tovuti hii yanaeleza utafiti wa kisayansi na mafunzo kuhusu saratani zinazohusiana na VVU. Lengo ni kuwafahamisha wasomaji kuhusu muungano na kazi zake. Si mwongozo wa kliniki wala mbadala wa tathmini ya mtu binafsi."
        ],
        [
          "Huduma za matibabu",
          "Tovuti hii haitoi uchunguzi wa ugonjwa, matibabu, msaada wa dharura au rufaa za wagonjwa. Jadili masuala ya afya na maamuzi ya matibabu na wataalamu wa afya wenye sifa. Katika dharura, tafuta huduma za matibabu za dharura katika eneo lako."
        ],
        [
          "Ushiriki wa utafiti na ushahidi",
          "Taarifa kuhusu miradi ya utafiti hazithibitishi ustahiki wa kushiriki, haziahidi manufaa ya kliniki wala kuashiria kuwa matibabu yameidhinishwa au yana ufanisi. Matokeo ya kisayansi yanapaswa kufasiriwa kwa kuzingatia muundo wa utafiti, ushahidi na mapungufu."
        ],
        [
          "Taswira na sanaa za kidhana",
          "Sanaa iliyoundwa kidijitali inayoambatana na utafiti, machapisho na historia yetu, ikiwemo taswira zinazotengenezwa kwa akili bandia (AI), ina madhumuni ya kidhana na uhariri. Taswira hizi si picha za kliniki, picha za hadubini, matokeo ya majaribio wala ushahidi wa matokeo ya kisayansi. Kwa mbinu za utafiti, data na hitimisho, rejelea machapisho asilia."
        ],
        [
          "Hatua muhimu za kihistoria",
          "Hatua muhimu za kihistoria na miaka ya ushirikiano wa utafiti iliyoonyeshwa kwenye tovuti hii inaeleza historia iliyothibitishwa ya ushirikiano wa utafiti. Haithibitishi tarehe rasmi ya kuanzishwa kwa jina HACRC."
        ],
        [
          "Data na sampuli",
          "Tumia utaratibu wa taasisi husika kwa ombi lolote linalohusu data za utafiti, sampuli za kibaolojia au taarifa za washiriki. Usitume nyenzo hizi kupitia njia za mawasiliano za umma za tovuti."
        ]
      ]
    }
  },
  "accessibility": {
    "en": {
      "title": "Accessibility Statement",
      "intro": "Our aim is to make consortium information available to as many people as possible.",
      "sections": [
        [
          "Our approach",
          "The website is designed with responsive layouts, labeled controls, text alternatives for informative images, keyboard access and English and Kiswahili content. Primary page content is also available without JavaScript."
        ],
        [
          "Accessibility target",
          "We aim to meet WCAG 2.2 Level AA. This is a target, not a certification or claim of complete conformance. Some linked third-party publications and services may have their own accessibility limitations."
        ],
        [
          "Feedback and alternative formats",
          "Online website enquiries are temporarily unavailable. For accessibility feedback or a request for an alternative format, use the relevant institution’s approved contact process. Identify the page or feature and, if helpful, the browser or assistive technology without including sensitive information."
        ]
      ]
    },
    "sw": {
      "title": "Taarifa ya ufikivu",
      "intro": "Lengo letu ni kufanya taarifa za muungano zipatikane kwa watu wengi iwezekanavyo.",
      "sections": [
        [
          "Mbinu yetu",
          "Tovuti imeundwa kwa mpangilio unaobadilika kulingana na kifaa, vidhibiti vyenye lebo, maelezo ya maandishi kwa picha zenye taarifa, matumizi ya kibodi na maudhui ya Kiingereza na Kiswahili. Maudhui makuu ya kurasa pia yanapatikana bila JavaScript."
        ],
        [
          "Lengo la ufikivu",
          "Tunalenga kufikia WCAG 2.2 kiwango AA. Hili ni lengo, si uthibitisho au dai la kufuata kikamilifu masharti yote. Baadhi ya machapisho na huduma za nje zinaweza kuwa na mapungufu yao ya ufikivu."
        ],
        [
          "Maoni na miundo mbadala",
          "Huduma ya mawasiliano ya tovuti mtandaoni haipatikani kwa sasa. Kwa maoni kuhusu ufikivu au ombi la muundo mbadala, tumia njia iliyoidhinishwa ya mawasiliano ya taasisi husika. Taja ukurasa au kipengele na, ikifaa, kivinjari au teknolojia saidizi bila kujumuisha taarifa nyeti."
        ]
      ]
    }
  },
  "copyright": {
    "en": {
      "title": "Copyright and Permissions",
      "intro": "Respecting the rights of contributors, institutions and publishers.",
      "sections": [
        [
          "Website content",
          "Rights in text, photographs, graphics, logos and other materials may belong to the consortium, participating institutions, individual contributors or third parties. Inclusion on the site is not a general license to reproduce or redistribute all materials."
        ],
        [
          "Research publications",
          "Publication rights and open-access licences are determined by the publisher or rights holder. Consult the linked article and its licence before reusing figures, tables or full text. Citation and linking to original publications are encouraged."
        ],
        [
          "Photographs, names and logos",
          "Photographs and institutional logos must not be reused in ways that imply consent, partnership or endorsement where none exists. Contact the relevant owner or rights holder for permission."
        ],
        [
          "Permission and correction requests",
          "For permission to reuse site material or to report a rights or attribution concern, use the relevant rights holder’s approved contact process. Identify the material and your intended use."
        ]
      ]
    },
    "sw": {
      "title": "Hakimiliki na ruhusa",
      "intro": "Kuheshimu haki za wachangiaji, taasisi na wachapishaji.",
      "sections": [
        [
          "Maudhui ya tovuti",
          "Haki za maandishi, picha, michoro, nembo na nyenzo nyingine zinaweza kuwa za muungano, taasisi zinazoshiriki, wachangiaji binafsi au wahusika wengine. Kuwekwa kwenye tovuti si leseni ya jumla ya kunakili au kusambaza tena nyenzo zote."
        ],
        [
          "Machapisho ya utafiti",
          "Haki za machapisho na leseni za ufikiaji wazi huamuliwa na mchapishaji au mwenye haki. Angalia makala husika na leseni yake kabla ya kutumia tena michoro, majedwali au maandishi kamili. Kunukuu na kuweka viungo vya machapisho asilia kunahimizwa."
        ],
        [
          "Picha, majina na nembo",
          "Picha na nembo za taasisi hazipaswi kutumika tena kwa namna inayoashiria ridhaa, ushirikiano au uungwaji mkono pasipo idhini husika. Wasiliana na mwenye haki kwa ruhusa."
        ],
        [
          "Maombi ya ruhusa na marekebisho",
          "Kwa ruhusa ya kutumia tena nyenzo za tovuti au kuwasilisha wasiwasi kuhusu haki au utambuzi wa chanzo, tumia njia iliyoidhinishwa ya mawasiliano ya mwenye haki. Taja nyenzo na matumizi yaliyokusudiwa."
        ]
      ]
    }
  }
};

// Confirmed project leadership, with no inferred reporting relationships.
SITE_DATA.projectLeadership = {
  "zamdapp-ks-art": [{name: "Owen Ngalamika", role: "Principal Investigator (PI)", affiliation: "UTH"}],
  "pot-pathology": [{name: "Peter Julius", role: "Principal Investigator (PI)", affiliation: "UTH"}],
  "ossn-pathology": [{name: "Peter Julius", role: "Principal Investigator (PI)", affiliation: "UTH"}]
};

// KEAAP pilot project directory: insert only public, verified and approved records.
// Every record has a unique lower-case hyphenated id, title, countries (Zambia and/or
// Tanzania), a confirmed research team and/or principal investigators, and approved: true. Optional fields: summary,
// aims (strings), institutions (strings), status, period, team and outputs (arrays).
// Each person: {name, role, affiliation, country, profileKey}; profileKey is optional
// and points to an existing INVESTIGATOR_PROFILES entry, not another biography.
// Each output: {title, type, year, authors, venue, status, doi, url}. Use public URLs
// and verified publication details. Do not include unpublished private information in this file.
// Published pilot studies; explicit approval is required for inclusion.
SITE_DATA.pilotPreview = false;
SITE_DATA.pilotProjects = [
  {
    "id": "seroreversion",
    "parentProjectId": "keaap-kshv-reservoirs",
    "page": "pilot-study-seroreversion.html",
    "title": "Seroreversion",
    "countries": [
      "Zambia",
      "Tanzania"
    ],
    "status": "Ongoing",
    "approved": true,
    "principalInvestigators": [],
    "team": [],
    "arms": [
      {
        "country": "Zambia",
        "principalInvestigators": [],
        "team": [
          {
            "name": "Michael Paraskevas",
            "profileKey": "michael-paraskevas",
            "role": "MSc researcher, Clinical Pathology"
          },
          {
            "name": "Dr. Peter Julius",
            "profileKey": "peter-julius",
            "role": "Supervisor"
          },
          {
            "name": "Professor Charles Wood",
            "profileKey": "charles-wood",
            "role": "Co-supervisor"
          }
        ]
      },
      {
        "country": "Tanzania",
        "principalInvestigators": [],
        "team": [],
        "summary": "Research team information is not yet listed."
      }
    ],
    "outputs": []
  },
  {
    "id": "che",
    "parentProgramId": "amtrip",
    "page": "pilot-study-che.html",
    "title": "CHE",
    "countries": [
      "Zambia"
    ],
    "status": "Publication stage",
    "approved": true,
    "principalInvestigators": [
      {
        "name": "Jane Musumali-Musonda",
        "profileKey": "jane-musumali-musonda",
        "role": "Co-Principal Investigator"
      },
      {
        "name": "Stepfanie Siyumbwa",
        "profileKey": "stepfanie-siyumbwa",
        "role": "Co-Principal Investigator"
      },
      {
        "name": "Watson Zulu",
        "profileKey": "watson-zulu",
        "role": "Co-Principal Investigator"
      }
    ],
    "team": [],
    "arms": [],
    "outputs": [],
    "subtitle": "Interrelationships between HIV-1 and Cancers as Observed at Cancer Disease Hospital (CDH), Lusaka, Zambia"
  }
];

SITE_DATA.projectLabRoles = {
  "keaap-kshv-reservoirs": [
    {
      "name": "Jane Musumali-Musonda",
      "profileKey": "jane-musumali-musonda",
      "role": "Biomedical Scientist in Charge — tissue processing, immunohistochemistry, tissue block storage and shipping",
      "affiliation": "Kaposi Sarcoma Clinic, Zambia"
    }
  ],
  "ossn-pathology": [
    {
      "name": "Jane Musumali-Musonda",
      "profileKey": "jane-musumali-musonda",
      "role": "Biomedical Scientist in Charge — tissue processing, immunohistochemistry, tissue block storage and shipping",
      "affiliation": "Kaposi Sarcoma Clinic, Zambia"
    }
  ],
  "pot-pathology": [
    {
      "name": "Jane Musumali-Musonda",
      "profileKey": "jane-musumali-musonda",
      "role": "Biomedical Scientist in Charge — tissue processing, immunohistochemistry, tissue block storage and shipping",
      "affiliation": "Kaposi Sarcoma Clinic, Zambia"
    }
  ]
};
