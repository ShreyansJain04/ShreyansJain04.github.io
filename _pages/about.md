---
layout: about
title: about
permalink: /
description: "Shreyans Jain builds and evaluates deep-learning systems across diffusion unlearning (TMLR 2026), medical ultrasound (two published Indian patent applications), vision-language pipelines, and shadow removal (ICVGIP 2024)."
current: Execution desk quant in Mumbai · IIT Gandhinagar ’26
stories:
  - project: vdu
    label: Diffusion unlearning · IISc · TMLR 2026
    title: Can a model forget the car and <em>keep the road?</em>
    copy: |
      A broken generator can earn a perfect forgetting score. How do you tell if it forgot just the car?

      **I challenged the reasoning behind the method and proposed the experimental setup.** We measured how often the target appeared and how well the model still drew everything else.

      Compare epochs 7 and 8. The car disappears. How much of the forest is left?
    read: Read the experiment
  - project: streak-suppression
    label: Ultrasound · IEEE SAUS & ISTU 2024 · Published patent app.
    title: Removing streaks at over 440 frames a second
    copy: |
      A therapy beam can obscure the scan used to guide it. To cut inference time, I replaced iterative diffusion with a network that fills in masked streaks.

      To create training pairs, I wrote a generator that added streaks to clean scans. The pipeline improved reconstruction by **13.7 dB on synthetic streak data** and underlies Indian patent application **202621026094 A** (published Apr 2026).
    read: The speed trade-off
  - project: geonli
    label: GeoNLI · Team lead · Inter-IIT 14.0 silver
    title: Which plane did you mean?
    copy: |
      I assembled a team of six for ISRO’s satellite imagery challenge. I took on locating objects because every caption and count depended on it.

      Vision-language models struggle with precise coordinates. **I used segmentation to draw candidate boxes and let the language model choose among them.**

      On VRSBench, GeoNLI reached **31.3%** grounding accuracy at 0.7 IoU. GeoChat scored 19.9%.
    read: How we built it
  - project: wavshadow
    label: WavShadow · ICVGIP 2024 · Tiny Papers
    title: Can you erase the shadow and keep the texture?
    copy: |
      The shadow and the grout both make sharp edges. We used wavelets to help a model tell them apart, then restored the surface under the shadow.

      Our modified ShadowFormer cut shadow-region RMSE by **16% on DESOBA**. The original model did better on ISTD.

      I’m the first-listed author. All four of us contributed equally.
    read: Where it worked
---

**I build and evaluate deep-learning systems across vision, generative models, and medical ultrasound.** Highlights include a **TMLR 2026** paper on diffusion unlearning at IISc, **two published Indian patent applications** and a [**bioRxiv preprint**](https://doi.org/10.64898/2026.02.27.708398) from IIT Gandhinagar’s MUSE Lab, **ICVGIP 2024** (*WavShadow*), and **two Inter-IIT Tech Meet silver medals as team lead** (ISRO and Adobe Research).
