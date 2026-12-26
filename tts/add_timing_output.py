"""Expose Kokoro's internal phoneme durations as a model output.

The network already predicts how long each phoneme lasts. The published file
just does not return it. Reading it gives exact word times for the subtitles,
without a separate speech-recognition step.
"""

from pathlib import Path

import onnx
from onnx import TensorProto, helper

MODELS = Path(__file__).parent / "models"
DURATIONS = "/encoder/Clip_output_0"

model = onnx.load(MODELS / "kokoro-v1.0.onnx")
model.graph.node.append(helper.make_node("Cast", [DURATIONS], ["duration"], to=TensorProto.INT64))
model.graph.output.append(helper.make_tensor_value_info("duration", TensorProto.INT64, None))
onnx.save(model, MODELS / "kokoro-timed.onnx")
print("Wrote tts/models/kokoro-timed.onnx")
