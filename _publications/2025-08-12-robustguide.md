---
title: "A Guide to Robust Generalization: The Impact of Architecture, Pre-training, and Optimization Strategy"
authors: "M. Heuillet, R. Bhagwatkar, J. Ngnawé, Y. Pequignot, A. Larouche, C. Gagné, I. Rish, O. Ahmad, A. Durand"
collection: publications
category: workshops
permalink: /publication/2025-08-12-robust-generalization-guide
excerpt: 'An empirical study of robust fine-tuning across 6 datasets, 40 pretrained architectures, 2 specialized losses and 3 adaptation protocols (1,440 training configurations). Convolutional networks pretrained in a supervised manner on large datasets often perform best, confirming some prior design assumptions and challenging others.'
excerpt_fr: "Une étude empirique du réglage fin robuste portant sur 6 jeux de données, 40 architectures préentraînées, 2 fonctions de perte spécialisées et 3 protocoles d’adaptation, soit 1 440 configurations d’entraînement. Les réseaux convolutifs préentraînés de façon supervisée sur de grands jeux de données obtiennent souvent les meilleurs résultats, ce qui confirme certaines hypothèses de conception et en remet d’autres en cause."
header:
  teaser: publications/robust-generalization-guide-thumb.png
date: 2025-08-12
venue: 'NeurIPS 2025 Reliable ML Workshop'
paperurl: 'https://arxiv.org/abs/2508.14079'
citation: 'Heuillet, M., Bhagwatkar, R., Ngnawé, J., Pequignot, Y., Larouche, A., Gagné, C., Rish, I., Ahmad, O., & Durand, A. (2025). A Guide to Robust Generalization: The Impact of Architecture, Pre-training, and Optimization Strategy. arXiv preprint arXiv:2508.14079.'
bibtex: |
  @article{heuillet2025robustguide,
    title   = {A Guide to Robust Generalization: The Impact of Architecture, Pre-training, and Optimization Strategy},
    author  = {Heuillet, M. and Bhagwatkar, R. and Ngnaw{\'e}, Jonas and Pequignot, Yann and Larouche, A. and Gagn{\'e}, Christian and Rish, I. and Ahmad, O. and Durand, A.},
    journal = {arXiv preprint arXiv:2508.14079},
    year    = {2025}
  }
---

<figure>
  <img src="/images/publications/robust-generalization-guide.png" alt="Scatter plot of average robust accuracy against average clean accuracy across training configurations, with marker shape, size, colour and outline encoding model type, model size, pre-training strategy and loss function.">
  <figcaption>1,440 training configurations across 6 datasets and 40 pretrained architectures, plotted as clean vs. robust accuracy. Marker shape, size, fill and outline encode architecture type, size, pre-training strategy and loss.</figcaption>
</figure>

Deep learning models operating in the image domain are vulnerable to small input perturbations. For years, robustness to such perturbations was pursued by training models from scratch (i.e., with random initializations) using specialized loss objectives. Recently, robust fine-tuning has emerged as a more efficient alternative: instead of training from scratch, pretrained models are adapted to maximize predictive performance and robustness. To conduct robust fine-tuning, practitioners design an optimization strategy that includes the model update protocol (e.g., full or partial) and the specialized loss objective. Additional design choices include the architecture type and size, and the pretrained representation. These design choices affect robust generalization, which is the model's ability to maintain performance when exposed to new and unseen perturbations at test time. Understanding how these design choices influence generalization remains an open question with significant practical implications. In response, we present an empirical study spanning 6 datasets, 40 pretrained architectures, 2 specialized losses, and 3 adaptation protocols, yielding 1,440 training configurations and 7,200 robustness measurements across five perturbation types. To our knowledge, this is the most diverse and comprehensive benchmark of robust fine-tuning to date. While attention-based architectures and robust pretrained representations are increasingly popular, we find that convolutional neural networks pretrained in a supervised manner on large datasets often perform best. Our analysis both confirms and challenges prior design assumptions, highlighting promising research directions and offering practical guidance.
