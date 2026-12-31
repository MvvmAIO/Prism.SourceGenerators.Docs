---
title: ナビゲーションとダイアログ — 高度な契約（RFC）
description: P2/P3 後の型付きパラメーターと高度な Prism ナビゲーション契約の評価。
---

# ナビゲーションとダイアログ — 高度な契約（RFC）

ステータス: **部分的に実装済み** — P4 は **0.8.0** / **0.8.1** でリリース済み。残りの項目は延期されています（下記参照）。

## 背景

**0.7.0** では以下を提供します。

- `[NavigationAware]` / `[DialogAware]` — Prism 8（`Prism.Regions`、`Prism.Services.Dialogs`）と Prism 9+（`Prism.Navigation.Regions`、`Prism.Dialogs`）の名前空間解決に対応
- `[NavigateCommand]` / `[NavigateOnChanged]` → `IRegionManager.RequestNavigate`
- `[ShowDialogCommand]` → `IDialogService.ShowDialog`

**0.8.0** / **0.8.1**（P4）では以下を提供します。

- `[FromNavigationParameter]` / `[FromDialogParameter]` — `[ObservableProperty]` メンバーへの型付きパラメーターバインド
- **PSG7006–PSG7008** / **PSG7103–PSG7105** 診断
- **0.8.1** — partial property（C# 13+）でパラメーター属性を使用した場合の **CS0579** を修正

サンプル: **Prism 9** の `DashboardViewModel`（`userId` ナビゲーションパラメーター）と `ConfirmDialogViewModel`（`message` ダイアログパラメーター）が、エンドツーエンドのバインドを示します。

## 推奨される次のステップ（まだ未リリース）

| 案 | 価値 | リスク / コスト | 推奨 |
|------|-------|-------------|----------------|
| **`IConfirmNavigationRequest`** | 「未保存の変更」確認の定型コードを削減 | 低–中。プラットフォーム固有の UX は引き続き手動 | `[NavigateCommand]` の使用がサンプルで検証されるまで**延期** |
| **`IRegionMemberLifetime`（`KeepAlive`）** | 単純なページキャッシュ | 低 | ユーザーから要望があれば**小規模な後続対応** |
| **`IJournalAware`** | バックスタック統合 | 中。ジャーナル API はプラットフォームごとに異なる | **延期** |
| **Region 名定数の生成** | 文字列の入力ミスを削減 | 定数生成だけなら低 | **オプション**。XAML/ビュー検出は避ける |
| **`[DialogAware]` の `CloseDialog` ヘルパー** | Prism 9 `DialogCloseListener` 向け VM コードを短縮 | 低 | `[DialogAware]` のドキュメント/例とあわせて**検討** |

## 明示的に対象外

- IL ウィービング、ランタイムコンテナー、XAML 書き換え
- 完全なナビゲーショングラフ / 状態マシン生成
- MAUI とデスクトップをまたぐ `INavigationService` 抽象化（Region ファーストのデスクトップサンプルと大きく異なります）

## P4 受け入れ条件（0.8.x で達成）

1. [x] 少なくとも 1 つのサンプルフローが型付きパラメーターバインドをエンドツーエンドで使用している。
2. [x] 新しい診断が一貫して **PSG7xxx** 帯を使用している。
3. [x] Prism 8 と 9 の統合テストが、実際の **Prism.Core**（必要に応じてプラットフォーム契約も）に対して各新属性をカバーしている。
