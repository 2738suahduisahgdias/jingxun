#!/bin/zsh
set -euo pipefail
cd "${0:A:h}"
export PATH="/opt/homebrew/bin:/usr/local/bin:$HOME/.local/bin:/usr/bin:/bin:/usr/sbin:/sbin"
if ! xcode-select -p >/dev/null 2>&1; then
 echo '请确认系统命令行工具安装，完成后本窗口将自动继续。'
 xcode-select --install
 until xcode-select -p >/dev/null 2>&1; do sleep 5; done
fi
if ! command -v brew >/dev/null; then
 echo '需要 Homebrew 安装 Python 和音视频组件。请按官方安装器提示确认。'
 tmp=$(mktemp)
 trap 'unlink "$tmp"' EXIT
 curl --proto '=https' -fsSL https://raw.githubusercontent.com/Homebrew/install/HEAD/install.sh -o "$tmp"
 /bin/bash "$tmp"
 rehash
fi
brew install python@3.12 ffmpeg pkgconf
export PATH="$(brew --prefix python@3.12)/bin:$(brew --prefix)/bin:$PATH"
python3.12 -B install.py
