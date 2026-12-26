"""Runs an interactive program, such as psql, in a real terminal that `npm run course capture` can type into.

    python scripts/console.py <fifo to type into> <file for everything it prints> <command>
"""

import fcntl
import os
import pty
import select
import struct
import sys
import termios

keys, log, command = sys.argv[1:]
pid, terminal = pty.fork()
if pid == 0:
    os.execvp("bash", ["bash", "-c", f"exec {command}"])
# Wide and high enough that nothing is broken into two lines or shown page by page.
fcntl.ioctl(terminal, termios.TIOCSWINSZ, struct.pack("HHHH", 200, 180, 0, 0))
fifo = os.open(keys, os.O_RDWR)
with open(log, "ab", buffering=0) as printed:
    while True:
        ready, _, _ = select.select([terminal, fifo], [], [])
        if fifo in ready:
            os.write(terminal, os.read(fifo, 65536))
        if terminal in ready:
            try:
                data = os.read(terminal, 65536)
            except OSError:
                break
            if not data:
                break
            printed.write(data)
