---
layout: page
permalink: /experience/
title: experience
description: Deep-learning research internships at IISc Bangalore, Purdue and IIT Gandhinagar, plus industry ML work.
nav: true
nav_order: 2
---

## Internships & research positions

<div class="xp-item">
  <div class="xp-head"><span class="xp-role">Research Intern</span><span class="xp-date">May 2025 – Jul 2025</span></div>
  <div class="xp-org"><b>Purdue University</b>, West Lafayette, USA · Advisors: Prof. Dharmendra Saraswat &amp; Prof. Vaneet Aggarwal</div>
  <ul>
    <li>Designed and built <b>GeoTutor</b>, an intelligent tutoring system for personalized GIS education, on a hybrid RAG pipeline (BM25 + dense retrieval + cross-encoder reranking).</li>
    <li>Built an adaptive teaching engine with a learner-memory model that generates personalized learning plans, detects conceptual errors, and schedules reviews with the SuperMemo-2 spaced-repetition algorithm.</li>
    <li>Built the FastAPI + Pydantic backend with FAISS indexing and integrated it with a teammate's React frontend; journal manuscript in preparation.</li>
  </ul>
  <div class="project-links"><a class="btn-link-pill" href="/projects/geotutor/"><i class="fas fa-folder-open"></i> Project</a><a class="btn-link-pill" href="https://github.com/ShreyansJain04/GISLLM" target="_blank" rel="noopener"><i class="fab fa-github"></i> Code</a></div>
</div>

<div class="xp-item">
  <div class="xp-head"><span class="xp-role">Summer Research Intern</span><span class="xp-date">May 2024 – Nov 2024</span></div>
  <div class="xp-org"><b>Indian Institute of Science (IISc), Bangalore</b> · Advisor: Prof. Prathosh A.P.</div>
  <ul>
    <li>Reviewed the <b>Variational Diffusion Unlearning</b> method, identified issues in the reasoning and proposed the experimental setup.</li>
    <li>Our team measured both forgetting and retained image quality. On CIFAR-10, the model generated <b>71.6% fewer ships</b> with a u-FID of 24.46 for the other classes.</li>
    <li>Co-authored the <a href="https://openreview.net/pdf?id=B2wDjiED9V">NeurIPS 2024 Safe Generative AI workshop paper</a> and the <b>TMLR 2026</b> article.</li>
  </ul>
  <div class="project-links"><span class="status-pill">TMLR 2026</span><a class="btn-link-pill" href="/blog/2026/variational-diffusion-unlearning/"><i class="fas fa-folder-open"></i> Project</a><a class="btn-link-pill" href="https://openreview.net/forum?id=mAHRgieyOV" target="_blank" rel="noopener"><i class="fas fa-file-alt"></i> Paper</a></div>
</div>

<div class="xp-item">
  <div class="xp-head"><span class="xp-role">Undergraduate Researcher, MUSE Lab</span><span class="xp-date">Dec 2023 – 2026</span></div>
  <div class="xp-org"><b>IIT Gandhinagar</b> · Advisor: Prof. Himanshu Shekhar · with Prof. Kenneth Bader (University of Chicago)</div>
  <ul>
    <li><b>Real-time streak suppression:</b> a two-stage pipeline (multi-channel U-Net segmentation, then Fourier-attention U-Net inpainting) that runs at <b>&gt;440 FPS</b> and improves reconstruction by <b>+13.7 dB</b> on synthetic streak data.</li>
    <li><b>BubbleSeg:</b> CNN segmentation of histotripsy bubble clouds with a combined Dice-Focal loss.</li>
    <li><b>VascFlexMap:</b> transformer-decoder network for microvascular ultrasound imaging at low frame rates.</li>
    <li>Two presentations at <b>ISTU 2024</b> (Taipei) and one at <b>IEEE SAUS 2024</b>.</li>
    <li><b>Two published Indian patent applications</b> as equal first inventor: <i>A Real-Time Ultrasound Image Processing System and a Method Thereof</i> (202621026094) and <i>A System and Method for Super-Resolution Ultrasound Reconstruction with Representation Learning on Sparse Data</i> (202521001823).</li>
  </ul>
  <div class="project-links"><a class="btn-link-pill" href="/blog/2024/realtime-streak-suppression-ultrasound/"><i class="fas fa-folder-open"></i> Streak suppression</a><a class="btn-link-pill" href="/blog/2025/bubbleseg-histotripsy-dice-focal/"><i class="fas fa-folder-open"></i> BubbleSeg</a><a class="btn-link-pill" href="/blog/2025/vascflexmap-microvascular-ultrasound/"><i class="fas fa-folder-open"></i> VascFlexMap</a></div>
</div>

<div class="xp-item">
  <div class="xp-head"><span class="xp-role">Undergraduate Researcher</span><span class="xp-date">Feb 2024 – Nov 2024</span></div>
  <div class="xp-org"><b>IIT Gandhinagar</b> · Advisor: Prof. Shanmuganathan Raman</div>
  <ul>
    <li>First-listed author of <b>WavShadow</b> (ICVGIP 2024 Tiny Papers). All four authors contributed equally.</li>
    <li>We used wavelets to predict shadow masks and modified ShadowFormer to restore the image. Shadow-region RMSE on DESOBA fell from <b>13.00 to 10.90</b>.</li>
  </ul>
  <div class="project-links"><span class="status-pill">ICVGIP 2024</span><a class="btn-link-pill" href="/blog/2024/wavshadow-shadow-removal/"><i class="fas fa-folder-open"></i> Project</a><a class="btn-link-pill" href="https://arxiv.org/abs/2411.05747" target="_blank" rel="noopener"><i class="fas fa-file-alt"></i> Paper</a></div>
</div>

## Industry

<div class="xp-item">
  <div class="xp-head"><span class="xp-role">BIIC Graduate</span><span class="xp-date">2026 – present</span></div>
  <div class="xp-org"><b>Barclays</b>, Mumbai</div>
  <ul>
    <li>Applying machine learning and algorithmic methods to equity execution in cash equities, working with execution quantitative researchers.</li>
    <li>Joined through IIT Gandhinagar's Day-0 campus placement.</li>
  </ul>
</div>

<div class="xp-item">
  <div class="xp-head"><span class="xp-role">AI Engineer</span><span class="xp-date">Dec 2023 – Mar 2024</span></div>
  <div class="xp-org"><b>KrishiMandir</b> · Mentors: Mr. Sumeet Mohanty &amp; Mr. Noel Kurien</div>
  <ul>
    <li>Built a ConvNeXt image classifier with heavy data augmentation that reaches <b>99.2% accuracy on 55 classes</b>, starting from only 4 images per class. It replaced the company's OCR-based system.</li>
    <li>Built a visual similarity search system at <b>96% accuracy</b>.</li>
    <li>Benchmarked open-source LLMs and RAG pipelines for Clojure function calling, comparing efficiency and accuracy.</li>
  </ul>
</div>
