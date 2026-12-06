---
id: qrjb7yfn5c
title: "Which libraries and tools do you use for fine-tuning?"
---

- Hugging Face Transformers with PEFT (LoRA and QLoRA adapters) and TRL (SFT, DPO and other trainers) are the standard stack, with bitsandbytes for quantization.
- Axolotl, LLaMA-Factory and Unsloth wrap these with configuration-driven training, and Unsloth adds optimized kernels for speed and memory.
- Use Accelerate, FSDP or DeepSpeed for multi-GPU runs, and an experiment tracker (Weights and Biases, MLflow) to log hyperparameters, data versions and metrics.
