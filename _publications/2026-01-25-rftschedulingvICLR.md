---
title: "Robust Fine-Tuning from Non-Robust Pretrained Models: Mitigating Suboptimal Transfer With Epsilon-Scheduling"
authors: "J. Ngnawé, M. Heuillet, S. Sahoo, Y. Pequignot, O. Ahmad, A. Durand, F. Precioso, C. Gagné"
collection: publications
category: conferences
permalink: /publication/2025-09-27-epsilon-scheduling
excerpt: 'Fine-tuning non-robust pretrained models with a robust objective can impede task adaptation early in training and lead to *suboptimal transfer*. *Epsilon-Scheduling*, a schedule over the perturbation strength used during training, prevents it and consistently improves *expected robustness* across six pretrained models and five datasets.'
excerpt_fr: "Le réglage fin de modèles préentraînés non robustes avec un objectif robuste peut freiner l’adaptation à la tâche en début d’entraînement et mener à un *transfert sous-optimal*. L’*Epsilon-Scheduling*, qui fait varier l’intensité de la perturbation au fil de l’entraînement, évite ce phénomène et améliore systématiquement la *robustesse attendue* sur six modèles préentraînés et cinq jeux de données."
selected: 2
short_title: "Epsilon-Scheduling"
tagline: "Mitigating suboptimal transfer in robust fine-tuning of non-robust pretrained models by scheduling the adversarial perturbation strength."
tagline_fr: "Atténuer le transfert sous-optimal lors du réglage fin robuste de modèles préentraînés non robustes, en planifiant l’intensité de la perturbation adversariale."
header:
  teaser: publications/epsilon-scheduling-thumb.png
date: 2026-01-25
venue: 'ICLR 2026'
paperurl: 'https://arxiv.org/abs/2509.23325'
codeurl: 'https://github.com/ngnawejonas/EpsilonScheduling'
citation: 'Ngnawé, J., Heuillet, M., Sahoo, S., Pequignot, Y., Ahmad, O., Durand, A., Precioso, F., & Gagné, C. (2026). Robust Fine-Tuning from Non-Robust Pretrained Models: Mitigating Suboptimal Transfer With Epsilon-Scheduling. The Fourteenth International Conference on Learning Representations (ICLR 2026).'
bibtex: |
  @inproceedings{ngnawe2026epsilonscheduling,
    title     = {Robust Fine-Tuning from Non-Robust Pretrained Models: Mitigating Suboptimal Transfer With Epsilon-Scheduling},
    author    = {Ngnaw{\'e}, Jonas and Heuillet, M. and Sahoo, Sabyasachi and Pequignot, Yann and Ahmad, O. and Durand, A. and Precioso, Fr{\'e}d{\'e}ric and Gagn{\'e}, Christian},
    booktitle = {International Conference on Learning Representations (ICLR)},
    year      = {2026}
  }
---

An earlier version of this work appeared at the [NeurIPS 2025 Reliable ML Workshop](https://reliablemlworkshop.github.io/) under the title "Robust Fine-Tuning from Non-Robust Pretrained Models: Mitigating Suboptimal Transfer With Adversarial Scheduling".

<figure>
  <img src="/images/publications/epsilon-scheduling.png" alt="Clean accuracy of Swin and ViT models fine-tuned with a robust objective, plotted against perturbation strength for five datasets. Accuracy degrades sharply as perturbation strength grows, by up to 76 points on Aircraft.">
  <figcaption>Fine-tuning non-robust pretrained models with a robust objective degrades clean accuracy far beyond what the perturbation strength should cost — <i>suboptimal transfer</i>. On harder datasets the drop is severe enough to count as transfer failure.</figcaption>
</figure>

Fine-tuning pretrained models is a standard and effective workflow in modern machine learning. However, robust fine-tuning (RFT), which aims to simultaneously achieve adaptation to a downstream task and robustness to adversarial examples, remains challenging. Despite the abundance of non-robust pretrained models in open-source repositories, their potential for RFT is less understood. We address this knowledge gap by systematically examining RFT from such non-robust models. Our experiments reveal that fine-tuning non-robust models with a robust objective, even under small perturbations, can lead to poor performance, a phenomenon that we dub _suboptimal transfer_. In challenging scenarios (eg, difficult tasks, high perturbation), the resulting performance can be so low that it may be considered a transfer failure. We find that fine-tuning using a robust objective impedes task adaptation at the beginning of training and eventually prevents optimal transfer. However, we propose a novel heuristic, _Epsilon-Scheduling_, a schedule over perturbation strength used during training that promotes optimal transfer. Additionally, we introduce _expected robustness_, a metric that captures performance across a range of perturbations, providing a more comprehensive evaluation of the accuracy-robustness trade-off for diverse models at test time. Extensive experiments on a wide range of configurations (six pretrained models and five datasets) show that _Epsilon-Scheduling_ successfully prevents _suboptimal transfer_ and consistently improves expected robustness.