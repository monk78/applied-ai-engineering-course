"""Write the tokenizer inside a Qwen3 GGUF file as a tokenizer.json for the tokenizers library.

uv run --no-project --with gguf --with 'tokenizers<1' scripts/llm/extract-tokenizer.py MODEL.gguf tokenizer.json

The same file is published with the model on Hugging Face.
"""

import sys

from gguf import GGUFReader
from tokenizers import AddedToken, Regex, Tokenizer, pre_tokenizers
from tokenizers.decoders import ByteLevel as ByteLevelDecoder
from tokenizers.models import BPE
from tokenizers.normalizers import NFC

WORDS = (
    r"(?i:'s|'t|'re|'ve|'m|'ll|'d)|[^\r\n\p{L}\p{N}]?\p{L}+|\p{N}"
    r"| ?[^\s\p{L}\p{N}]+[\r\n]*|\s*[\r\n]+|\s+(?!\S)|\s+"
)

source, target = sys.argv[1:]
fields = GGUFReader(source).fields
tokens = fields["tokenizer.ggml.tokens"].contents()
merges = fields["tokenizer.ggml.merges"].contents()

tokenizer = Tokenizer(
    BPE(
        vocab={token: number for number, token in enumerate(tokens)},
        merges=[tuple(merge.split(" ")) for merge in merges],
    )
)
tokenizer.normalizer = NFC()
tokenizer.pre_tokenizer = pre_tokenizers.Sequence(
    [
        pre_tokenizers.Split(Regex(WORDS), "isolated"),
        pre_tokenizers.ByteLevel(add_prefix_space=False, use_regex=False),
    ]
)
kinds = fields["tokenizer.ggml.token_type"].contents()
tokenizer.add_special_tokens(
    [AddedToken(t, special=True, normalized=False) for t, kind in zip(tokens, kinds) if kind == 3]
)
tokenizer.decoder = ByteLevelDecoder()
tokenizer.save(target)
print(f"{len(tokens):,} tokens written to {target}")
