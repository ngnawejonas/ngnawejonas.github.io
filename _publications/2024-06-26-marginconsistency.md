---
title: "Detecting Brittle Decisions for Free: Leveraging Margin Consistency in Deep Robust Classifiers"
authors: "J. Ngnawé, S. Sahoo, Y. Pequignot, F. Precioso, C. Gagné"
collection: publications
category: conferences
permalink: /publication/2024-11-01-margin-consistency
excerpt: 'In margin-consistent robust classifiers, the cheap logit margin preserves the ordering of the intractable input-space margin. Non-robust samples can then be detected without running an adversarial attack on each input, and robust accuracy on a large test set can be estimated from input margins computed on a small subset.'
excerpt_fr: "Lorsqu’un classifieur robuste est cohérent en marge, la marge des logits, peu coûteuse à calculer, préserve l’ordre des marges dans l’espace d’entrée, qui sont, elles, très difficiles à calculer. On peut alors repérer les exemples non robustes sans lancer d’attaque adversariale sur chaque entrée, et estimer la précision robuste sur un grand jeu de test à partir de marges calculées sur un petit sous-ensemble."
selected: 3
short_title: "Margin Consistency"
tagline: "Detecting brittle predictions in robust classifiers using logit margins, without running adversarial attacks."
tagline_fr: "Repérer les décisions fragiles des classifieurs robustes grâce à la marge des logits, sans lancer d’attaque adversariale."
header:
  teaser: publications/margin-consistency-thumb.png
date: 2024-11-01
venue: 'NeurIPS 2024'
slidesurl: 'https://ngnawejonas.github.io/files/Margin_Consistency_slides.pdf'
codeurl: 'https://github.com/ngnawejonas/margin-consistency'
videourl: 'https://youtu.be/bZ-m1lOOS70'
paperurl: 'https://proceedings.neurips.cc/paper_files/paper/2024/hash/29753d93c5fc11167567e5df800308ae-Abstract-Conference.html'
citation: 'Ngnawé, J., Sahoo, S., Pequignot, Y., Precioso, F., & Gagné, C. (2024). Detecting Brittle Decisions for Free: Leveraging Margin Consistency in Deep Robust Classifiers. The Thirty-eighth Annual Conference on Neural Information Processing Systems.'
bibtex: |
  @inproceedings{ngnawe2024marginconsistency,
    title     = {Detecting Brittle Decisions for Free: Leveraging Margin Consistency in Deep Robust Classifiers},
    author    = {Ngnaw{\'e}, Jonas and Sahoo, Sabyasachi and Pequignot, Yann and Precioso, Fr{\'e}d{\'e}ric and Gagn{\'e}, Christian},
    booktitle = {Advances in Neural Information Processing Systems (NeurIPS)},
    year      = {2024}
  }
---

<figure>
  <img src="/images/publications/margin-consistency.png" alt="Schematic contrasting input space and feature space. In input space, samples sit at different distances from a curved decision boundary, with epsilon-balls marking robust and non-robust points; in feature space, the same ordering of distances is preserved.">
  <figcaption><i>Margin consistency</i>: when a robust model preserves the ordering between input-space margins and logit margins, the cheap logit margin can stand in for the intractable input margin to flag brittle decisions.</figcaption>
</figure>

Despite extensive research on adversarial training strategies to improve robustness, the decisions of even the most robust deep learning models can still be quite sensitive to imperceptible perturbations, creating serious risks when deploying them for high-stakes real-world applications. While detecting such cases may be critical, evaluating a model's vulnerability at a per-instance level using adversarial attacks is computationally too intensive and unsuitable for real-time deployment scenarios. The input space margin is the exact score to detect non-robust samples and is intractable for deep neural networks. This paper introduces the concept of margin consistency -- a property that links the input space margins and the logit margins in robust models -- for efficient detection of vulnerable samples. First, we establish that margin consistency is a necessary and sufficient condition to use a model's logit margin as a score for identifying non-robust samples. Next, through comprehensive empirical analysis of various robustly trained models on CIFAR10 and CIFAR100 datasets, we show that they indicate strong margin consistency with a strong correlation between their input space margins and the logit margins. Then, we show that we can effectively use the logit margin to confidently detect brittle decisions with such models and accurately estimate robust accuracy on an arbitrarily large test set by estimating the input margins only on a small subset. Finally, we address cases where the model is not sufficiently margin-consistent by learning a pseudo-margin from the feature representation. Our findings highlight the potential of leveraging deep representations to efficiently assess adversarial vulnerability in deployment scenarios.
