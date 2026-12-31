---
title: 通知と属性の転送
description: NotifyPropertyChangedFor、NotifyCanExecuteChangedFor、property ターゲット転送。
---
::: tip 言語 / Languages
このページは [English](/generators/notifications) と [简体中文](/zh-cn/generators/notifications) でもご覧いただけます。
:::


# 通知と転送

::: info 開発版
以下は現在のソースツリーの動作です。今回追加された診断と修正は未リリースです。
:::

## `[NotifyPropertyChangedFor]`

注釈付き **`[ObservableProperty]`** が変わったとき、追加のプロパティ名に対して **`PropertyChanged`** を発火します。

```csharp
[ObservableProperty]
[NotifyPropertyChangedFor(nameof(FullName))]
private string _firstName = "";

public string FullName => FirstName + " Smith";
```

名前ごとに `nameof` を使い、`[NotifyPropertyChangedFor(nameof(FullName), nameof(Initials))]` のように指定します。属性を複数回指定することもできます。重複は除外され、無効な対象には **PSG5006** が報告されます。

## `[NotifyCanExecuteChangedFor]`

プロパティ更新後、名前付きコマンドで **`RaiseCanExecuteChanged()`** を呼びます。名前は既存のコマンドメンバー、または **`[DelegateCommand]`** / **`[AsyncDelegateCommand]`** が付いたメソッドから生成されたプロパティ（例：メソッド **`Save`** → **`SaveCommand`**）を指せます。

手書きのコマンドは読み取り可能なフィールドまたはプロパティで、アクセス可能な `RaiseCanExecuteChanged()` メソッドが必要です。検索には継承したコマンドと明示的に指定したすべてのコマンド名が含まれます。未解決の名前には **PSG2005** が報告され、その呼び出しを省略します。`SetProperty` の成功後、依存プロパティの通知、設定に応じた現在値の検証、コマンドの更新の順で実行します。書き込みが拒否された場合はすべて省略されます。

## 生成プロパティへの属性転送

### フィールドターゲット

プロパティに適用できる属性は、定数、列挙値、`typeof` 式などを元のファイルで解決して転送します。フィールド専用の属性と `[field:]` はフィールドに残ります。明示的な `[property:]` も認識しますが、フィールド宣言でコンパイラが CS0657 を報告する場合があります。転送できない属性には **PSG5007** が報告されます。

```csharp
[ObservableProperty]
[System.Text.Json.Serialization.JsonIgnore]
private string _password = "";
```

### partial プロパティターゲット

partial プロパティの定義と実装はメタデータを共有します。`JsonIgnore`、`NavigateOnChanged`、検証用の属性は定義に付けます。生成された実装では重複して付与しません。

## 関連

- [ObservableProperty](/ja/generators/observable-property)
- [DelegateCommand](/ja/generators/delegate-command)
