# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## プロジェクト概要

**quiz-app** — HTML/CSS/JavaScript製の一般常識クイズアプリ。

## 技術スタック

- **HTML/CSS/JavaScript**（バニラ、フレームワーク・ビルドツールなし）
- サーバー不要。ブラウザで `index.html` を直接開いて動作する。

## 開発コマンド

ビルドステップなし。ブラウザでファイルを開くだけで動作する。

ローカルサーバーを使いたい場合（CORSや fetch を利用する際など）:

```bash
# Python
python -m http.server 8080

# Node.js (npx)
npx serve .
```

## GitHubリポジトリ

https://github.com/horigomekeiichi-source/quiz-app
