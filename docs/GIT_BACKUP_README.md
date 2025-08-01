# Git Backup Utility - Complete Guide

A Windows-compatible Python utility that automates backing up your project to GitHub with a single command or click.

## 📋 Table of Contents

- [Features](#features)
- [Requirements](#requirements)
- [Installation](#installation)
- [Usage](#usage)
  - [Using the Python Script](#using-the-python-script)
  - [Using the Batch File](#using-the-batch-file)
- [Command Line Options](#command-line-options)
- [Examples](#examples)
- [How It Works](#how-it-works)
- [Troubleshooting](#troubleshooting)
- [Tips](#tips)

## ✨ Features

- **Automatic Git Setup**: Initializes Git repository if needed
- **User Configuration**: Sets username to `mwasko23` and prompts for email
- **Remote Management**: Adds/updates GitHub remote origin
- **Smart Commits**: Uses timestamps or custom messages
- **Branch Handling**: Ensures commits go to `main` branch
- **Error Handling**: Clear error messages and guidance
- **Windows Optimized**: Works perfectly on Windows with `.bat` wrapper
- **No Dependencies**: Uses only Python standard library

## 📦 Requirements

- **Python 3.x** (any version of Python 3)
- **Git** installed and accessible from command line
- **GitHub account** with repository created
- **Windows OS** (though the Python script works cross-platform)

## 🚀 Installation

1. **Download the files** to your project root directory:
   - `git_backup.py` - Main backup script
   - `backup.bat` - Windows batch wrapper
   - `GIT_BACKUP_README.md` - This documentation

2. **Ensure Python is installed**:

   ```cmd
   python --version
   ```

   If not installed, download from [python.org](https://www.python.org/downloads/)

3. **Ensure Git is installed**:
   ```cmd
   git --version
   ```
   If not installed, download from [git-scm.com](https://git-scm.com/downloads)

## 💻 Usage

### Using the Python Script

**Basic backup with timestamp:**

```cmd
python git_backup.py
```

**Backup with custom commit message:**

```cmd
python git_backup.py -m "Added new feature"
```

**Specify different repository name:**

```cmd
python git_backup.py -r my-website
```

**Combine options:**

```cmd
python git_backup.py -m "Major update" -r my-awesome-project
```

**Show help:**

```cmd
python git_backup.py -h
```

### Using the Batch File

**One-click backup:**

- Simply double-click `backup.bat` in Windows Explorer

**From command line:**

```cmd
backup
```

**With arguments:**

```cmd
backup -m "Updated homepage"
backup -r different-repo
backup -m "Fix bugs" -r my-project
```

The batch file will:

- Check if Python is installed
- Run the Python script with your arguments
- Keep the window open to show results
- Display success/error status

## 🎯 Command Line Options

| Option | Long Form   | Description            | Default                      |
| ------ | ----------- | ---------------------- | ---------------------------- |
| `-m`   | `--message` | Custom commit message  | "Backup on YYYY-MM-DD HH:MM" |
| `-r`   | `--repo`    | GitHub repository name | "your-repo"                  |
| `-h`   | `--help`    | Show help message      | -                            |

## 📖 Examples

### Example 1: First-Time Setup

```cmd
python git_backup.py -r my-website
```

Output:

```
🚀 Git Backup Utility v1.0
============================================================

📂 Working directory: D:\website
🔗 Target repository: https://github.com/mwasko23/my-website.git

📌 Initializing Git repository...
✅ Initializing Git repository - Success

📌 Setting Git username to 'mwasko23'...
✅ Setting Git username to 'mwasko23' - Success

📧 Git email is not configured.
   Please enter your email address for Git commits:
   Email: user@example.com

📌 Adding remote origin...
✅ Adding remote origin - Success

[... continues with add, commit, and push ...]
```

### Example 2: Regular Backup

```cmd
backup
```

Just double-click or run - creates timestamped backup automatically.

### Example 3: Feature Update

```cmd
backup -m "Added contact form and email validation"
```

### Example 4: Different Repository

```cmd
python git_backup.py -r client-project -m "Delivered final version"
```

## ⚙️ How It Works

1. **Git Check**: Verifies Git is installed
2. **Repository Init**: Creates `.git` if needed, sets default branch to `main`
3. **User Setup**: Configures username as `mwasko23`, asks for email if needed
4. **Remote Setup**: Adds GitHub remote or asks to update if different
5. **Stage Changes**: Runs `git add -A` to stage all files
6. **Check Changes**: Skips commit if no changes detected
7. **Commit**: Creates commit with timestamp or custom message
8. **Branch Management**: Ensures using `main` branch
9. **Push**: Uploads to GitHub with clear progress messages
10. **Summary**: Shows success with commit details

## 🔧 Troubleshooting

### "Python is not installed or not in PATH"

- Install Python from [python.org](https://www.python.org/downloads/)
- During installation, check ✅ "Add Python to PATH"
- Restart command prompt after installation

### "Git is not installed or not in PATH"

- Install Git from [git-scm.com](https://git-scm.com/downloads)
- Use default installation options
- Restart command prompt after installation

### "Push failed" errors

1. **Repository doesn't exist**: Create it on GitHub first
2. **Authentication required**:
   - Use `git config --global credential.helper manager`
   - Or create a Personal Access Token
3. **Remote has changes**: Pull first with `git pull origin main`
4. **Wrong repository URL**: Check the URL and use `-r` flag to correct

### "No changes to commit"

- This is normal if no files have been modified
- The script will exit cleanly without creating empty commits

### Email configuration

- If you skip email entry, it uses: `mwasko23@users.noreply.github.com`
- To change email later: `git config user.email "new@email.com"`

## 💡 Tips

1. **Create aliases** for common operations:

   ```cmd
   REM In a batch file or command prompt:
   doskey backup=python git_backup.py $*
   doskey quicksave=python git_backup.py -m "Quick save"
   ```

2. **Schedule automatic backups** using Windows Task Scheduler:
   - Create a scheduled task that runs `backup.bat`
   - Set it to run daily/weekly as needed

3. **First-time repository setup**:
   - Create the repository on GitHub FIRST
   - Then run the backup script
   - The script cannot create GitHub repositories

4. **Multiple repositories**:
   - Keep the scripts in a central location
   - Run from different project folders
   - Use `-r` flag to specify repository names

5. **Large files**:
   - Add a `.gitignore` file to exclude large/temporary files
   - Common exclusions: `node_modules/`, `*.log`, `temp/`

6. **Batch file shortcuts**:
   - Right-click `backup.bat` → Send to → Desktop
   - Creates a desktop shortcut for one-click backups

## 📄 File Descriptions

- **`git_backup.py`**: Main Python script with all backup logic
- **`backup.bat`**: Windows wrapper for easy execution
- **`GIT_BACKUP_README.md`**: This comprehensive documentation

## 🎉 Quick Start

1. Copy all three files to your project folder
2. Double-click `backup.bat`
3. Enter your email when prompted (first time only)
4. Watch your project get backed up to GitHub!

That's it! Your project is now safely backed up to GitHub with a timestamped commit.

---

**Author**: mwasko23  
**Version**: 1.0  
**License**: Free to use and modify
