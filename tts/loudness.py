"""Print the integrated loudness (LUFS) and peak (dBFS) of WAV files played in sequence.

The narration is mono, but the video plays it on two channels, which measures
3 LU louder. It is measured as stereo here so the number matches the MP4.
"""

import json
import sys

import numpy as np
import pyloudnorm
import soundfile as sf

parts = [sf.read(path) for path in sys.argv[1:]]
rate = parts[0][1]
mono = np.concatenate([samples for samples, _ in parts])
audio = np.column_stack([mono, mono])
print(
    json.dumps(
        {
            "lufs": float(pyloudnorm.Meter(rate).integrated_loudness(audio)),
            "peak": float(20 * np.log10(np.abs(audio).max())),
        }
    )
)
