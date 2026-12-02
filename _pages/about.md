---
permalink: /
title: ""
excerpt: ""
author_profile: true
redirect_from: 
  - /about/
  - /about.html
---

{% if site.google_scholar_stats_use_cdn %}
{% assign gsDataBaseUrl = "https://cdn.jsdelivr.net/gh/" | append: site.repository | append: "@" %}
{% else %}
{% assign gsDataBaseUrl = "https://raw.githubusercontent.com/" | append: site.repository | append: "/" %}
{% endif %}
{% assign url = gsDataBaseUrl | append: "google-scholar-stats/gs_data_shieldsio.json" %}

<span class='anchor' id='about-me'></span>

Hi, I’m Pengxiang Fu (付鹏翔). I am a master's student in Biomedical Engineering at [ShanghaiTech University](https://www.shanghaitech.edu.cn/), working at [IDEA Lab](https://idea.bme.shanghaitech.edu.cn/) under the supervision of [Prof. Dinggang Shen](https://bme.shanghaitech.edu.cn/bme_en/2021/0205/c8252a85165/page.htm).

My research focuses on **medical image analysis** and **fetal brain atlas construction**.


# 🔥 News
- *2026.11*: &nbsp;🎉 荣获 **第十五届“挑战杯”中国大学生创业计划竞赛主体赛全国一等奖**。
- *2026.11*: &nbsp;🎉 One paper was accepted by *Expert Systems with Applications (ESWA)*. <span class="metric-highlight">IF = 9.4</span>.
- *2026.07*: Joined [IDEA Lab](http://idea.bme.shanghaitech.edu.cn/) at [ShanghaiTech University](https://www.shanghaitech.edu.cn/) under the supervision of [Prof. Dinggang Shen](https://bme.shanghaitech.edu.cn/bme_en/2021/0205/c8252a85165/page.htm).
- *2025.04*: &nbsp;🎉 One paper was accepted by IJCNN 2025.

<span class='anchor' id='publications'></span>

# 📝 Recent Work

<p style="margin-top:-0.4rem;font-size:0.85em;color:#666;"><sup>*</sup> Corresponding author; <sup>†</sup> Equal contribution.</p>

<div style="display:flex;gap:1rem;align-items:flex-start;flex-wrap:wrap;margin:0.5rem 0 1.5rem;">
  <img src="/images/relate-framework.png" alt="ReLaTe framework for fetal brain atlas construction" style="display:block;flex:1 1 320px;width:45%;max-width:45%;min-width:280px;aspect-ratio:16/9;object-fit:contain;background:#fff;margin:0;border-radius:12px;">
  <div style="flex:1 1 320px;min-width:280px;">
    <p style="margin:0;"><strong>ReLaTe: Registration-Driven Multi-Scale Latent-Space Optimization for Temporally Consistent Fetal Brain Atlas Construction</strong><br>
    <u><strong>Pengxiang Fu</strong></u><sup>†</sup>, Kai Zhang<sup>†</sup>, Shijie Huang, Fangmei Zhu, Zhongxiang Ding, Dinggang Shen<sup>*</sup><br>
    <em>In preparation.</em></p>
    <p style="margin:0.65rem 0 0;font-size:0.9em;">We propose ReLaTe, a registration-driven framework that combines multi-scale latent-space optimization and temporal refinement to construct anatomically detailed, temporally consistent fetal brain atlases. We publicly release paired T2-weighted MRI and tissue segmentation atlases spanning 22–37 gestational weeks to support spatial normalization and broader research on fetal brain development.</p>
    <div class="paper-actions">
      <a href="https://github.com/pengxiang-fu/ReLaTe/" class="paper-action" target="_blank" rel="noopener noreferrer"><i class="fab fa-github" aria-hidden="true"></i>&nbsp;GitHub</a>
    </div>
  </div>
</div>

<div style="display:flex;gap:1rem;align-items:flex-start;flex-wrap:wrap;margin:0.5rem 0 1.5rem;">
  <img src="/images/bone-detr-architecture-v2.png" alt="Bone-DETR overall architecture, Global Structure Guidance Module, and Adaptive Progressive Memory" style="display:block;flex:1 1 320px;width:45%;max-width:45%;min-width:280px;aspect-ratio:16/9;object-fit:contain;background:#fff;margin:0;border-radius:12px;">
  <div style="flex:1 1 320px;min-width:280px;">
    <p style="margin:0;"><strong>Bone-DETR: Skeletal Context and Progressive Memory for Extremity Fracture Localization</strong><br>
    <u><strong>Pengxiang Fu</strong></u>, Bin Guan<sup>*</sup>, Jinkun Yao<br>
    <em>Expert Systems with Applications (ESWA), 2026</em>. <span class="metric-highlight">IF = 9.4</span>.</p>
    <p style="margin:0.65rem 0 0;font-size:0.9em;">Bone-DETR addresses limited global context and underused multi-depth features in extremity fracture localization. By introducing Global Structure Guidance and Adaptive Progressive Memory, it improves fracture localization in X-ray images, with consistent gains on lower-limb and pediatric wrist datasets.</p>
    <div class="paper-actions">
    <a href="https://www.sciencedirect.com/science/article/pii/S0957417426041692" class="paper-action" target="_blank" rel="noopener noreferrer">Paper</a>
    <details class="paper-bibtex">
      <summary class="paper-action">BibTeX</summary>
      <pre><code>@article{fu2026bone,
  title={Bone-DETR: Skeletal Context and Progressive Memory for Extremity Fracture Localization},
  author={Fu, Pengxiang and Guan, Bin and Yao, Jinkun},
  journal={Expert Systems with Applications},
  pages={135267},
  year={2026},
  publisher={Elsevier}
}</code></pre>
    </details>
    </div>
  </div>
</div>

<div style="display:flex;gap:1rem;align-items:flex-start;flex-wrap:wrap;margin:0.5rem 0 1.5rem;">
  <img src="/images/ijcnn-2025-overview-results.png" alt="Sender-receiver framework and experimental results for predefined-time synchronization control" style="display:block;flex:1 1 320px;width:45%;max-width:45%;min-width:280px;aspect-ratio:16/9;object-fit:contain;background:#fff;margin:0;border-radius:12px;">
  <div style="flex:1 1 320px;min-width:280px;">
    <p style="margin:0;"><strong>Predefined-Time Synchronization Control of Fractional-Order Multi-modal Memristive Neural Networks</strong><br>
    Mengwei Niu<sup>†</sup>, <u><strong>Pengxiang Fu</strong></u><sup>†</sup>, Hui Zhao<sup>*</sup>, Sijie Niu, Xizhan Gao, Mingwen Zheng, Lixiang Li<br>
    <em>2025 International Joint Conference on Neural Networks (IJCNN 2025)</em></p>
    <p style="margin:0.65rem 0;font-size:0.9em;">We address the challenge of achieving synchronization within a user-defined time bound in fractional-order multi-modal memristive neural networks. By introducing a predefined-time stability theorem and a feedback controller, we enable flexible synchronization timing and demonstrate its application to signal encryption and decryption.</p>
    <div class="paper-actions">
    <a href="https://doi.org/10.1109/IJCNN64981.2025.11228438" class="paper-action" target="_blank" rel="noopener noreferrer">Paper</a>
    <details class="paper-bibtex">
      <summary class="paper-action">BibTeX</summary>
      <pre><code>@inproceedings{niu2025predefined,
  title = {Predefined-Time Synchronization Control of Fractional-Order Multi-modal Memristive Neural Networks},
  author = {Niu, Mengwei and Fu, Pengxiang and Zhao, Hui and Niu, Sijie and Gao, Xizhan and Zheng, Mingwen and Li, Lixiang},
  booktitle = {2025 International Joint Conference on Neural Networks (IJCNN)},
  year = {2025},
  pages = {1--8},
  doi = {10.1109/IJCNN64981.2025.11228438}
}</code></pre>
    </details>
    </div>
  </div>
</div>

<span class='anchor' id='funding'></span>

# 💰 Funding

- *2024*: National Undergraduate Innovation and Entrepreneurship Training Program of China (**National-Level Project**, **Project Leader**, <span class="metric-highlight">CNY 10,000.00</span>)

<span class='anchor' id='patents'></span>

# 🔬 Patents

## CN Invention Patents

- *2025*: 一种基于分数阶忆阻神经网络的信号加解密方法及系统 (**进入实质审查**, **第二发明人（学生第一发明人）**)
- *2024*: 基于四维忆阻混沌系统的图像加密与检索方法、系统 (**进入实质审查**, **第三发明人**)

## CN Utility Model Patents

- *2025*: 一种低功耗多模态智能花卉养护装置 (**授权**, **第一发明人**)

<span class='anchor' id='scholarships'></span>

# Scholarships

- *2026*: [Song Jian](https://baike.baidu.com/item/%E5%AE%8B%E5%81%A5/19084) Scholarship (<span class="metric-highlight">CNY 10,000.00</span>) — awarded annually to <span class="metric-highlight">10</span> students across the University of Jinan.
- *2026*: UJN First-Class Scholarship (<span class="metric-highlight">CNY 1,000.00</span>)
- *2025*: Runsheng Career Scholarship and Grant (<span class="metric-highlight">CNY 5,000.00</span>) — awarded annually to <span class="metric-highlight">20</span> students across the University of Jinan.
- *2025*: UJN First-Class Scholarship (<span class="metric-highlight">CNY 1,000.00</span>)
- *2024*: National Scholarship of China (<span class="metric-highlight">CNY 10,000.00</span>)
- *2024*: UJN First-Class Scholarship (<span class="metric-highlight">CNY 1,000.00</span>)
- *2023*: UJN First-Class Scholarship (<span class="metric-highlight">CNY 1,000.00</span>)
- *2022*: UJN First-Class Scholarship (<span class="metric-highlight">CNY 1,000.00</span>)

<span class='anchor' id='honors'></span>

# 🎖 Honors

- *2026*: <span class="metric-highlight"><strong>National First Prize</strong></span> **(Main Competition), 15th “Challenge Cup” China College Students’ Entrepreneurship Competition** — *《掌测宝——国内首台纸基果蔬农残高精准现场即时检测仪》* (China’s <span class="metric-highlight"><strong>first</strong></span> high-precision, paper-based, on-site rapid detector for pesticide residues in fruits and vegetables). **Participant**.
- *2026*: **UJN Outstanding Graduate**
- *2026*: **UJN Outstanding Graduation Thesis**
- *2025.12*: **“UJN Star” Recognition**, University of Jinan — university-wide honor awarded to <span class="metric-highlight">20</span> students each year.
- *2021–2026*: **University-Level Honors**, University of Jinan — received nearly <span class="metric-highlight">30</span> university-level honors during undergraduate study, including Outstanding Student, Outstanding Student Cadre, Advanced Individual in Social Work, Outstanding Young Volunteer, Outstanding League Cadre, and Outstanding League Member.

# 📖 Education
- <img class="education-logo" src="/images/shanghaitech-emblem.png" alt="ShanghaiTech University logo"> **2026–Present**, M.Sc. student in Biomedical Engineering, [ShanghaiTech University](https://www.shanghaitech.edu.cn/), [IDEA Lab](http://idea.bme.shanghaitech.edu.cn/). Supervisor: [Prof. Dinggang Shen](https://bme.shanghaitech.edu.cn/bme_en/2021/0205/c8252a85165/page.htm).
- <img class="education-logo" src="/images/university-of-jinan-logo.png" alt="University of Jinan logo"> **2021–2026**, B.Eng. in Computer Science and Technology, [University of Jinan](https://www.ujn.edu.cn/). Undergraduate research supervisors: [Prof. Hui Zhao](https://yjs.ujn.edu.cn/info/1212/13116.htm) and [Prof. Bin Guan](https://space.bilibili.com/52502322). Prof. Guan is also a well-known <a href="https://www.counter-strike.net/"><img src="https://cdn.fastly.steamstatic.com/apps/csgo/images/csgo_react/global/logo_cs_sm_blk.svg" alt="" aria-hidden="true" style="height:1em;width:auto;vertical-align:-0.15em;margin-right:0.2em;">Counter-Strike</a> content creator.

<div class="visitor-count" style="margin-top:2rem;" aria-live="polite">
  <span id="busuanzi_container_site_uv"><i class="fas fa-user" aria-hidden="true"></i> Visitors <span id="busuanzi_value_site_uv">—</span></span>
</div>
<script src="/assets/js/visitor-count.js" defer></script>
