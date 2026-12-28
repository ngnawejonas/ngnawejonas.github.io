---
title: "A Layer Selection Approach to Test Time Adaptation"
authors: "S. Sahoo, M. ElAraby, J. Ngnawé, Y. Pequignot, F. Precioso, C. Gagné"
collection: publications
category: conferences
permalink: /publication/2025-02-23-layer-selection
excerpt: 'Layerwise Early Stopping (LEAST): a label-free, gradient-based metric decides when each layer should stop adapting at test time, improving existing test-time adaptation methods while limiting forgetting of pretrained features.'
excerpt_fr: "Layerwise Early Stopping (LEAST) : un critère fondé sur les gradients, qui ne nécessite pas d’étiquettes, décide quand chaque couche doit cesser de s’adapter au moment du test. La méthode améliore les approches existantes d’adaptation au moment du test tout en limitant l’oubli des représentations apprises au préentraînement."
header:
  teaser: publications/layer-selection-thumb.png
date: 2025-02-23
venue: 'AAAI 2025'
paperurl: 'https://arxiv.org/abs/2404.03784v2'
citation: 'Sahoo, S., ElAraby, M., Ngnawé, J., Pequignot, Y. B., Precioso, F., & Gagné, C. (2025, April). A layer selection approach to test time adaptation. In Proceedings of the AAAI Conference on Artificial Intelligence (Vol. 39, No. 19, pp. 20237-20245).'
bibtex: |
  @inproceedings{sahoo2025layerselection,
    title     = {A Layer Selection Approach to Test Time Adaptation},
    author    = {Sahoo, Sabyasachi and ElAraby, M. and Ngnaw{\'e}, Jonas and Pequignot, Yann B. and Precioso, Fr{\'e}d{\'e}ric and Gagn{\'e}, Christian},
    booktitle = {Proceedings of the AAAI Conference on Artificial Intelligence},
    volume    = {39},
    number    = {19},
    pages     = {20237--20245},
    year      = {2025}
  }
---

<figure>
  <img src="/images/publications/layer-selection.png" alt="Diagram of a deep model whose layers are marked per test batch as adapting or frozen, across two reset windows, so that only the layers benefiting from adaptation keep updating.">
  <figcaption>Layerwise Early Stopping (LEAST): at test time each layer keeps adapting only while its gradients indicate the new features help, so adaptation stays restricted to the layers that benefit from it.</figcaption>
</figure>

Test Time Adaptation (TTA) addresses the problem of distribution shift by enabling pretrained models to learn new features on an unseen domain at test time. However, it poses a significant challenge to maintain a balance between learning new features and retaining useful pretrained features. In this paper, we propose Layerwise EArly STopping (LEAST) for TTA to address this problem. The key idea is to stop adapting individual layers during TTA if the features being learned do not appear beneficial for the new domain. For that purpose, we propose using a novel gradient-based metric to measure the relevance of the current learnt features to the new domain without the need for supervised labels. More specifically, we propose to use this metric to determine dynamically when to stop updating each layer during TTA. This enables a more balanced adaptation, restricted to layers benefiting from it, and only for a certain number of steps. Such an approach also has the added effect of limiting the forgetting of pretrained features useful for dealing with new domains. Through extensive experiments, we demonstrate that Layerwise Early Stopping improves the performance of existing TTA approaches across multiple datasets, domain shifts, model architectures, and TTA losses.