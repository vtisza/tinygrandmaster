"""Export a CNN CAPL checkpoint as little-endian float32 browser weights."""

import argparse
import hashlib
import json
from pathlib import Path

import torch

from tinygrandmaster.experiment import load_model
from tinygrandmaster.models import CnnCapl


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("checkpoint", type=Path)
    parser.add_argument("--out", type=Path, default=Path("docs"))
    args = parser.parse_args()
    model = load_model(args.checkpoint, torch.device("cpu"))
    if not isinstance(model, CnnCapl):
        parser.error("The browser runtime supports CNN CAPL checkpoints.")
    tensors = {}
    weights = bytearray()
    for name, value in model.state_dict().items():
        tensors[name] = {"shape": list(value.shape), "offset": len(weights) // 4}
        weights.extend(value.numpy().astype("<f4").tobytes())

    digest = hashlib.sha256(weights).hexdigest()
    filename = f"model-{digest[:12]}.bin"
    args.out.mkdir(parents=True, exist_ok=True)
    (args.out / filename).write_bytes(weights)
    manifest = {
        "checkpoint": args.checkpoint.as_posix(),
        "weights": filename,
        "tensors": tensors,
    }
    (args.out / "model.json").write_text(json.dumps(manifest, indent=2) + "\n")


if __name__ == "__main__":
    main()
