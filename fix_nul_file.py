#!/usr/bin/env python3
import os
import subprocess
import ctypes
from ctypes import wintypes

# Try to remove the problematic nul file using various methods

print("Attempting to remove the problematic 'nul' file...\n")

# Method 1: Using Windows API directly
print("Method 1: Using Windows API (DeleteFileW)")
try:
    kernel32 = ctypes.windll.kernel32
    # Use Unicode version with extended path
    path = r"\\?\D:\website\nul"
    result = kernel32.DeleteFileW(path)
    if result:
        print("SUCCESS: File deleted using Windows API")
    else:
        error = kernel32.GetLastError()
        print(f"Failed with Windows error code: {error}")
except Exception as e:
    print(f"Error: {e}")

# Method 2: Using subprocess with various commands
print("\nMethod 2: Using subprocess with del command")
commands = [
    ['cmd', '/c', 'del', '\\\\?\\D:\\website\\nul'],
    ['cmd', '/c', 'del', '"\\\\?\\D:\\website\\nul"'],
    ['cmd', '/c', 'rd', '\\\\?\\D:\\website\\nul'],  # In case it's a directory
]

for cmd in commands:
    try:
        result = subprocess.run(cmd, capture_output=True, text=True)
        if result.returncode == 0:
            print(f"SUCCESS: Command {' '.join(cmd)} executed successfully")
            break
        else:
            print(f"Command {' '.join(cmd)} failed: {result.stderr.strip()}")
    except Exception as e:
        print(f"Error running command: {e}")

# Method 3: Try renaming first
print("\nMethod 3: Try renaming the file first")
try:
    kernel32 = ctypes.windll.kernel32
    old_path = r"\\?\D:\website\nul"
    new_path = r"\\?\D:\website\nul_temp_delete"
    result = kernel32.MoveFileW(old_path, new_path)
    if result:
        print("File renamed successfully, now deleting...")
        result = kernel32.DeleteFileW(new_path)
        if result:
            print("SUCCESS: File renamed and deleted")
        else:
            print("File renamed but couldn't delete")
    else:
        error = kernel32.GetLastError()
        print(f"Failed to rename with error code: {error}")
except Exception as e:
    print(f"Error: {e}")

# Check if file still exists
print("\nChecking if 'nul' file still exists...")
try:
    # Try to list files to see if nul is there
    files = os.listdir('.')
    if 'nul' in files:
        print("ERROR: 'nul' file still exists")
        print("\nTo manually remove it, try running as Administrator:")
        print("1. Open Command Prompt as Administrator")
        print("2. Navigate to D:\\website")
        print("3. Run: del \\\\?\\D:\\website\\nul")
    else:
        # Double-check with Windows API
        kernel32 = ctypes.windll.kernel32
        path = r"\\?\D:\website\nul"
        attrs = kernel32.GetFileAttributesW(path)
        if attrs == -1:  # INVALID_FILE_ATTRIBUTES
            print("SUCCESS: 'nul' file has been removed!")
        else:
            print("WARNING: File might still exist but is not visible in directory listing")
except Exception as e:
    print(f"Error checking: {e}")

print("\nNow try running 'git add -A' again to see if the error is resolved.")