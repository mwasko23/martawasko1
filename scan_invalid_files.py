#!/usr/bin/env python3
import os
import sys
import re

# Windows reserved device names (case-insensitive)
RESERVED_NAMES = [
    'CON', 'PRN', 'AUX', 'NUL',
    'COM1', 'COM2', 'COM3', 'COM4', 'COM5', 'COM6', 'COM7', 'COM8', 'COM9',
    'LPT1', 'LPT2', 'LPT3', 'LPT4', 'LPT5', 'LPT6', 'LPT7', 'LPT8', 'LPT9'
]

def is_reserved_name(filename):
    """Check if filename is a Windows reserved device name"""
    # Get the base name without extension
    base_name = os.path.splitext(filename)[0].upper()
    
    # Check exact match
    if base_name in RESERVED_NAMES:
        return True
    
    # Check if it's a reserved name with extension
    if filename.upper() in RESERVED_NAMES:
        return True
    
    return False

def has_invalid_chars(path):
    """Check for null bytes and other problematic characters"""
    try:
        # Check for null bytes
        if '\0' in path:
            return True, "contains null byte"
        
        # Check for other invalid Windows characters
        invalid_chars = '<>:"|?*'
        for char in invalid_chars:
            if char in os.path.basename(path):
                return True, f"contains invalid character '{char}'"
        
        # Check for trailing dots or spaces (Windows strips these)
        basename = os.path.basename(path)
        if basename.endswith('.') or basename.endswith(' '):
            return True, "ends with dot or space"
        
        # Check for empty filename
        if basename == '':
            return True, "empty filename"
            
        return False, None
    except Exception as e:
        return True, f"error checking path: {e}"

def check_symlink(path):
    """Check if path is a symlink or has issues"""
    try:
        if os.path.islink(path):
            target = os.readlink(path)
            if not os.path.exists(path):
                return True, f"broken symlink -> {target}"
            else:
                return True, f"symlink -> {target}"
    except Exception as e:
        return True, f"error checking symlink: {e}"
    return False, None

def scan_directory(root_dir):
    """Recursively scan directory for problematic files"""
    print(f"Scanning directory: {root_dir}\n")
    
    problems_found = []
    
    for dirpath, dirnames, filenames in os.walk(root_dir):
        # Check directory names
        for dirname in dirnames[:]:  # Use slice to avoid modifying list during iteration
            full_path = os.path.join(dirpath, dirname)
            try:
                relative_path = os.path.relpath(full_path, root_dir)
            except ValueError as e:
                # Handle special device paths
                relative_path = os.path.join(os.path.relpath(dirpath, root_dir), dirname) if dirpath != root_dir else dirname
                problems_found.append((relative_path, [f"Path error: {e}"]))
                continue
            
            # Skip .git directory
            if '.git' in relative_path.split(os.sep):
                dirnames.remove(dirname)
                continue
            
            issues = []
            
            # Check for reserved names
            if is_reserved_name(dirname):
                issues.append(f"Reserved device name: {dirname}")
            
            # Check for invalid characters
            has_invalid, reason = has_invalid_chars(full_path)
            if has_invalid:
                issues.append(f"Invalid characters: {reason}")
            
            # Check for symlinks
            is_symlink, symlink_info = check_symlink(full_path)
            if is_symlink:
                issues.append(f"Symlink: {symlink_info}")
            
            if issues:
                problems_found.append((relative_path, issues))
        
        # Check file names
        for filename in filenames:
            full_path = os.path.join(dirpath, filename)
            try:
                relative_path = os.path.relpath(full_path, root_dir)
            except ValueError as e:
                # Handle special device paths
                relative_path = os.path.join(os.path.relpath(dirpath, root_dir), filename) if dirpath != root_dir else filename
                problems_found.append((relative_path, [f"Path error: {e}"]))
                continue
            
            # Skip .git directory contents
            if '.git' in relative_path.split(os.sep):
                continue
            
            issues = []
            
            # Check for reserved names
            if is_reserved_name(filename):
                issues.append(f"Reserved device name: {filename}")
            
            # Check for invalid characters
            has_invalid, reason = has_invalid_chars(full_path)
            if has_invalid:
                issues.append(f"Invalid characters: {reason}")
            
            # Check for symlinks
            is_symlink, symlink_info = check_symlink(full_path)
            if is_symlink:
                issues.append(f"Symlink: {symlink_info}")
            
            # Additional check for files without extensions that match device names
            if '.' not in filename and filename.upper() in RESERVED_NAMES:
                if f"Reserved device name: {filename}" not in issues:
                    issues.append(f"No extension, matches device name: {filename}")
            
            if issues:
                problems_found.append((relative_path, issues))
    
    return problems_found

def main():
    # Use current directory if not specified
    scan_dir = sys.argv[1] if len(sys.argv) > 1 else os.getcwd()
    
    if not os.path.exists(scan_dir):
        print(f"Error: Directory '{scan_dir}' does not exist")
        sys.exit(1)
    
    problems = scan_directory(scan_dir)
    
    if problems:
        print("\n" + "="*60)
        print("PROBLEMATIC FILES/FOLDERS FOUND:")
        print("="*60 + "\n")
        
        for path, issues in problems:
            print(f"Path: {path}")
            for issue in issues:
                print(f"  - {issue}")
            print()
        
        print(f"\nTotal problematic items found: {len(problems)}")
        print("\nThese files/folders may cause issues with Git on Windows.")
        print("Consider renaming or removing them.")
    else:
        print("\nNo problematic files or folders found!")
        print("Your directory structure appears to be Windows-compatible.")

if __name__ == "__main__":
    main()