# Bundled model provenance

Verified on 2026-12-04. SHA-256 values below are hashes of the exact files
bundled with AI IMAGE BADGE. Upstream license labels are recorded as published
by the pinned repositories; this record is not an independent legal opinion.

| Bundled model | Pinned upstream artifact | Bundled file | SHA-256 | Upstream license declaration |
|---|---|---|---|---|
| Community Forensics ViT | `buildborderless/CommunityForensics-DeepfakeDet-ViT@ac6ee457bea904a373065754107451793b56db00` / `onnx/model.onnx` | `model/model.onnx` | `a42c7d740fbb345ba9a26d469b22f301d73089ce3c6da993877ed2b6965a8ba1` | MIT |
| Distilled ViT Q4 | `onnx-community/ai-image-detect-distilled-ONNX@7f067e23521eeb6d6525221af82c613fb746aaff` / `onnx/model_q4.onnx` | `model/distilled-vit-q4.onnx` | `d6a0ad89d7fd55ee9e282d9cefd466d3c17d2c5ad1baec2ed6192494e3618247` | MIT |
| CapCheck ViT-Base Q4 | `onnx-community/ai-image-detection-ONNX@e3cfe99f2841930a040a6281682c10c989965603` / `onnx/model_q4.onnx` | `model/capcheck-vit-q4.onnx` | `28c7f06d5aa87bc7e023c023eab1fbf473deef54e9c62f9838a99e50422810ec` | Apache-2.0 |
| Community Forensics Frontier FP16 | `Thermostatic/community-forensics-frontier-detector-2026-08@16db135220b318d811b207db576d90368980b595` / `community_forensics_frontier_fp16.onnx` | `model/frontier-fp16.onnx` | `d75791ba2fa59146025d342cfaafa9ddeab24af117642a94f752ee4c1619375d` | MIT |
| Detectra v3 FP16 | `TensorFold/detectra-v1@d8709d3c39aa69ab862748badce0d4a06e90bf4c` / `model.onnx` | `model/detectra-v3-fp16.onnx` | `1414b9aafaa01a644ed706224973f09b53a1388282104409862df9893b1b962b` | MIT |

## Verification notes

- The Community Forensics pin is after the July 2026 corrective export. Its
  changelog identifies `onnx/` as the corrected weights and archives the old
  exports under `onnx_legacy/`. The published ONNX SHA-256 matches the
  bundled file.
- The Frontier model card identifies the release as an independent fine-tune
  from `OwensLab/commfor-model-384@6076002bf0d9dd37537f965ee2f06f826c333b61`,
  declares the fine-tuned release MIT, and publishes the same SHA-256 as the
  bundled FP16 artifact. No copyright owner name has been inferred beyond the
  repository's published attribution.
- The Detectra repository path retains the historical name `detectra-v1`, but
  the pinned model card is headed “Detectra v3”, the model-file commit describes
  Detectra v3, and the published SHA-256 matches the bundled file. It is
  therefore labeled Detectra v3 without inventing a different source identity
  or copyright notice.
- The CapCheck model card records the Apache-2.0 lineage from Google's ViT
  architecture through dima806 and CapCheck to the ONNX Community conversion.
  The pinned conversion commit contains no separate `NOTICE` file.

## Pinned source links

- https://huggingface.co/buildborderless/CommunityForensics-DeepfakeDet-ViT/tree/ac6ee457bea904a373065754107451793b56db00
- https://huggingface.co/onnx-community/ai-image-detect-distilled-ONNX/tree/7f067e23521eeb6d6525221af82c613fb746aaff
- https://huggingface.co/onnx-community/ai-image-detection-ONNX/tree/e3cfe99f2841930a040a6281682c10c989965603
- https://huggingface.co/Thermostatic/community-forensics-frontier-detector-2026-08/tree/16db135220b318d811b207db576d90368980b595
- https://huggingface.co/TensorFold/detectra-v1/tree/d8709d3c39aa69ab862748badce0d4a06e90bf4c
