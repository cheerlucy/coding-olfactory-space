// News Data
const newsData = [
    {
        date: "2026-12-17",
        title: "Two Papers Accepted at CHI 2027!",
        description: "Congratulations to all our co-authors on both papers! <em>Sniffing Like a Pet</em> explores how pet robots can communicate through sniffing gestures. <em>ScentRemix</em> lets people reshape a scent by describing the changes they want.",
        credits: "Gang Yu is the first author of <em>Sniffing Like a Pet</em>. Chih-Hung Lee and Yu Zhang share first authorship of <em>ScentRemix</em>.",
        link: ""
    },
    {
        date: "2026-12-10",
        title: "Our Smello Demo Wins the DOS Best Demonstration Award",
        description: "At its 9th World Congress in Tokyo, the Digital Olfaction Society recognized our team’s work on “contextual olfactory intelligence.” We showed how <a href='#smello' class='text-teal-700 hover:underline'>Smello</a> uses an electronic nose and a language model to answer questions about household odors. Our PhD student <strong>Gang Yu</strong> accepted the award on behalf of the team.",
        image: "./images/news/smello-demo.jpg",
        imageAlt: "Smello, a tabletop robot with two blue eyes and an electronic nose",
        caption: "Still from our Smello demo video.",
        link: "https://digital-olfaction.com/news/dos-best-demonstration-award-2026/"
    },
    {
        date: "2026-11",
        title: "Two Papers with Hanyang University",
        description: "Congratulations to all our co-authors! <a href='#daily52' class='text-teal-700 hover:underline'>Daily52</a>, published at CIKM 2026, captures the scents of 52 everyday items in open air. <a href='#amazona' class='text-teal-700 hover:underline'>Amazona</a>, published at ICHEC 2026, lets people search for perfumes using a scent they already like.",
        link: ""
    },
    {
        date: "2026-10",
        title: "Smello Published in IEEE Transactions on Human-Machine Systems",
        description: "Congratulations to all our co-authors! Smello pairs an electronic nose with a language model so people can ask what they smell at home and follow up by voice.",
        link: "https://doi.org/10.1109/THMS.2026.3737205"
    },
    {
        date: "2026-09-21",
        title: "Our Olfactory Computing Research on CCTV-10",
        description: "CCTV-10’s <em>Innovation in Progress</em> visited Tsinghua’s Future Laboratory to see how our team uses a camera-like device to capture scents.",
        link: "https://tv.cctv.com/2026/09/21/VIDERbjfDX5UL5mYsCdIaVCd260921.shtml"
    },
    {
        date: "2026-05-17",
        title: "Three Papers at IEEE ISOEN 2026",
        description: "Congratulations to all our co-authors on three papers exploring how to recreate fruit scents, classify sauces using a model inspired by insect olfaction, and detect how odors spread.",
        link: "https://www.isoen2026.org/"
    },
    {
        date: "2025-09-19",
        title: "CHI Submission Complete",
        description: "CHI submission work for this year has been successfully completed. Best wishes to everyone for ideal review results :D",
        link: ""
    },
    {
        date: "2025-08-21",
        title: "Paper Accepted by EMNLP 2025",
        description: "Our exploratory work on artificial olfactory conversation systems has been accepted by EMNLP 2025 (Findings)!",
        link: ""
    },
    {
        date: "2025-08-10",
        title: "Featured on CCTV News Broadcast",
        description: "Our research on odor collection and data visualization was featured on CCTV News broadcast.",
        link: "https://mp.weixin.qq.com/s/KcFaqQgADb_ZxsodvpAJ7g"
    },
    {
        date: "2025-06-17",
        title: "LLM Demo Accepted by IJCAI 2025",
        description: "LLM Demo in collaboration with Xueyi has been accepted by IJCAI 2025 Demo Track.",
        link: "https://ijcai-preprints.s3.us-west-1.amazonaws.com/2025/DM57.pdf"
    }
];

// Research Projects Data with Images
const researchData = [
    {
        title: "Bio-inspired Olfactory Systems: Learning from Nature's Chemical Intelligence",
        summary: "We draw on insect olfactory circuits to help electronic noses distinguish similar smells, from one sauce to another. We also study how odors change as they travel through air or as food cooks in an oven.",
        description: "Olfactory systems in nature—whether insect antennae, mammalian nasal cavities, or aquatic chemoreceptors—demonstrate remarkable sensitivity, selectivity, and robustness under extreme constraints of size and energy consumption. I have long been fascinated by these biological olfactory mechanisms and seek to translate them into engineerable artificial systems. In this direction, I focus on drawing inspiration from the structure, perception strategies, and information encoding methods of biological olfaction to design novel biomimetic sensors and electronic nose systems. The research goes beyond simply creating 'more sensitive sensors'—it explores design paradigms closer to natural olfaction, such as distributed sensing, dynamic sampling, selective response, and system-level coordination, pushing artificial olfaction from 'sensor arrays' toward 'perception systems'.",
        image: "./images/research/bio-inspired.png",
        links: [
            { id: "isoen-sauce", label: "Insect-inspired classification" },
            { id: "isoen-context", label: "Odor context" },
            { id: "smart-oven", label: "Smart ovens" }
        ]
    },
    {
        title: "Olfaction-Enhanced Multisensory HCI: Design Tools for More",
        summary: "We build tools that let designers work with scent. BernO uses each breath to deliver spatial cues in VR, while PlayScent compares how 23 delivery conditions change the way a scent feels.",
        description: "In multisensory human-computer interaction, olfaction has long been neglected—not because it is unimportant, but because it is difficult to design, control, and reuse. Our core vision is to make olfaction a design material supported by tools, just like vision and sound. Around this goal, we continuously build and open-source olfactory interface design toolkits and platforms, focusing on design tools for more—for more users (people with different abilities and perceptual differences), for more scenarios (VR/AR, gaming, health, education, public spaces, etc.), and for more complexity (AI-driven, cross-modal alignment, dynamic and contextualized scents). We believe that only when olfaction is integrated into mature design toolchains can it truly enter the daily workflow of designers, developers, and researchers.",
        images: [
            "./images/research/hci-1.png",
            "./images/research/hci-2.png"
        ],
        links: [
            { id: "berno", label: "BernO" },
            { id: "playscent", label: "PlayScent" }
        ]
    },
    {
        title: "Embodied Olfaction & Multimodal Foundation Models: Adding Chemical Perception to Intelligent Agents",
        summary: "How can a machine tell us what it smells? Our work ranges from Smello, a home assistant that answers spoken questions about odors, to pet robots that communicate through sniffing gestures.",
        description: "I firmly believe that olfaction can bring a unique and irreplaceable dimension of chemical perception to embodied interaction systems and intelligent agents, filling the inherent blind spots of vision, hearing, and touch in the real world. This research direction focuses on how olfaction can be integrated into wearable devices, mixed reality systems, and robotic platforms, and further combined with multimodal foundation models. For example: wearable assistive olfactory systems that help humans perceive invisible risks and environmental states; home or service robots that use smell to judge the degree of food burning, cooking progress, and the quality and ripeness of fruits and vegetables. What we explore is not just 'one more sensor,' but how olfaction participates in embodied perception, decision-making, and interaction loops, becoming a truly meaningful part of multimodal intelligent models.",
        images: [
            "./images/research/embodied-1.png",
            "./images/research/embodied-2.png"
        ],
        links: [
            { id: "smello", label: "Smello" }
        ]
    },
    {
        title: "Coding Olfactory Space, AI Perfumery & Smell Reconstruction: Toward Scaling Laws in Olfaction",
        summary: "Daily52 records how everyday items smell in open air. With Amazona, people can use a physical scent to search for perfumes. We also study how to estimate the proportions of ingredients in a scent mixture.",
        description: "Understanding how odors are encoded, combined, perceived, and reproduced is the ultimate question in the minds of almost all olfactory researchers. In this direction, we attempt to decode the olfactory encoding space and explore the possibilities of AI perfumery, odor perception reconstruction, and generative models. Our core belief is that scaling laws also exist in the field of olfaction—but they need to be built on generalizable, large-scale artificial olfaction datasets. By systematically collecting artificial olfaction data and combining chemical information, perceptual descriptions, and multimodal learning methods, we hope to push olfactory research from 'small samples and strong empirical dependence' toward a new stage of 'scalable, transferable, and generalizable,' enabling AI not only to 'recognize odors' but also to 'understand and create odors'.",
        image: "./images/research/decoding.png",
        links: [
            { id: "daily52", label: "Daily52" },
            { id: "amazona", label: "Amazona" },
            { id: "isoen-fruit", label: "Scent recreation" }
        ]
    }
];

// Publications, newest first
const publicationsData = [
    {
        id: "amazona",
        title: "Amazona: Scent-as-Query for Interactive Perfume Discovery",
        authors: "Zhou, Xueyi; Lu, Qi; Chae, Dong-Kyu",
        journal: "International Conference on Human-Engaged Computing (ICHEC 2026)",
        year: 2026,
        publisher: "https://www.ichec2026.com/downloads/program/ICHEC%202026%20Program%20Book.pdf#page=21",
        publisherLabel: "Conference program",
        images: [
            "./images/publications/amazona-1.webp",
            "./images/publications/amazona-2.webp"
        ],
        imageAlts: [
            "Amazona’s mobile electronic nose, search interface and ranking system",
            "Perfume recommendations in Amazona’s search interface"
        ],
        bibtex: `@inproceedings{zhou2026amazona,
  author = {Zhou, Xueyi and Lu, Qi and Chae, Dong-Kyu},
  title = {{Amazona: Scent-as-Query for Interactive Perfume Discovery}},
  booktitle = {International Conference on Human-Engaged Computing (ICHEC 2026)},
  year = {2026}
}`
    },
    {
        id: "daily52",
        title: "Daily52: An Air-exposed Smell Dataset for Real-world Odor Classification",
        authors: "Zhou, Xueyi; Lu, Qi; Chae, Dong-Kyu",
        journal: "Proceedings of the 35th ACM International Conference on Information and Knowledge Management",
        year: 2026,
        doi: "https://doi.org/10.1145/3799682.3840178",
        publisher: "https://dl.acm.org/doi/10.1145/3799682.3840178",
        images: [
            "./images/publications/daily52-1.webp",
            "./images/publications/daily52-2.webp"
        ],
        imageAlts: [
            "A selection of everyday samples in the Daily52 dataset",
            "Electronic nose signals for sealed samples and samples exposed to air"
        ],
        bibtex: `@inproceedings{zhou2026daily52,
  author = {Zhou, Xueyi and Lu, Qi and Chae, Dong-Kyu},
  title = {{Daily52: An Air-exposed Smell Dataset for Real-world Odor Classification}},
  booktitle = {Proceedings of the 35th ACM International Conference on Information and Knowledge Management},
  year = {2026},
  pages = {9061--9066},
  publisher = {Association for Computing Machinery},
  doi = {10.1145/3799682.3840178},
  url = {https://doi.org/10.1145/3799682.3840178}
}`
    },
    {
        id: "smello",
        demoAward: {
            label: "DOS 2026 Best Demonstration Award",
            link: "https://digital-olfaction.com/news/dos-best-demonstration-award-2026/"
        },
        title: "Smello: An Odor-Sensing Home Assistant Driven by Electronic Nose and LLM Voice Feedback",
        authors: "Yu, Gang; Dai, Diyang; Meng, Xianyi; Zhao, Hongyi; Xue, Yalin; Tang, Keyang; Lu, Qi",
        journal: "IEEE Transactions on Human-Machine Systems",
        year: 2026,
        doi: "https://doi.org/10.1109/THMS.2026.3737205",
        publisher: "https://ieeexplore.ieee.org/document/11733262/",
        images: [
            "./images/publications/smello-1.webp",
            "./images/publications/smello-2.webp"
        ],
        imageAlts: [
            "The Smello home assistant and odor samples in the user study",
            "How Smello turns sensor readings into spoken feedback"
        ],
        bibtex: `@article{yu2026smello,
  author = {Yu, Gang and Dai, Diyang and Meng, Xianyi and Zhao, Hongyi and Xue, Yalin and Tang, Keyang and Lu, Qi},
  title = {{Smello: An Odor-Sensing Home Assistant Driven by Electronic Nose and LLM Voice Feedback}},
  journal = {IEEE Transactions on Human-Machine Systems},
  year = {2026},
  pages = {1--10},
  doi = {10.1109/THMS.2026.3737205},
  url = {https://doi.org/10.1109/THMS.2026.3737205}
}`
    },
    {
        id: "smart-oven",
        title: "Electronic nose system for real-time burnt odor detection and multi-stage cooking recognition in smart ovens",
        authors: "Yu, Gang; Sun, Yuchi; Han, Haoxuan; Lan, Yang; Guo, Tao; Liu, Yulei; Han, Bangqiang; Huang, Xinjian; Xi, Wei; Cheng, Yan; Lu, Qi; Yang, Jia-Wei; Xu, Yingqing",
        journal: "Sensors and Actuators B: Chemical",
        year: 2026,
        publisher: "https://www.sciencedirect.com/science/article/abs/pii/S0925400526007392",
        doi: "https://doi.org/10.1016/j.snb.2026.140161",
        images: [
            "./images/publications/burnt-odor-oven-1.png",
            "./images/publications/burnt-odor-oven-2.png"
        ],
        bibtex: `@article{YU2026140161,
title = {Electronic nose system for real-time burnt odor detection and multi-stage cooking recognition in smart ovens},
journal = {Sensors and Actuators B: Chemical},
volume = {465},
pages = {140161},
year = {2026},
issn = {0925-4005},
doi = {10.1016/j.snb.2026.140161},
url = {https://www.sciencedirect.com/science/article/pii/S0925400526007392},
author = {Gang Yu and Yuchi Sun and Haoxuan Han and Yang Lan and Tao Guo and Yulei Liu and Bangqiang Han and Xinjian Huang and Wei Xi and Yan Cheng and Qi Lu and Jia-Wei Yang and Yingqing Xu},
keywords = {Electronic nose, Burnt odor, Cooking recognition, Machine learning, Real-time detection},
}`
    },
    {
        id: "playscent",
        title: "PlayScent: Exploring Olfactory Texture Across Scent Delivery Methods",
        authors: "Lee, Chih-Hung; Zhang, Yu; Wei, Suhang; Yang, Yuling; Zheng, Siqi; Lu, Qi",
        journal: "Proceedings of the 2026 Designing Interactive Systems Conference",
        year: 2026,
        publisher: "https://dl.acm.org/doi/full/10.1145/3800645.3812963",
        doi: "https://doi.org/10.1145/3800645.3812963",
        images: [
            "./images/publications/playscent-1.png",
            "./images/publications/playscent-2.png"
        ],
        bibtex: `@inproceedings{10.1145/3800645.3812963,
author = {Lee, Chih-Hung and Zhang, Yu and Wei, Suhang and Yang, Yuling and Zheng, Siqi and Lu, Qi},
title = {PlayScent: Exploring Olfactory Texture Across Scent Delivery Methods},
year = {2026},
isbn = {9798400725630},
publisher = {Association for Computing Machinery},
address = {New York, NY, USA},
url = {https://doi.org/10.1145/3800645.3812963},
doi = {10.1145/3800645.3812963},
booktitle = {Proceedings of the 2026 Designing Interactive Systems Conference},
pages = {947--959},
numpages = {13},
keywords = {Olfactory display, Scent delivery methods, Olfactory perception, Design materials, Embodied sensations},
series = {DIS '26}
}`
    },
    {
        id: "isoen-sauce",
        title: "An Insect Olfactory Circuit-Inspired Neural Network for Sauce Classification",
        authors: "Zhou, Xueyi; Sun, Yuchi; Lu, Qi; Chae, Dong-Kyu",
        journal: "2026 IEEE International Symposium on Olfaction and Electronic Nose (ISOEN)",
        year: 2026,
        doi: "https://doi.org/10.1109/ISOEN68725.2026.11665371",
        publisher: "https://ieeexplore.ieee.org/document/11665371/",
        images: [
            "./images/publications/isoen-sauce-1.webp",
            "./images/publications/isoen-sauce-2.webp"
        ],
        imageAlts: [
            "Sauce samples and the fruit fly olfactory circuits that inspired InsectONet",
            "Electronic nose responses to four ketchup samples"
        ],
        bibtex: `@inproceedings{zhou2026insect,
  author = {Zhou, Xueyi and Sun, Yuchi and Lu, Qi and Chae, Dong-Kyu},
  title = {{An Insect Olfactory Circuit-Inspired Neural Network for Sauce Classification}},
  booktitle = {2026 IEEE International Symposium on Olfaction and Electronic Nose (ISOEN)},
  year = {2026},
  pages = {217--219},
  publisher = {IEEE},
  doi = {10.1109/ISOEN68725.2026.11665371},
  url = {https://doi.org/10.1109/ISOEN68725.2026.11665371}
}`
    },
    {
        id: "isoen-fruit",
        title: "Discrimination of Homologous Fruit Odors and Mixture Ratio Prediction for Scent Recreation",
        authors: "Lee, Chih-Hung; Zhang, Yu; Yu, Guoao; Shi, Rong; Lu, Qi",
        journal: "2026 IEEE International Symposium on Olfaction and Electronic Nose (ISOEN)",
        year: 2026,
        doi: "https://doi.org/10.1109/ISOEN68725.2026.11665271",
        publisher: "https://ieeexplore.ieee.org/document/11665271/",
        images: [
            "./images/publications/isoen-fruit-1.webp",
            "./images/publications/isoen-fruit-2.webp"
        ],
        imageAlts: [
            "Fruit odor sampling chamber and sensor responses over time",
            "Responses to mixtures of D-limonene and linalool in different proportions"
        ],
        bibtex: `@inproceedings{lee2026discrimination,
  author = {Lee, Chih-Hung and Zhang, Yu and Yu, Guoao and Shi, Rong and Lu, Qi},
  title = {{Discrimination of Homologous Fruit Odors and Mixture Ratio Prediction for Scent Recreation}},
  booktitle = {2026 IEEE International Symposium on Olfaction and Electronic Nose (ISOEN)},
  year = {2026},
  pages = {372--374},
  publisher = {IEEE},
  doi = {10.1109/ISOEN68725.2026.11665271},
  url = {https://doi.org/10.1109/ISOEN68725.2026.11665271}
}`
    },
    {
        id: "isoen-context",
        title: "Odor Context Sensing: Dual-Dimension E-Nose Analysis on Odor Substances and Dispersion States",
        authors: "Yu, Gang; Zhao, Hongyi; Yang, Jia-Wei; Tang, Keyang; Lu, Qi",
        journal: "2026 IEEE International Symposium on Olfaction and Electronic Nose (ISOEN)",
        year: 2026,
        doi: "https://doi.org/10.1109/ISOEN68725.2026.11665287",
        publisher: "https://ieeexplore.ieee.org/document/11665287/",
        images: [
            "./images/publications/isoen-context-1.webp",
            "./images/publications/isoen-context-2.webp"
        ],
        imageAlts: [
            "Experimental setup for fixed, passing and enclosed odor sources",
            "Sensor responses to essential oil and coffee under three dispersion conditions"
        ],
        bibtex: `@inproceedings{yu2026context,
  author = {Yu, Gang and Zhao, Hongyi and Yang, Jia-Wei and Tang, Keyang and Lu, Qi},
  title = {{Odor Context Sensing: Dual-Dimension E-Nose Analysis on Odor Substances and Dispersion States}},
  booktitle = {2026 IEEE International Symposium on Olfaction and Electronic Nose (ISOEN)},
  year = {2026},
  pages = {397--399},
  publisher = {IEEE},
  doi = {10.1109/ISOEN68725.2026.11665287},
  url = {https://doi.org/10.1109/ISOEN68725.2026.11665287}
}`
    },
    {
        id: "berno",
        title: "BernO: A Breath-Driven Odor Display for Spatial Olfactory Interaction in VR",
        authors: "Zhang, Yu; Lee, Chih-Hung; Cai, Jingtong; Hou, Yaqing; Zheng, Siqi; Xu, Qianyao; Lu, Qi",
        journal: "Proceedings of the 2026 CHI Conference on Human Factors in Computing Systems",
        year: 2026,
        publisher: "https://dl.acm.org/doi/full/10.1145/3772318.3791360",
        doi: "https://doi.org/10.1145/3772318.3791360",
        images: [
            "./images/publications/BernO-1.png",
            "./images/publications/BernO-2.png"
        ],
        bibtex: `@inproceedings{10.1145/3772318.3791360,
author = {Zhang, Yu and Lee, Chih-Hung and Cai, Jingtong and Hou, Yaqing and Zheng, Siqi and Xu, Qianyao and Lu, Qi},
title = {BernO: A Breath-Driven Odor Display for Spatial Olfactory Interaction in VR},
year = {2026},
isbn = {9798400722783},
publisher = {Association for Computing Machinery},
address = {New York, NY, USA},
url = {https://doi.org/10.1145/3772318.3791360},
doi = {10.1145/3772318.3791360},
booktitle = {Proceedings of the 2026 CHI Conference on Human Factors in Computing Systems},
articleno = {567},
numpages = {18},
keywords = {Odor Display, Spatial Olfactory Interaction, Virtual Reality},
series = {CHI '26}
}`
    },
    {
        title: "\"Where Does This Strange Smell Come from?\": Enabling Conversational Interfaces for Artificial Olfaction",
        authors: "Zhou, Xueyi; Lu, Qi; Chae, Dong-Kyu",
        journal: "Findings of the Association for Computational Linguistics: EMNLP 2025",
        year: 2025,
        link: "https://aclanthology.org/anthology-files/anthology-files/pdf/findings/2025.findings-emnlp.567.pdf",
        doi: "https://doi.org/10.18653/v1/2025.findings-emnlp.567",
        images: [
            "./images/publications/emnlp-olfaction-1.png",
            "./images/publications/emnlp-olfaction-2.png"
        ],
        bibtex: `@inproceedings{zhou2025does,
  title={"Where Does This Strange Smell Come from?": Enabling Conversational Interfaces for Artificial Olfaction},
  author={Zhou, Xueyi and Lu, Qi and Chae, Dong-Kyu},
  booktitle={Findings of the Association for Computational Linguistics: EMNLP 2025},
  pages={10719--10745},
  year={2025}
}`
    },
    {
        title: "What if LLMs Can Smell: A Prototype",
        authors: "Zhou, Xueyi; Lu, Qi; Chae, Dong-Kyu",
        journal: "Proceedings of the Thirty-Fourth International Joint Conference on Artificial Intelligence, IJCAI-25",
        year: 2025,
        link: "https://www.ijcai.org/proceedings/2025/1280.pdf",
        doi: "https://doi.org/10.24963/ijcai.2025/1280",
        images: [
            "./images/publications/ijcai-llm-smell-1.png",
            "./images/publications/ijcai-llm-smell-2.png"
        ],
        bibtex: `@inproceedings{zhou2025if,
  title={What if llms can smell: A prototype},
  author={Zhou, Xueyi and Lu, Qi and Chae, Dong-Kyu},
  booktitle={Proceedings of the Thirty-Fourth International Joint Conference on Artificial Intelligence, IJCAI-25},
  pages={11141--11144},
  year={2025}
}`
    },
    {
        title: "AroMR: Decentralizing Olfactory Displays into the Environment for Olfactory-Augmented Experiences in Mixed Reality",
        authors: "Wang, Yibo; Liu, Ziqi; Xue, Jiao; Lu, Qi",
        journal: "Proceedings of the Extended Abstracts of the CHI Conference on Human Factors in Computing Systems",
        year: 2025,
        link: "https://dl.acm.org/doi/epdf/10.1145/3706599.3720290",
        doi: "https://doi.org/10.1145/3706599.3720290",
        images: [
            "./images/publications/aromr-1.png",
            "./images/publications/aromr-2.png",
            "./images/publications/aromr-3.png"
        ],
        bibtex: `@inproceedings{wang2025aromr,
  title={AroMR: Decentralizing Olfactory Displays into the Environment for Olfactory-Augmented Experiences in Mixed Reality},
  author={Wang, Yibo and Liu, Ziqi and Xue, Jiao and Lu, Qi},
  booktitle={Proceedings of the Extended Abstracts of the CHI Conference on Human Factors in Computing Systems},
  pages={1--7},
  year={2025}
}`
    },
    {
        title: "An electronic nose device with rapid and universal odor detection capability",
        authors: "Sun, Yuchi; Yu, Gang; Lu, Qi; Han, Haoxuan; Yang, Jia-Wei; Xu, Yingqing",
        journal: "Sensors and Actuators B: Chemical",
        year: 2025,
        link: "#",
        doi: "https://doi.org/10.1016/j.snb.2025.137871",
        images: [
            "./images/publications/enose-1.png",
            "./images/publications/enose-2.png",
            "./images/publications/enose-3.png"
        ],
        bibtex: `@article{sun2025electronic,
  title={An electronic nose device with rapid and universal odor detection capability},
  author={Sun, Yuchi and Yu, Gang and Lu, Qi and Han, Haoxuan and Yang, Jia-Wei and Xu, Yingqing},
  journal={Sensors and Actuators B: Chemical},
  pages={137871},
  year={2025},
  publisher={Elsevier}
}`
    },
    {
        title: "Exploring cross-variety fruit spoilage monitoring methods based on electronic nose: taking grapes as examples",
        authors: "Yang, Hongli; Huang, Haochen; Sun, Yuchi; Yu, Gang; Lu, Qi; Yang, Jiawei; Xu, Yingqing",
        journal: "CCF Transactions on Pervasive Computing and Interaction",
        year: 2025,
        link: "#",
        doi: "https://doi.org/10.1007/s42486-025-00191-2",
        images: [
            "./images/publications/grape-spoilage-1.png",
            "./images/publications/grape-spoilage-2.png"
        ],
        bibtex: `@article{yang2025exploring,
  title={Exploring cross-variety fruit spoilage monitoring methods based on electronic nose: taking grapes as examples: H. Yang et al.},
  author={Yang, Hongli and Huang, Haochen and Sun, Yuchi and Yu, Gang and Lu, Qi and Yang, Jiawei and Xu, Yingqing},
  journal={CCF Transactions on Pervasive Computing and Interaction},
  pages={1--16},
  year={2025},
  publisher={Springer}
}`
    },
    {
        title: "Delignified wood for thermal energy storage with high efficient photo-thermal conversion efficiency",
        authors: "Li, Yanchen; Lu, Qi; Yang, Jiawei; He, Weiwei",
        journal: "Journal of Energy Storage",
        year: 2024,
        link: "#",
        doi: "https://doi.org/10.1016/j.est.2023.110235",
        images: [
            "./images/publications/delignified-wood-1.png",
            "./images/publications/delignified-wood-2.png"
        ],
        bibtex: `@article{li2024delignified,
  title={Delignified wood for thermal energy storage with high efficient photo-thermal conversion efficiency},
  author={Li, Yanchen and Lu, Qi and Yang, Jiawei and He, Weiwei},
  journal={Journal of Energy Storage},
  volume={80},
  pages={110235},
  year={2024},
  publisher={Elsevier}
}`
    },
    {
        title: "OdorAgent: Generate odor sequences for movies based on large language model",
        authors: "Zhang, Yu; Gao, Peizhong; Kang, Fangzhou; Li, Jiaxiang; Liu, Jiacheng; Lu, Qi; Xu, Yingqing",
        journal: "2024 IEEE Conference Virtual Reality and 3D User Interfaces (VR)",
        year: 2024,
        link: "#",
        doi: "https://doi.org/10.1109/vr58804.2024.00034",
        images: [
            "./images/publications/odor-agent-1.png",
            "./images/publications/odor-agent-2.png"
        ],
        bibtex: `@inproceedings{zhang2024odoragent,
  title={OdorAgent: Generate odor sequences for movies based on large language model},
  author={Zhang, Yu and Gao, Peizhong and Kang, Fangzhou and Li, Jiaxiang and Liu, Jiacheng and Lu, Qi and Xu, Yingqing},
  booktitle={2024 IEEE Conference Virtual Reality and 3D User Interfaces (VR)},
  pages={105--114},
  year={2024},
  organization={IEEE}
}`
    },
    {
        title: "Mul-O: Encouraging Olfactory Innovation in Various Scenarios Through a Task-Oriented Development Platform",
        authors: "Gao, Peizhong; Liu, Fan; Wen, Di; Gao, Yuze; Zhang, Linxin; Wang, Chikelei; Zhang, Qiwei; Zhang, Yu; Ma, Shao-en; Lu, Qi; et al.",
        journal: "Proceedings of the 37th Annual ACM Symposium on User Interface Software and Technology",
        year: 2024,
        link: "https://dl.acm.org/doi/epdf/10.1145/3654777.3676387",
        doi: "https://doi.org/10.1145/3654777.3676387",
        images: [
            "./images/publications/mulo-1.png",
            "./images/publications/mulo-2.png"
        ],
        bibtex: `@inproceedings{gao2024mul,
  title={Mul-O: Encouraging Olfactory Innovation in Various Scenarios Through a Task-Oriented Development Platform},
  author={Gao, Peizhong and Liu, Fan and Wen, Di and Gao, Yuze and Zhang, Linxin and Wang, Chikelei and Zhang, Qiwei and Zhang, Yu and Ma, Shao-en and Lu, Qi and others},
  booktitle={Proceedings of the 37th Annual ACM Symposium on User Interface Software and Technology},
  pages={1--17},
  year={2024}
}`
    },
    {
        title: "Atmospheror: Towards an olfactory interactive system for enhancing social presence and interaction in synchronous online classes",
        authors: "Lu, Qi; Zhang, Yuewei; Zhang, Yuxin; Ma, Shao-En; Zhang, Yunfan; Qin, Yuou; Gao, Peizhong; Zhang, Qiwei; Xu, Yingqing",
        journal: "Extended Abstracts of the 2023 CHI Conference on Human Factors in Computing Systems",
        year: 2023,
        link: "https://dl.acm.org/doi/epdf/10.1145/3544549.3585832",
        doi: "https://doi.org/10.1145/3544549.3585832",
        images: [
            "./images/publications/atmospheror-1.png",
            "./images/publications/atmospheror-2.png",
            "./images/publications/atmospheror-3.png"
        ],
        bibtex: `@inproceedings{lu2023atmospheror,
  title={Atmospheror: Towards an olfactory interactive system for enhancing social presence and interaction in synchronous online classes},
  author={Lu, Qi and Zhang, Yuewei and Zhang, Yuxin and Ma, Shao-En and Zhang, Yunfan and Qin, Yuou and Gao, Peizhong and Zhang, Qiwei and Xu, Yingqing},
  booktitle={Extended Abstracts of the 2023 CHI Conference on Human Factors in Computing Systems},
  pages={1--8},
  year={2023}
}`
    },
    {
        title: "A review of the interdisciplinary research and design innovation",
        authors: "Xu Yingqing; Wang Yun; Fu Xinyi; Jiao Yang; Yang Jiawei; Lu Qi; Chen Di; Le Huirong",
        journal: "Science & Technology Review",
        year: 2023,
        link: "#",
        image: "./images/publications/review.png",
        publisher: "http://www.kjdb.org/EN/10.3981/j.issn.1000-7857.2023.08.002",
        bibtex: `@article{徐迎庆2023学科交叉与设计创新研究进展,
  title={学科交叉与设计创新研究进展},
  author={徐迎庆 and 王韫 and 付心仪 and 焦阳 and 杨佳伟 and 路奇 and 陈迪 and 乐恢榕},
  journal={科技导报},
  volume={41},
  number={8},
  pages={17--25},
  year={2023}
}`
    },
    {
        title: "Development and prospect of artificial olfaction technology",
        authors: "Lu Qi; Yang Jiawei; Zhang Yu; Xu Yingqing",
        journal: "Science & Technology Review",
        year: 2023,
        link: "#",
        image: "./images/publications/artificial-olfaction.png",
        publisher: "http://kjdb.org/EN/10.3981/j.issn.1000-7857.2023.08.003",
        bibtex: `@article{路奇2023人工嗅觉技术研发进展,
  title={人工嗅觉技术研发进展},
  author={路奇 and 杨佳伟 and 张煜 and 徐庆},
  journal={科技导报},
  volume={41},
  number={8},
  pages={26--35},
  year={2023}
}`
    },
    {
        title: "Cooking Method Detection Based on Electronic Nose in Smart Kitchen",
        authors: "Gao Yingting; Hu Yixin; Lu Qi",
        journal: "Journal of Computer-Aided Design & Computer Graphics",
        year: 2023,
        link: "#",
        publisher: "https://www.jcad.cn/en/article/doi/10.3724/SP.J.1089.2023.20053",
        images: [
            "./images/publications/cooking-enose-1.png",
            "./images/publications/cooking-enose-2.png"
        ],
        bibtex: `@article{高莹婷2023基于电子鼻的智能厨房烹饪方式检测,
  title={基于电子鼻的智能厨房烹饪方式检测},
  author={高莹婷 and 胡懿昕 and 路奇},
  journal={计算机辅助设计与图形学学报},
  volume={35},
  number={2},
  pages={185--194},
  year={2023}
}`
    },
    {
        title: "O&O: A DIY toolkit for designing and rapid prototyping olfactory interfaces",
        authors: "Lei, Yuxuan; Lu, Qi; Xu, Yingqing",
        journal: "Proceedings of the 2022 CHI Conference on Human Factors in Computing Systems",
        year: 2022,
        link: "https://dl.acm.org/doi/epdf/10.1145/3491102.3502033",
        doi: "https://doi.org/10.1145/3491102.3502033",
        images: [
            "./images/publications/ono-1.png",
            "./images/publications/ono-2.png"
        ],
        bibtex: `@inproceedings{lei2022diy,
  title={O\\&O: A DIY toolkit for designing and rapid prototyping olfactory interfaces},
  author={Lei, Yuxuan and Lu, Qi and Xu, Yingqing},
  booktitle={Proceedings of the 2022 CHI Conference on Human Factors in Computing Systems},
  pages={1--21},
  year={2022}
}`
    },
    {
        title: "Design Strategy of Multimodal Perception System for Smart Environment",
        authors: "Liu, Jie; Luo, Dan; Fu, Xinyi; Lu, Qi; Kang, Karen Yixin",
        journal: "Internet of Things for Smart Environments",
        year: 2022,
        link: "#",
        doi: "https://doi.org/10.1007/978-3-031-09729-4_6",
        images: [
            "./images/publications/multimodal-smart-env-1.png",
            "./images/publications/multimodal-smart-env-2.png",
            "./images/publications/multimodal-smart-env-3.png"
        ],
        bibtex: `@incollection{liu2022design,
  title={Design Strategy of Multimodal Perception System for Smart Environment},
  author={Liu, Jie and Luo, Dan and Fu, Xinyi and Lu, Qi and Kang, Karen Yixin},
  booktitle={Internet of Things for Smart Environments},
  pages={93--115},
  year={2022},
  publisher={Springer International Publishing Cham}
}`
    },
    {
        title: "Design research and practice on odor recognition devices in smart home",
        authors: "Lu, Q; Zhang, Y; Sun, YC; et al.",
        journal: "Packaging Engineering",
        year: 2022,
        link: "#",
        publisher: "https://www.nstl.gov.cn/paper_detail.html?id=4bb2a87948396c076a63288355345e46",
        images: [
            "./images/publications/smart-home-odor-2.png",
            "./images/publications/smart-home-odor-3.png"
        ],
        bibtex: `@article{lu2022design,
  title={Design research and practice on odor recognition devices in smart home},
  author={LU, Q and ZHANG, Y and SUN, YC and others},
  journal={Packaging Engineering},\
  volume={43},
  number={16},
  pages={27--36},
  year={2022}
}`
    },
    {
        title: "Application of Intelligent Olfactory Perception in Home Design",
        authors: "Lu Qi; Yang Jiawei",
        journal: "Zhuangshi",
        year: 2022,
        link: "#",
        publisher: "https://qikan.cqvip.com/Qikan/Article/Detail?id=00002EGG597G7JP0MLDO0JP1MFR",
        images: [
            "./images/publications/home-design-olfactory-1.png",
            "./images/publications/home-design-olfactory-3.png"
        ],
        bibtex: `@article{lu2022application,
  title={Application of Intelligent Olfactory Perception in Home Design},
  author={Lu, Qi and Yang, Jiawei},
  journal={Zhuangshi},
  number={09},
  pages={34--38},
  year={2022},
  issn={0412-3662},
  doi={10.16272/j.cnki.cn11-1392/j.2022.09.006}
}`
    },
    {
        title: "Exploring potential scenarios and design implications through a camera-like physical odor capture prototype",
        authors: "Lu, Qi; Liang, Wan; Wu, Hao; Wong, Hoiian; Mi, Haipeng; Xu, Yingqing",
        journal: "Proceedings of the 2020 ACM Designing Interactive Systems Conference",
        year: 2020,
        link: "#",
        doi: "https://doi.org/10.1145/3357236.3395434",
        images: [
            "./images/publications/odor-capture-1.png",
            "./images/publications/odor-capture-2.png",
            "./images/publications/odor-capture-3.png",
            "./images/publications/odor-capture-4.png"
        ],
        bibtex: `@inproceedings{lu2020exploring,
  title={Exploring potential scenarios and design implications through a camera-like physical odor capture prototype},
  author={Lu, Qi and Liang, Wan and Wu, Hao and Wong, Hoiian and Mi, Haipeng and Xu, Yingqing},
  booktitle={Proceedings of the 2020 ACM Designing Interactive Systems Conference},
  pages={2021--2033},
  year={2020}
}`
    },
    {
        title: "A Visual Analytics Framework for Interactively Clustering Scent Data",
        authors: "Huang, Li; Zhang, Jingyi; Wu, Hao; Lu, Qi",
        journal: "Journal of Computer-Aided Design & Computer Graphics",
        year: 2020,
        link: "#",
        publisher: "https://www.jcad.cn/en/article/doi/10.3724/SP.J.1089.2020.18348.z49",
        images: [
            "./images/publications/visual-analytics-1.png",
            "./images/publications/visual-analytics-2.png",
            "./images/publications/visual-analytics-3.png"
        ],
        bibtex: `@article{huang2020visual,
  title={A Visual Analytics Framework for Interactively Clustering Scent Data},
  author={Huang, Li and Zhang, Jingyi and Wu, Hao and Lu, Qi},
  journal={Journal of Computer-Aided Design \\& Computer Graphics},
  volume={32},
  number={7},
  pages={1026--1041},
  year={2020}
}`
    },
    {
        title: "Exploration of Olfactory Input Interface Based on Smell Capture",
        authors: "Lu, Qi; Wu, Hao; Liang, Wan; Jia, Yanhong; Yang, Jiawei",
        journal: "Journal of Computer-Aided Design & Computer Graphics",
        year: 2020,
        link: "#",
        publisher: "https://www.jcad.cn/en/article/doi/10.3724/SP.J.1089.2020.18347.z49",
        images: [
            "./images/publications/smell-capture.png"
        ],
        bibtex: `@article{lu2020exploration,
  title={Exploration of Olfactory Input Interface Based on Smell Capture},
  author={Lu, Qi and Wu, Hao and Liang, Wan and Jia, Yanhong and Yang, Jiawei},
  journal={Journal of Computer-Aided Design \\& Computer Graphics},
  volume={32},
  number={7},
  pages={1018--1025},
  year={2020}
}`
    },
    {
        title: "Irelics: Designing a tangible interaction platform for the popularization of field archaeology",
        authors: "Lu, Qi; Ma, Shao-en; Li, Jiayin; Mi, Haipeng; Xu, Yingqing",
        journal: "Proceedings of the Thirteenth International Conference on Tangible, Embedded, and Embodied Interaction",
        year: 2019,
        link: "https://dl.acm.org/doi/epdf/10.1145/3294109.3295647",
        doi: "https://doi.org/10.1145/3294109.3295647",
        images: [
            "./images/publications/irelics-1.png",
            "./images/publications/irelics-2.png",
            "./images/publications/irelics-3.png"
        ],
        bibtex: `@inproceedings{lu2019irelics,
  title={Irelics: Designing a tangible interaction platform for the popularization of field archaeology},
  author={Lu, Qi and Ma, Shao-en and Li, Jiayin and Mi, Haipeng and Xu, Yingqing},
  booktitle={Proceedings of the Thirteenth International Conference on Tangible, Embedded, and Embodied Interaction},
  pages={45--54},
  year={2019}
}`
    }
];

// Team Data - Only Current Team (NO Alumni)
const teamData = {
    current: [
        { name: 'Yingqing Xu', role: 'Professor', link: '#', image: './images/team/xu-yingqing.png' },
        { name: 'Qi Lu', role: 'Assistant Professor', link: '#', image: './images/team/lu-qi.png' },
        { name: 'Jiawei Yang', role: 'Assistant Professor', link: '#', image: './images/team/yang-jiawei.png' },
        { name: 'Yiyong Ma', role: 'Research Assistant', link: '#', image: './images/team/ma-yiyong.png' },
        { name: 'Yang Lan', role: 'Research Assistant', link: '#', image: './images/team/lan-yang.png' },
        { name: 'Tao Guo', role: 'Research Assistant', link: '#', image: './images/team/guo-tao.png' },
        { name: 'Yuchi Sun', role: 'PhD Student', link: '#', image: './images/team/sun-yuchi.png' },
        { name: 'Gang Yu', role: 'PhD Student', link: 'https://gordon7yu.github.io/myweb/', image: './images/team/yu-gang.png' },
        { name: 'Zhihong Li', role: 'PhD Student', link: '#', image: './images/team/li-zhihong.png' },
        { name: 'Yu Zhang', role: 'PhD Student', link: '#', image: './images/team/zhang-yu.png' }
    ]
};
