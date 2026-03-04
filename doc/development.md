# GuitarScaleTrainer 開発ドキュメント

## 概要

ギターのメジャースケール練習用アプリ。弦・音・指番号をランダム表示し、更新ボタンで再生成する。

---

## 技術スタック

| 項目 | 内容 |
|------|------|
| フレームワーク | Expo SDK 54 |
| 言語 | TypeScript |
| UIライブラリ | react-native-paper（マテリアルデザイン） |
| 対応プラットフォーム | iPhone / iPad / Web |
| ホスティング | GitHub Pages |

---

## 環境構築

```bash
# リポジトリをクローン
git clone https://github.com/nokoshu/GuitarScaleTrainer.git
cd GuitarScaleTrainer

# 依存パッケージをインストール
npm install --legacy-peer-deps
```

> `--legacy-peer-deps` が必要（react-native-paperのpeer依存解決のため）

---

## 開発サーバー起動

```bash
npx expo start
```

- Expo Go（バージョン 54.0.2）でQRコードをスキャンして実機確認
- Expo GoはSDK 54対応のものを使用すること

---

## デプロイ（GitHub Pages）

```bash
npm run deploy
```

- `npx expo export --platform web` でビルド → `dist/` に出力
- `.nojekyll` を生成（`_expo/` フォルダがJekyllに無視されるのを防ぐ）
- `gh-pages` コマンドで `gh-pages` ブランチにプッシュ

**公開URL：** https://nokoshu.github.io/GuitarScaleTrainer/

---

## プロジェクト構成

```
GuitarScaleTrainer/
├── App.tsx                  # メインコンポーネント（全ロジック・UI）
├── app.json                 # Expo設定（baseUrl, supportsTablet等）
├── package.json             # 依存パッケージ・スクリプト
├── index.ts                 # エントリーポイント
├── tsconfig.json            # TypeScript設定
├── assets/                  # アイコン・スプラッシュ画像
├── doc/                     # 開発ドキュメント（このファイル）
└── 仕様書.md                 # アプリ仕様
```

---

## app.json の主要設定

```json
{
  "ios": { "supportsTablet": true },
  "web": { "bundler": "metro" },
  "experiments": { "baseUrl": "/GuitarScaleTrainer" }
}
```

- `supportsTablet: true` — iPad対応
- `bundler: "metro"` — web向けMetroバンドラーを使用
- `baseUrl` — GitHub Pagesのサブパス対応

---

## トラブルシューティング

### Expo Goで「Project is incompatible」エラー
→ Expo GoのバージョンとSDKが一致していることを確認。
　 このプロジェクトは **SDK 54** なので **Expo Go 54.x** が必要。

### npm installでpeer dependency エラー
→ `npm install --legacy-peer-deps` を使う。

### GitHub Pagesで JS が 404
→ `dist/.nojekyll` が存在するか確認。`npm run deploy` で自動生成される。

### `uv_cwd` エラー（ターミナルで起動できない）
→ プロジェクトフォルダが削除・再作成された後にターミナルが古いパスを参照している。
　 `cd ~/MyFolder/Git/GuitarScaleTrainer` で入り直す。
