---
title: DialogAware
description: Prism IDialogAware メンバーと partial フックを生成します。
---

# DialogAware

ダイアログ契約を利用できる場合、**`BindableBase`** を継承する **partial** クラスに **`[DialogAware]`** を適用します。

| Prism | 名前空間 | `RequestClose` の形 |
|-------|-----------|----------------------|
| **9+** | `Prism.Dialogs` | `DialogCloseListener` プロパティ — `RequestClose.Invoke(ButtonResult.OK)` を呼び出す |
| **8** | `Prism.Services.Dialogs` | `event Action<IDialogResult>` — `RequestClose?.Invoke(new DialogResult(...))` を呼び出す |

> **Prism 9 での `Title` 省略について:** Prism 9 では `Title` が view/window 層に移動し、`IDialogAware` に title メンバーが含まれません。ジェネレーターは対象契約に title メンバーがない場合 `Title` を自動的に省略します。タイトルはビューまたはウィンドウで設定してください。

## 使用例（Prism 9）

```csharp
using Prism.Dialogs;
using Prism.Mvvm;
using Prism.SourceGenerators;

[DialogAware]
public partial class ConfirmViewModel : BindableBase
{
    [DelegateCommand]
    private void Ok() => RequestClose.Invoke(ButtonResult.OK);

    partial void OnDialogOpenedCore(IDialogParameters parameters) { }
}
```

## 生成されるメンバー

- 契約が公開している場合の `Title`（Prism 8）
- `RequestClose`（Prism のバージョンに応じてイベントまたは `DialogCloseListener`）
- `CanCloseDialog` → `CanCloseDialogCore`（既定値 `true`）
- `OnDialogOpened` / `OnDialogClosed` → partial コアフック

閉じる操作を拒否するには `private partial bool CanCloseDialogCore() => false;` を追加します。Prism 8 では、既存の公開 `Title` または `_title` から生成したプロパティを再利用します。それ以外の場合は `[DialogAware]` が `Title` を生成し、指定がなければ `string.Empty` で初期化します。

## `[FromDialogParameter]`

**`[FromDialogParameter]`** を `[ObservableProperty]` フィールドまたは partial property に適用すると、`OnDialogOpenedCore` が呼び出される前に `TryGetValue<T>` で `IDialogParameters` から型付き値を読み取り、プロパティ setter を通じて代入します。

```csharp
[DialogAware]
public partial class ConfirmViewModel : BindableBase
{
    [FromDialogParameter("message")]
    [ObservableProperty]
    private string _message = "Default";
}
```

パラメーターが存在しない場合、プロパティの現在値は変わりません。key を省略した場合はプロパティ名が既定値になります。

明示した `Key` はコンストラクター引数より優先されます。空文字列または空白のみのキーはエラーです。

## 診断

| ID | 発生条件 |
|----|----------|
| **PSG0008** | クラスが `partial` でない |
| **PSG7103** | 属性がフィールド/プロパティ以外のメンバーに適用された |
| **PSG7104** | メンバーに `[ObservableProperty]` がない |
| **PSG7105** | key が空 |
| **PSG7106** | Prism ダイアログ API が見つからない |
| **PSG7107** | Prism 8 では現在の型にある `Title` は読み取り可能な公開 `string` インスタンスプロパティである必要があります。競合すると生成を停止します。 |
| **PSG7011** | 対象が隠れている、アクセスできない、static または init 専用のためバインドを省略。 |

## 関連項目

- [ShowDialogCommand](/ja/generators/show-dialog-command)
- [コンテナー登録](/ja/generators/container-registration) — `[RegisterDialog]`
