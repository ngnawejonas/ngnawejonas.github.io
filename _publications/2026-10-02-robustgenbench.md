---
title: "RobustGenBench: Benchmarking Robust Generalization to Unforeseen Adversarial and Common Perturbations in Vision Models and Vision-Enabled LLMs"
authors: "M. Heuillet, J. Ngnawé, Y. Pequignot, R. Bhagwatkar, A. Larouche, I. Rish, C. Gagné, O. Ahmad, A. Durand"
collection: publications
category: conferences
permalink: /publication/2026-robustgenbench
excerpt: 'A benchmark of six classification datasets with a shared protocol covering common corruptions and ℓ1, ℓ2 and ℓ∞ adversarial perturbations. It releases 147,020 pre-computed adversarial images so that any model, including API-only ones, can be evaluated without a GPU, alongside a robust fine-tuning study of 40 backbones and an evaluation of four vision-enabled LLMs.'
excerpt_fr: "Un banc d’essai de six jeux de données de classification, avec un protocole commun couvrant les corruptions courantes et les perturbations adversariales ℓ1, ℓ2 et ℓ∞. Il met à disposition 147 020 images adversariales précalculées, ce qui permet d’évaluer sans GPU n’importe quel modèle, y compris ceux accessibles uniquement par API. S’y ajoutent une étude du réglage fin robuste de 40 architectures et l’évaluation de quatre LLM dotés de capacités visuelles."
date: 2026-10-02
header:
  teaser: publications/robustgenbench-thumb.svg
selected: 4
short_title: "RobustGenBench"
tagline: "Enabling GPU-free robustness evaluation of vision models and vision-enabled LLMs, including API-only models, through 147,020 precomputed adversarial images."
tagline_fr: "Évaluer sans GPU la robustesse des modèles de vision et des LLM dotés de capacités visuelles, y compris ceux accessibles uniquement par API, grâce à 147 020 images adversariales précalculées."
venue: 'NeurIPS 2026, Evaluations and Datasets Track'
posterurl: 'https://neurips.cc/virtual/2026/loc/sydney/poster/139536'
citation: 'Heuillet, M., Ngnawé, J., Pequignot, Y., Bhagwatkar, R., Larouche, A., Rish, I., Gagné, C., Ahmad, O., & Durand, A. (2026). RobustGenBench: Benchmarking Robust Generalization to Unforeseen Adversarial and Common Perturbations in Vision Models and Vision-Enabled LLMs. NeurIPS 2026, Evaluations and Datasets Track.'
bibtex: |
  @inproceedings{heuillet2026robustgenbench,
    title     = {RobustGenBench: Benchmarking Robust Generalization to Unforeseen Adversarial and Common Perturbations in Vision Models and Vision-Enabled LLMs},
    author    = {Heuillet, M. and Ngnaw{\'e}, Jonas and Pequignot, Yann and Bhagwatkar, R. and Larouche, A. and Rish, I. and Gagn{\'e}, Christian and Ahmad, O. and Durand, A.},
    booktitle = {Advances in Neural Information Processing Systems (NeurIPS), Evaluations and Datasets Track},
    year      = {2026}
  }
---

RobustGenBench is a benchmark for robust generalization to unforeseen adversarial and common perturbations, covering vision models and vision-enabled large language models. It provides six classification datasets with fixed splits and a shared evaluation protocol, and releases pre-computed adversarial images so that models can be evaluated without a GPU, including models available only through an API.

Accepted at **NeurIPS 2026, Evaluations and Datasets Track**. Poster: Thursday, December 10, 2026, Sydney — [NeurIPS page](https://neurips.cc/virtual/2026/loc/sydney/poster/139536).
