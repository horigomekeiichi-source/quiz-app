# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## プロジェクト概要

quizz_app は、解体工事に関する常識・知識を学べるクイズアプリです。

## 技術スタック

- HTML
- CSS
- JavaScript(素のJS、フレームワーク・ビルドツール不使用)

## 開発の進め方

現時点でこのリポジトリにはまだコードが存在しません。実装を開始する際は、以下を目安にしてください。

- ビルドステップを持たない静的なHTML/CSS/JS構成を基本とする(特別な事情がない限り、バンドラーやトランスパイラは導入しない)
- ブラウザで `index.html` を直接開く、または簡易的なローカルサーバー(例: `npx serve` や VSCodeのLive Server拡張)で動作確認する
- クイズのお題データ(問題文・選択肢・正解・解説など)は、後から追加・編集しやすいようJSON等の形で分離することを検討する

## 今後の更新について

実装が進みコマンド(ビルド・テスト・実行方法)やディレクトリ構成が固まったら、このファイルに追記してください。

## GitHubリポジトリ

https://github.com/horigomekeiichi-source/quiz-app.git
