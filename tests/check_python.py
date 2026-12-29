"""Runs the Python checks with the engine of the site: see tests/check_python.mjs."""
import os, subprocess, sys
sys.exit(subprocess.call(['node', os.path.join(os.path.dirname(__file__), 'check_python.mjs'), *sys.argv[1:]]))
