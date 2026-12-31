---
title: 診断リファレンス
description: MvvmAIO.Prism.SourceGenerators の PSG 診断 ID、深刻度、修正の手引き。
---
::: tip 言語 / Languages
このページは [English](/diagnostics/reference) と [简体中文](/zh-cn/diagnostics/reference) でもご覧いただけます。
:::


# 診断リファレンス

このページには次のリリースの変更を含みます。メッセージと報告位置は `Prism.SourceGenerators/` のジェネレーターと診断記述子を参照してください。

::: info ヘルプリンク
記述子は製品 README の診断節を指す場合があります。**人間向けの索引としては本ページを推奨**します。

:::

## 新しい診断（未リリース）

| ID | Severity | 内容 |
|---|---|---|
| PSG0009 | Error | 外側の型に partial が必要です |
| PSG1003 | Error | コマンド名が無効または重複（通知メンバーや変更フックとの競合を含む） |
| PSG1004 | Error | タイムアウトまたはキャンセル設定が無効 |
| PSG1005 | Error | 同期コマンドの引数が null 非許容の値型 |
| PSG1006 | Warning | 同期コマンドの制約のない型引数は null 非許容の値型になり得ます |
| PSG4003 | Error | 名前付き Scoped 登録は未対応 |
| PSG4004 | Error | 遷移とダイアログで共有するビューキーまたはウィンドウキーが重複 |
| PSG4005 | Error | 登録型がオープン型またはアクセス不可 |
| PSG4006 | Error | ダイアログのモデルまたはウィンドウが Prism の制約に違反 |
| PSG4007 | Error | Prism 登録 API が必要 |
| PSG4008 | Error | 必須の ViewModelType が未指定 |
| PSG5002 | Error | プロパティ宣言または言語バージョンが未対応 |
| PSG5003 | Warning | 検証には public getter が必要 |
| PSG5004 | Error | 通知または検証メンバーが非互換 |
| PSG5005 | Error | プロパティ名が無効または重複（通知メンバーや変更フックとの競合を含む） |
| PSG5006 | Warning | 依存プロパティが無効 |
| PSG5007 | Warning | 属性を転送できません |
| PSG7009 | Error | Prism ナビゲーション API が必要 |
| PSG7010 | Error | 遷移先パスが無効 |
| PSG7011 | Warning | パラメーターの書き込み不可または隠蔽 |
| PSG7106 | Error | Prism ダイアログ API が必要 |
| PSG7107 | Error | Prism 8 ダイアログの Title が非互換 |

## PSG0001–PSG0006 — `partial` が必要

| ID | 深刻度 | Title（英語原文） |
|----|--------|-------------------|
| **PSG0001** | Error | Class with `[ObservableProperty]` members must be partial |
| **PSG0002** | Error | Class with command generation attribute must be partial |
| **PSG0003** | Error | Property with `[ObservableProperty]` must be partial |
| **PSG0004** | Error | Class with `[BindableBase]` must be partial |
| **PSG0005** | Error | Class with `[BindableValidator]` must be partial |
| **PSG0006** | Error | `[BindableValidator]` is only supported on classes |

**コードフィックス：** **PSG0001–PSG0005, PSG0007–PSG0009** は IDE で **MakePartial**（**Ctrl+.** / **Alt+Enter**）。

## PSG1001–PSG1002 — コマンドメソッドのシグネチャ

| ID | 深刻度 | Title |
|----|--------|-------|
| **PSG1001** | Error | Invalid `[DelegateCommand]` method signature |
| **PSG1002** | Error | Invalid `[AsyncDelegateCommand]` method signature |

詳細は [DelegateCommand](/ja/generators/delegate-command) と [AsyncDelegateCommand](/ja/generators/async-delegate-command)。

## PSG2001–PSG2006 — 名前、ハンドラ、シグネチャ

| ID | 深刻度 | Title |
|----|--------|-------|
| **PSG2001** | Warning | Catch handler not found |
| **PSG2002** | Warning | Catch handler has incompatible signature |
| **PSG2003** | Warning | CanExecute member not found |
| **PSG2004** | Warning | Observed property not found |
| **PSG2005** | Warning | `[NotifyCanExecuteChangedFor]` command not found |
| **PSG2006** | Warning | CanExecute member has incompatible signature |

## PSG3002 — AsyncDelegateCommand パッケージ

| ID | 深刻度 | Title |
|----|--------|-------|
| **PSG3002** | Error | AsyncDelegateCommand package required for Prism prior to 9.0 |

**`MvvmAIO.Prism.SourceGenerators`** を入れる。**Prism.Core 8.1.97** では **`MvvmAIO.Prism.Bcl.Commands`** も追加するか、**Prism 9+** に上げる。

## PSG4001–PSG4002 — コンテナ登録

| ID | 深刻度 | Title |
|----|--------|-------|
| **PSG4001** | Warning | ServiceType is not assignable from implementation type |
| **PSG4002** | Warning | ViewModelType could not be resolved |

[コンテナ登録](/ja/generators/container-registration) を参照。

## PSG5001 — バリデーション

| ID | 深刻度 | Title |
|----|--------|-------|
| **PSG5001** | Warning | `[NotifyDataErrorInfo]` requires `BindableValidator` or `[BindableValidator]` |

`[NotifyDataErrorInfo]` は型が `BindableValidator` を継承しているか、`[BindableValidator]` を付与している場合のみ有効です。そうでない場合、生成された setter は `ValidateProperty` を呼び出しません。詳細は [BindableValidator](/ja/generators/bindable-validator) を参照。

## PSG6001 — partial property の提案

| ID | 深刻度 | Title |
|----|--------|-------|
| **PSG6001** | Info | Use partial property for `[ObservableProperty]` (C# 13+) |

**コードフィックス：** C# 13+ が有効な場合、フィールドベースの `[ObservableProperty]` を partial property に変換します。

## PSG0007–PSG0008 — ナビゲーションとダイアログ

| ID | 深刻度 | Title |
|----|--------|-------|
| **PSG0007** | Error | Class with `[NavigationAware]` must be partial |
| **PSG0008** | Error | Class with `[DialogAware]` must be partial |

**コードフィックス：** IDE で **MakePartial** が利用可能です。

詳細は [NavigationAware](/ja/generators/navigation-aware) と [DialogAware](/ja/generators/dialog-aware)。

## PSG7001–PSG7005 — リージョンナビゲーションコマンド

| ID | 深刻度 | Title |
|----|--------|-------|
| **PSG7001** | Error | IRegionManager member not found |
| **PSG7002** | Error | Region is required for a navigation command or change handler |
| **PSG7003** | Error | Target is required for `[NavigateCommand]` |
| **PSG7004** | Error | `[NavigateOnChanged]` requires `[ObservableProperty]` |
| **PSG7005** | Error | TargetMember is required for `[NavigateOnChanged]` |

詳細は [NavigateCommand](/ja/generators/navigate-command)。

## PSG7101–PSG7102 — ダイアログサービスコマンド

| ID | 深刻度 | Title |
|----|--------|-------|
| **PSG7101** | Error | IDialogService member not found |
| **PSG7102** | Error | Name is required for `[ShowDialogCommand]` |

詳細は [ShowDialogCommand](/ja/generators/show-dialog-command)。

## PSG7006–PSG7008 — `[FromNavigationParameter]`

| ID | 深刻度 | Title |
|----|--------|-------|
| **PSG7006** | Error | `[FromNavigationParameter]` can only be applied to fields or properties |
| **PSG7007** | Warning | `[FromNavigationParameter]` requires `[ObservableProperty]` |
| **PSG7008** | Error | `[FromNavigationParameter]` key cannot be empty |

詳細は [NavigationAware](/ja/generators/navigation-aware)。

## PSG7103–PSG7105 — `[FromDialogParameter]`

| ID | 深刻度 | Title |
|----|--------|-------|
| **PSG7103** | Error | `[FromDialogParameter]` can only be applied to fields or properties |
| **PSG7104** | Warning | `[FromDialogParameter]` requires `[ObservableProperty]` |
| **PSG7105** | Error | `[FromDialogParameter]` key cannot be empty |

詳細は [DialogAware](/ja/generators/dialog-aware)。

## 次へ

- [ジェネレータ概要](/ja/generators/)
- [コントリビュート](/ja/contributing)

## 入れ子の型の修正

次のリリースでは、型の `partial` の付け忘れに「すべて修正」を適用すると、選択したドキュメント、プロジェクト、ソリューションの範囲で兄弟の型と共通の外側の型がまとめて修正されます。重複を許さないクラス属性は一つの部分宣言だけに付けてください。CS0579 が出たら重複した属性を削除してください。
