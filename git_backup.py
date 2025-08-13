#!/usr/bin/env python3
"""
Git Backup Utility
Automates the process of backing up a project to GitHub
Author: mwasko23
"""

import os
import sys
import subprocess
from datetime import datetime
import argparse
import getpass

# Fix Windows console encoding for emojis
if sys.platform == 'win32':
    import codecs
    sys.stdout = codecs.getwriter('utf-8')(sys.stdout.buffer, 'strict')
    sys.stderr = codecs.getwriter('utf-8')(sys.stderr.buffer, 'strict')

def run_command(cmd, description, capture_output=True, check=True):
    """Run a command and print status"""
    print(f"📌 {description}...")
    try:
        result = subprocess.run(
            cmd,
            check=check,
            capture_output=capture_output,
            text=True,
            shell=False
        )
        if capture_output and result.stdout and result.stdout.strip():
            print(f"   {result.stdout.strip()}")
        if check:
            print(f"✅ {description} - Success\n")
        return result
    except subprocess.CalledProcessError as e:
        print(f"❌ {description} - Failed")
        if e.stderr:
            print(f"   Error: {e.stderr.strip()}")
        else:
            print(f"   Error: Command failed with return code {e.returncode}")
        if check:
            sys.exit(1)
        return e

def check_git_installed():
    """Check if Git is installed"""
    try:
        result = subprocess.run(['git', '--version'], capture_output=True, text=True)
        return result.returncode == 0
    except FileNotFoundError:
        return False

def check_git_config(config_key):
    """Check if a git config value is set"""
    try:
        result = subprocess.run(
            ['git', 'config', config_key],
            capture_output=True,
            text=True
        )
        return result.stdout.strip() if result.returncode == 0 else None
    except:
        return None

def get_remote_url():
    """Get the current remote origin URL if it exists"""
    try:
        result = subprocess.run(
            ['git', 'remote', 'get-url', 'origin'],
            capture_output=True,
            text=True
        )
        return result.stdout.strip() if result.returncode == 0 else None
    except:
        return None

def get_current_branch():
    """Get the current branch name"""
    try:
        result = subprocess.run(
            ['git', 'branch', '--show-current'],
            capture_output=True,
            text=True
        )
        return result.stdout.strip() if result.returncode == 0 else None
    except:
        return None

def has_staged_changes():
    """Check if there are staged changes"""
    try:
        result = subprocess.run(
            ['git', 'diff', '--staged', '--quiet'],
            capture_output=True
        )
        return result.returncode != 0
    except:
        return True

def main():
    # Parse command line arguments
    parser = argparse.ArgumentParser(
        description='Git Backup Utility - Automates backing up your project to GitHub',
        formatter_class=argparse.RawDescriptionHelpFormatter,
        epilog="""
Examples:
  python git_backup.py                    # Backup with timestamp
  python git_backup.py -m "Added feature" # Backup with custom message
  python git_backup.py -r my-website      # Use different repo name
  python git_backup.py -m "Update" -r web # Both custom message and repo
        """
    )
    parser.add_argument(
        '-m', '--message',
        help='Custom commit message (default: timestamped backup message)',
        default=None
    )
    parser.add_argument(
        '-r', '--repo',
        help='GitHub repository name (default: your-repo)',
        default='your-repo'
    )
    args = parser.parse_args()

    # Header
    print("\n" + "="*60)
    print("🚀 Git Backup Utility v1.0")
    print("="*60 + "\n")

    # Check if Git is installed
    if not check_git_installed():
        print("❌ Error: Git is not installed or not in PATH")
        print("   Please install Git from: https://git-scm.com/downloads")
        sys.exit(1)

    # GitHub repository URL
    github_url = f"https://github.com/mwasko23/{args.repo}.git"
    
    print(f"📂 Working directory: {os.getcwd()}")
    print(f"🔗 Target repository: {github_url}\n")

    # Step 1: Check if .git exists, if not run git init
    if not os.path.exists('.git'):
        run_command(['git', 'init'], "Initializing Git repository")
        # Set default branch to main for new repos
        run_command(['git', 'config', 'init.defaultBranch', 'main'], "Setting default branch to 'main'")
    else:
        print("✅ Git repository already initialized\n")

    # Step 2: Configure Git username
    current_username = check_git_config('user.name')
    if current_username != 'mwasko23':
        run_command(
            ['git', 'config', 'user.name', 'mwasko23'],
            "Setting Git username to 'mwasko23'"
        )
    else:
        print("✅ Git username already set to 'mwasko23'\n")

    # Step 3: Configure Git email (ask if not set)
    current_email = check_git_config('user.email')
    if not current_email:
        print("📧 Git email is not configured.")
        print("   Please enter your email address for Git commits:")
        email = input("   Email: ").strip()
        if not email:
            email = "mwasko23@users.noreply.github.com"
            print(f"   Using default: {email}")
        run_command(
            ['git', 'config', 'user.email', email],
            f"Setting Git email to '{email}'"
        )
    else:
        print(f"✅ Git email already configured: {current_email}\n")

    # Step 4: Set remote origin (if not already set)
    current_remote = get_remote_url()
    if current_remote:
        if current_remote == github_url:
            print(f"✅ Remote origin already set correctly\n")
        else:
            print(f"⚠️  Remote origin exists but points to: {current_remote}")
            response = input(f"   Update to {github_url}? (y/N): ").strip().lower()
            if response == 'y':
                run_command(
                    ['git', 'remote', 'set-url', 'origin', github_url],
                    "Updating remote origin"
                )
            else:
                print("   Keeping existing remote origin\n")
                github_url = current_remote
    else:
        run_command(
            ['git', 'remote', 'add', 'origin', github_url],
            "Adding remote origin"
        )

    # Step 5: Add all files
    print("📝 Checking for changes...")
    run_command(['git', 'add', '-A'], "Adding all files to staging area")

    # Step 6: Check if there are changes to commit
    if not has_staged_changes():
        print("ℹ️  No changes to commit. Repository is up to date.\n")
        print("="*60)
        print("✨ Backup check complete - No changes needed")
        print("="*60 + "\n")
        return

    # Show status
    print("📊 Git status:")
    status_result = run_command(['git', 'status', '--short'], "Getting status", check=False)
    
    # Step 7: Commit with message
    if args.message:
        commit_message = args.message
    else:
        timestamp = datetime.now().strftime("%Y-%m-%d %H:%M")
        commit_message = f"Backup on {timestamp}"
    
    print(f"\n💬 Commit message: '{commit_message}'")
    run_command(
        ['git', 'commit', '-m', commit_message],
        "Creating commit"
    )

    # Step 8: Handle branch and push
    current_branch = get_current_branch()
    if not current_branch:
        current_branch = 'main'
    
    print(f"\n🌿 Current branch: {current_branch}")
    
    if current_branch != 'main':
        print("   Branch is not 'main'. Checking remote configuration...")
        # Check if main exists on remote
        remote_branches = subprocess.run(
            ['git', 'ls-remote', '--heads', 'origin'],
            capture_output=True,
            text=True
        )
        
        if 'refs/heads/main' in remote_branches.stdout:
            # Main exists on remote, switch to it
            run_command(['git', 'checkout', 'main'], "Switching to main branch")
            run_command(['git', 'merge', current_branch], f"Merging {current_branch} into main")
        else:
            # Rename current branch to main
            run_command(['git', 'branch', '-M', 'main'], "Renaming branch to 'main'")

    # Step 9: Push to remote
    print("\n📤 Pushing to GitHub...")
    print("   This may take a moment depending on the size of your changes...")
    
    # Try to push
    push_result = run_command(
        ['git', 'push', '-u', 'origin', 'main'],
        "Pushing to 'main' branch",
        check=False
    )
    
    if isinstance(push_result, subprocess.CalledProcessError):
        # If push failed, it might be because the remote has changes
        print("\n⚠️  Push failed. This might be because:")
        print("   1. The remote repository doesn't exist on GitHub")
        print("   2. You don't have push access")
        print("   3. The remote has changes that you don't have locally")
        print("   4. Authentication is required")
        print("\n   Please check the error message above and:")
        print("   - Ensure the repository exists at: " + github_url)
        print("   - Check your Git credentials")
        print("   - Consider pulling first if the remote has changes")
        sys.exit(1)

    # Success!
    print("\n" + "="*60)
    print("🎉 Git backup completed successfully!")
    print("="*60)
    print(f"\n📝 Commit: '{commit_message}'")
    print(f"🔗 Repository: {github_url}")
    print(f"🌿 Branch: main")
    print(f"⏰ Time: {datetime.now().strftime('%Y-%m-%d %H:%M:%S')}")
    print("\n✨ Your project has been backed up to GitHub!\n")

if __name__ == "__main__":
    try:
        main()
    except KeyboardInterrupt:
        print("\n\n⚠️  Backup cancelled by user")
        sys.exit(1)
    except Exception as e:
        print(f"\n\n❌ Unexpected error: {e}")
        sys.exit(1)