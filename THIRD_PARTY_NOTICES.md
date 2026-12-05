# Third-party notices

AI IMAGE BADGE includes third-party source code, runtime binaries, and model
weights. The project MIT license applies only to this project's own work and
does not replace the licenses of the components listed below.

## Bundled model weights

- **Community Forensics image classifier** — Jeongsoo Park and Andrew Owens;
  Hugging Face adaptation by Borderless. The corrected ONNX export is pinned to
  `buildborderless/CommunityForensics-DeepfakeDet-ViT@ac6ee457bea904a373065754107451793b56db00`,
  file `onnx/model.onnx`, SHA-256
  `a42c7d740fbb345ba9a26d469b22f301d73089ce3c6da993877ed2b6965a8ba1`.
  MIT. The [pinned distribution license](https://huggingface.co/buildborderless/CommunityForensics-DeepfakeDet-ViT/blob/ac6ee457bea904a373065754107451793b56db00/LICENSE)
  is reproduced in [community-forensics-LICENSE.txt](third_party/community-forensics-LICENSE.txt).
- **Community Forensics Frontier** — independently fine-tuned and published by
  Thermostatic from the MIT-licensed OwensLab Community Forensics 384 model.
  The pinned release is
  `Thermostatic/community-forensics-frontier-detector-2026-08@16db135220b318d811b207db576d90368980b595`,
  file `community_forensics_frontier_fp16.onnx`, SHA-256
  `d75791ba2fa59146025d342cfaafa9ddeab24af117642a94f752ee4c1619375d`.
  The pinned model card declares the fine-tuned release MIT. See the
  [Frontier MIT text](third_party/frontier-MIT-LICENSE.txt) and the
  [base-model notice](third_party/community-forensics-LICENSE.txt).
- **Detectra v3** — published by TensorFold and fine-tuned from the
  MIT-licensed Community Forensics model. Although the repository path is
  `TensorFold/detectra-v1`, its pinned model card and model-file commit identify
  the artifact as Detectra v3. Revision
  `d8709d3c39aa69ab862748badce0d4a06e90bf4c`, file `model.onnx`,
  SHA-256
  `1414b9aafaa01a644ed706224973f09b53a1388282104409862df9893b1b962b`.
  The model publisher [applies MIT to the fine-tuned weights](https://github.com/ashhart/Detectra#license).
  See [Detectra's license](third_party/detectra-MIT-LICENSE.txt) and the
  [base-model notice](third_party/community-forensics-LICENSE.txt).
- **Distilled ViT image classifier (Q4 ONNX)** — Jacob Allessio; ONNX
  conversion by ONNX Community. Revision
  `onnx-community/ai-image-detect-distilled-ONNX@7f067e23521eeb6d6525221af82c613fb746aaff`,
  file `onnx/model_q4.onnx`, SHA-256
  `d6a0ad89d7fd55ee9e282d9cefd466d3c17d2c5ad1baec2ed6192494e3618247`.
  MIT; see `third_party/distilled-vit-MIT-LICENSE.txt`.
- **CapCheck ViT-Base image classifier (Q4 ONNX)** — lineage:
  Google `vit-base-patch16-224-in21k` → dima806
  `ai_vs_real_image_detection` → CapCheck `ai-image-detection` → ONNX
  Community conversion. Revision
  `onnx-community/ai-image-detection-ONNX@e3cfe99f2841930a040a6281682c10c989965603`,
  file `onnx/model_q4.onnx`, SHA-256
  `28c7f06d5aa87bc7e023c023eab1fbf473deef54e9c62f9838a99e50422810ec`.
  Apache-2.0; see `third_party/capcheck-Apache-2.0-LICENSE.txt`.

The model source URLs, pinned revisions, local filenames, hashes, and
upstream declarations are recorded in
`third_party/MODEL_PROVENANCE.md`.

## Source code and runtime

- **Local AI Image Detector preprocessing and calibration approach** —
  Copyright (c) 2026 agentatwork. Portions of `ml/preprocess.js` and
  `ml/model-detector.js`, including the Community Forensics preprocessing and
  calibration approach, are derived from this project. See
  `third_party/local-ai-image-detector-LICENSE.txt`.
- **ONNX Runtime Web 1.23.0** — Copyright (c) Microsoft Corporation.
  See `third_party/onnxruntime-LICENSE.txt` and the complete upstream
  `third_party/onnxruntime-ThirdPartyNotices.txt`.
- **WebGPU code from TensorFlow.js in ONNX Runtime Web** — Google LLC
  copyright notices are retained in `vendor/ort.bundle.min.mjs`. The
  [Apache 2.0 text](third_party/capcheck-Apache-2.0-LICENSE.txt) also applies
  to these portions. See the upstream
  [WebGPU third-party sources](https://github.com/microsoft/onnxruntime/tree/v1.23.0/js/web/lib/wasm/jsep/webgpu/ops/3rd-party).

## Source repositories

- https://github.com/JeongsooP/Community-Forensics
- https://huggingface.co/buildborderless/CommunityForensics-DeepfakeDet-ViT
- https://huggingface.co/Thermostatic/community-forensics-frontier-detector-2026-08
- https://huggingface.co/TensorFold/detectra-v1
- https://github.com/ashhart/Detectra
- https://huggingface.co/onnx-community/ai-image-detect-distilled-ONNX
- https://huggingface.co/onnx-community/ai-image-detection-ONNX
- https://huggingface.co/capcheck/ai-image-detection
- https://huggingface.co/dima806/ai_vs_real_image_detection
- https://huggingface.co/google/vit-base-patch16-224-in21k
- https://github.com/agentatwork/local-ai-image-detector
- https://github.com/microsoft/onnxruntime
