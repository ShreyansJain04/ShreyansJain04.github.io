---
layout: about
title: about
permalink: /

hero:
  eyebrow: Machine learning · Deep learning · Vision-language models
  lead: >
    I train deep-learning models and get them working on real data: diffusion-model
    unlearning (TMLR), vision-language pipelines for satellite imagery, and real-time
    ultrasound models that became a patent. B.Tech from <strong>IIT Gandhinagar</strong>;
    I now work as an execution desk quant in cash equities.
  image: prof_pic.jpg
  ctas:
    - label: See my work
      url: /projects/
      primary: true
    - label: Download CV
      url: /assets/pdf/CVShreyansJain.pdf
      icon: fa-solid fa-file-arrow-down
    - label: Email me
      url: mailto:shreyans.jain@alumni.iitgn.ac.in
      icon: fa-solid fa-envelope

proof:
  - big: "2× Silver"
    label: Inter-IIT Tech Meet, as team lead (Adobe 13.0, ISRO 14.0)
  - big: "TMLR"
    label: Journal paper on diffusion-model unlearning, plus 4 conference papers
  - big: "2 patents"
    label: Published Indian patents in ultrasound imaging
  - big: "IITGN"
    label: B.Tech Electrical Engineering, Minor in AI · CPI 8.85/10

skills:
  - area: Models
    items: ["Diffusion models (DDPM, Stable Diffusion)", "Vision-language models", "Transformers & ViTs", "U-Nets & segmentation", "CNNs (ConvNeXt, LeViT)"]
  - area: LLM & retrieval
    items: ["RAG (BM25 + dense + cross-encoder reranking)", "Grounding with SAM + CLIP", "Prompt design"]
  - area: Engineering
    items: [Python, PyTorch, TensorFlow, OpenCV, FastAPI, Docker, GCP, Git, C++]

featured:
  - title: GeoNLI
    blurb: Ask satellite imagery questions in plain English. SAM + CLIP + VLM grounding hits 31.3% Acc@0.7 on VRSBench vs 19.9% for GeoChat. Led the team to Silver.
    img: assets/img/projects/geonli/thumb.jpg
    url: /blog/2025/geonli-refine-generate-filter-reason/
    tag: Team lead · Silver
  - title: Variational Diffusion Unlearning
    blurb: Erasing classes and styles from a trained diffusion model using only the data to forget. 72% of a CIFAR-10 class removed with about 10× better image quality than baselines.
    img: assets/img/projects/vdu/thumb.jpg
    url: /blog/2026/variational-diffusion-unlearning/
    tag: TMLR 2026
  - title: Real-time streak suppression
    blurb: A two-stage U-Net removes therapy artifacts from ultrasound at 440+ FPS with a +13.7 dB reconstruction gain. Became a patent.
    img: assets/img/projects/streak-suppression/thumb.jpg
    url: /blog/2024/realtime-streak-suppression-ultrasound/
    tag: Patent · IEEE SAUS
  - title: AI-generated image detection
    blurb: Real or generated? LeViT + pixel-relationship features reach 99.21% accuracy on CIFAKE, the best among 22 IITs, with VLM explanations of the artifacts.
    img: assets/img/projects/ai-image-detection/thumb.jpg
    url: /blog/2024/ai-image-detection-adobe-inter-iit/
    tag: Silver · Adobe

news: true
latest_posts: true
selected_papers: true
social: true
no_math: true
---

## About

I graduated from IIT Gandhinagar in 2026 with a B.Tech in Electrical Engineering (Minor in AI) and now work in Mumbai as an execution desk quant, applying ML and algorithms to equity execution.

Most of my research has been about **images that are hard to read**: ultrasound scans corrupted by therapy fields at the [MUSE Lab](https://labs.iitgn.ac.in/muselaboratory/), diffusion-model unlearning at **IISc Bangalore**, and an LLM tutoring system with hybrid retrieval ([GeoTutor](/projects/geotutor/)) at **Purdue University**.

## Experience

<div class="home-timeline">
  <div class="ht-row"><span class="ht-when">2026 –</span><span class="ht-what"><strong>Execution desk quant</strong> · Cash equities, Mumbai</span></div>
  <div class="ht-row"><span class="ht-when">2025</span><span class="ht-what"><strong>Purdue University</strong> · Research intern, LLM tutoring for GIS</span></div>
  <div class="ht-row"><span class="ht-when">2024</span><span class="ht-what"><strong>IISc Bangalore</strong> · Research intern, diffusion unlearning</span></div>
  <div class="ht-row"><span class="ht-when">2023 – 25</span><span class="ht-what"><strong>MUSE Lab, IITGN</strong> · Deep learning for therapeutic ultrasound</span></div>
  <div class="ht-row"><span class="ht-when">2023 – 24</span><span class="ht-what"><strong>KrishiMandir</strong> · AI engineer, few-shot image classification</span></div>
</div>

[Full experience →](/experience/) · [Research](/research/) · [Competitions](/competitions/) · [Achievements](/achievements/)
