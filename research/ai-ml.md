# AI/ML Learning Path — Verified GitHub Repos + Cert Research

**Correction to plan:** AWS Certified Machine Learning – Specialty is **retired** — last bookable day was 2026-03-31 (verified via live AWS cert page). Replacement: **AWS Certified Machine Learning Engineer – Associate (MLA-C01)**. Google Professional ML Engineer is still current, refreshed for 2026 (Gemini Enterprise Agent Platform / GenAI content). **New target: Google Professional ML Engineer + AWS ML Engineer Associate (MLA-C01)**, not AWS ML Specialty.

All repos verified live via `gh api` for star count, description, last-push, archive status on 2026-07-03.

---

## FOUNDATION

### 1. microsoft/ML-For-Beginners
- URL: https://github.com/microsoft/ML-For-Beginners
- Stars: 87,633 | Pushed: 2026-07-02 | Not archived
- Description: "12 weeks, 26 lessons, 52 quizzes, classic Machine Learning for all"
- Why quality: Real lesson structure with graded quizzes per lesson. Verified dirs: `1-Introduction`, `2-Regression`, `3-Web-App`, `4-Classification`, `5-Clustering`, `6-NLP`, `7-TimeSeries`, `8-Reinforcement`, `9-Real-World`, plus standalone `PyTorch_Fundamentals.ipynb`.
- Stage: Foundation | Maps to: prerequisite for both certs

### 2. trekhleb/homemade-machine-learning
- URL: https://github.com/trekhleb/homemade-machine-learning
- Stars: 24,633 | Pushed: 2025-11-23 | Not archived
- Description: "Python examples of popular machine learning algorithms with interactive Jupyter demos and math being explained"
- Why quality: Implements algorithms (linear/logistic regression, k-means, kNN, neural nets) from scratch in NumPy with math spelled out. Verified dirs: `notebooks/`, `homemade/`.
- Stage: Foundation | Maps to: math/algorithm fundamentals

---

## INTERMEDIATE

### 3. ageron/handson-ml3
- URL: https://github.com/ageron/handson-ml3
- Stars: 13,582 | Pushed: 2026-05-19 | Not archived
- Description: "A series of Jupyter notebooks that walk you through the fundamentals of ML/DL in Python using Scikit-Learn, Keras and TensorFlow 2."
- Why quality: Companion code to Géron's O'Reilly book. Verified 19 numbered notebooks: `01_the_machine_learning_landscape.ipynb` → `19_training_and_deploying_at_scale.ipynb` (SVMs, trees/ensembles, CNNs, RNNs, autoencoders/GANs, RL, production deployment).
- Stage: Intermediate

### 4. d2l-ai/d2l-en
- URL: https://github.com/d2l-ai/d2l-en
- Stars: 29,093 | Pushed: 2024-08-18 (⚠️ UNVERIFIED as actively maintained — ~23mo stale) | Not archived
- Description: "Interactive deep learning book with multi-framework code, math, and discussions. Adopted at 500 universities (Stanford, MIT, Harvard, Cambridge)."
- Why quality: Math derivation + runnable code (PyTorch/TF/JAX) for every concept; real university textbook.
- Stage: Intermediate (reference text despite low recent activity)

---

## ADVANCED

### 5. mrdbourke/pytorch-deep-learning
- URL: https://github.com/mrdbourke/pytorch-deep-learning
- Stars: 18,279 | Pushed: 2026-02-11 | Not archived
- Description: "Materials for the Learn PyTorch for Deep Learning: Zero to Mastery course."
- Why quality: 10 sequential notebooks `00_pytorch_fundamentals.ipynb` → `09_pytorch_model_deployment.ipynb` (tensors, custom datasets, transfer learning, experiment tracking, deployment) + `going_modular/` for production code structure.
- Companion video: first ~25h free on YouTube; full course at learnpytorch.io / Zero to Mastery Academy.
- Stage: Advanced | Maps to: PyTorch skill named explicitly in Google PMLE exam guide §2.2 and AWS MLA-C01 Task 2.2

### 6. karpathy/nn-zero-to-hero
- URL: https://github.com/karpathy/nn-zero-to-hero
- Stars: 23,369 | Pushed: 2024-08-18 (⚠️ stale but timeless content) | Not archived
- Description: "Neural Networks: Zero to Hero"
- Why quality: Karpathy building backprop, a language model, and GPT from raw Python/PyTorch.
- Companion video: https://www.youtube.com/playlist?list=PLAqhIrjkxbuWI23v9cThsA9GvCAUhRvKZ
- Stage: Advanced (deep theory)

### 7. huggingface/course
- URL: https://github.com/huggingface/course
- Stars: 4,032 | Pushed: 2026-05-28 | Not archived
- Description: "The Hugging Face course on Transformers"
- Why quality: Written by the `transformers` library team. Verified `chapters/` dir with hands-on Colab-linked notebooks (tokenizers, fine-tuning, deployment).
- Stage: Advanced — NLP specialization | Maps to: Google PMLE §1.2/§3.2, AWS MLA-C01 Task 2.2 (fine-tuning pretrained models)

### 8. roboflow/notebooks
- URL: https://github.com/roboflow/notebooks
- Stars: 9,523 | Pushed: 2026-06-25 | Not archived
- Description: "Tutorials on SOTA computer vision models — ResNet through RF-DETR, YOLO11, SAM 3, Qwen3-VL."
- Why quality: Genuinely current 2026-era CV coverage, not stale ResNet-only content.
- Stage: Advanced — CV specialization (alternative to NLP track)

---

## CERT-PREP

Cert-prep repos in this space are small personal-notes projects — reporting real numbers, not inflating quality.

### 9. artreimus/notes-aws-machine-learning
- URL: https://github.com/artreimus/notes-aws-machine-learning
- Stars: 23 | Pushed: 2026-05-16 | Not archived
- Description: "Exam Notes for AWS Certified Machine Learning Engineer - Associate (MLA-C01)"
- Stage: Cert-prep | Maps to: AWS MLA-C01

### 10. zabir-nabil/gcp-ml-certification
- URL: https://github.com/zabir-nabil/gcp-ml-certification
- Stars: 35 | Pushed: 2024-01-11 (⚠️ stale, domains structurally unchanged) | Not archived
- Description: "A study guide for preparing for the GCP Professional Machine Learning Certification in one week or less."
- Stage: Cert-prep | Maps to: Google Professional ML Engineer

(Verified but excluded: `JShollaj/AWS-Machine-Learning` — 117 stars, targets the now-closed Specialty exam, not useful going forward. `jwalsh/aif-c01` — 67 stars, active, AI Practitioner-adjacent.)

---

## Certification objectives — verified from official primary sources

**Google Professional ML Engineer** (official PDF exam guide, services.google.com): 6 sections — Architecting low-code AI solutions (~13%), Collaborating to manage data/models (~16%), Scaling prototypes into ML models (~21%), Serving and scaling models (~20%), Automating/orchestrating ML pipelines (~18%), Monitoring AI solutions (~13%). 2026 update centers on Gemini Enterprise Agent Platform (successor branding to Vertex AI), BigQuery ML/AutoML, fine-tuning Gemini/Imagen/Veo, and gen-AI-specific risk areas (LLM-as-judge eval, prompt injection/data exfiltration, Model Armor).

**AWS Certified Machine Learning Engineer – Associate (MLA-C01)** (official PDF exam guide, d1.awsstatic.com): 50 scored + 15 unscored questions, 130 min, pass 720/1000 scaled. Four domains: Data Preparation for ML (28%), ML Model Development (26%), Deployment and Orchestration of ML Workflows (22%), ML Solution Monitoring/Maintenance/Security (24%). Targets SageMaker (Data Wrangler, Feature Store, Clarify, Model Monitor, JumpStart), Bedrock, standard AWS data/CI-CD. Explicitly out of scope: full end-to-end ML solution design, deep NLP/CV specialization, model quantization — narrower/more implementation-focused than the old Specialty exam.

**DeepLearning.AI lineup** (deeplearning.ai/courses): Andrew Ng's **Machine Learning Specialization** (95h21m, Stanford Online, beginner) and **Deep Learning Specialization** (127h31m, intermediate — CNNs/RNNs/LSTMs/Transformers) both still live, unchanged in structure. Platform has expanded heavily into GenAI (124 total courses: 58 GenAI Applications, 46 Prompt Engineering). Both core specializations remain accurate targets.

**Bottom line:** Google Professional ML Engineer is the more currently-relevant credential — actively maintained, broader scope (full MLOps + GenAI lifecycle). AWS MLA-C01 is the only currently-bookable AWS ML cert, but narrower than either the old Specialty or Google PMLE.
