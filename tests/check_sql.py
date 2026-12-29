"""Runs the SQL checks with sql.js (the browser's engine): see tests/check_sql.mjs."""
import os, subprocess, sys
sys.exit(subprocess.call(['node', os.path.join(os.path.dirname(__file__), 'check_sql.mjs'), *sys.argv[1:]]))
