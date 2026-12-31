---
title: BindableValidator
description: "[BindableValidator] と [NotifyDataErrorInfo] で INotifyDataErrorInfo 検証サポートを生成。"
---
::: tip 言語 / Languages
このページは [English](/generators/bindable-validator) と [简体中文](/zh-cn/generators/bindable-validator) でもご覧いただけます。
:::


# `[BindableValidator]` と検証

::: info 開発版
以下は現在のソースツリーの動作です。今回追加された診断と修正は未リリースです。
:::

`BindableValidator` は **`INotifyPropertyChanged`** と **`INotifyDataErrorInfo`** を同時に実装する抽象基底クラスで、`System.ComponentModel.DataAnnotations` によって支えられています。ジェネレータは 2 通りの方法で組み込みます。


## 方法 A — `BindableValidator` を直接継承

`BindableValidator` を継承し、プロパティに `[ObservableProperty]` + `[NotifyDataErrorInfo]` を付与します。ジェネレータは各 setter に `ValidateProperty(this.Property, nameof(Property))` を自動で挿入します。

```csharp
using Prism.SourceGenerators;
using System.ComponentModel.DataAnnotations;

public partial class LoginViewModel : BindableValidator
{
    [ObservableProperty]
    [NotifyDataErrorInfo]
    [Required(ErrorMessage = "ユーザー名は必須です。")]
    [MinLength(2, ErrorMessage = "2 文字以上必要です。")]
    private string _username = "";

    [ObservableProperty]
    [NotifyDataErrorInfo]
    [Required(ErrorMessage = "メールアドレスは必須です。")]
    [EmailAddress(ErrorMessage = "有効なメールアドレスを入力してください。")]
    private string _email = "";
}
```


## 方法 B — `[BindableValidator]` 属性を使用

既に基底クラスがある（またはジェネレータにすべて任せたい）クラスには `[BindableValidator]` を付与します：

- 明示的な基底クラスのない通常のクラスは原則として `BindableValidator` を継承します。`: object` を明記した場合や record class の場合は検証ロジックを直接生成します。
- 型が**既に基底を持つ**場合、ジェネレータは `INotifyDataErrorInfo` と検証ヘルパーを直接 partial に挿入し、既存の `INotifyPropertyChanged` を再利用します。

型は **`partial`** である必要があります（**PSG0005**）。非クラス型（struct、interface 等）は **PSG0006** を報告します。

```csharp
using Prism.SourceGenerators;
using System.ComponentModel.DataAnnotations;

[BindableValidator]
public partial class ProfileViewModel
{
    [ObservableProperty]
    [NotifyDataErrorInfo]
    [Required(ErrorMessage = "表示名は必須です。")]
    [MaxLength(20, ErrorMessage = "20 文字以内で入力してください。")]
    private string _displayName = "";

    [ObservableProperty]
    [NotifyDataErrorInfo]
    [Range(1, 120, ErrorMessage = "年齢は 1～120 の範囲で入力してください。")]
    public partial int Age { get; set; }
}
```

型に明示的な基底型がない場合、ジェネレータはその partial が `BindableValidator` を継承するように生成します：

```csharp
// 生成コード（簡略）
public partial class ProfileViewModel : Prism.SourceGenerators.BindableValidator { }
```

`ValidateProperty`、`HasErrors` などのメンバはすべて `BindableValidator` から自動的に提供されるため、手書きが不要です。


## クラスレベルの `[NotifyDataErrorInfo]`

クラスに付けた属性は、そのクラスで宣言された public getter を持つプロパティに適用されます。派生クラスでは生成済みの検証メソッドを再利用でき、検証は派生クラスまたは個々のプロパティで明示的に有効にします。getter が非公開の場合は検証を省略して **PSG5003** を報告します。

```csharp
using Prism.SourceGenerators;
using System.ComponentModel.DataAnnotations;

[NotifyDataErrorInfo]
public partial class RegisterViewModel : BindableValidator
{
    [ObservableProperty]
    [Required]
    private string _username = "";

    [ObservableProperty]
    [EmailAddress]
    private string _email = "";
}
```


## 利用可能なメソッド

`BindableValidator` が提供するメソッド：

| メソッド | 説明 |
|---------|------|
| `ValidateProperty(value, name)` | 単一プロパティを検証し、`ErrorsChanged` を発火。 |
| `ValidateAllProperties()` | すべてのプロパティを一度に検証。 |
| `ClearErrors(name)` | 特定プロパティのエラーをクリア。 |
| `ClearAllErrors()` | すべての検証エラーをクリア。 |
| `GetErrors(name)` | 現在のエラーを返す（`IEnumerable`）。 |
| `HasErrors` | プロパティまたはオブジェクトのエラーがあるときは `true`。 |

検証ごとに新しい `ValidationContext` を使用します。全体検証ではエラーを反映してから `ErrorsChanged` を通知します。ハンドラーがエラーをクリアした場合は外側の通知を終了します。`GetErrors(null)` と `GetErrors("")` はすべてのエラーの読み取り専用スナップショットを返します。オブジェクト単位のエラーだけを消すには `ClearErrors("")` を使用します。


## DataAnnotations の転送

**partial プロパティ**宣言上の `[Required]`・`[EmailAddress]`・`[MinLength]` など `ValidationAttribute` 派生属性は、ユーザーの宣言にのみ残ります——ジェネレータは実装 partial に重複して付与しないため **CS0579** を回避しつつ、`Validator` メタデータは正しく保たれます。

**フィールド**ターゲットの場合、ターゲット指定なしの DataAnnotations 属性は生成プロパティに転送されるため、バリデータが読み取れます。


## 診断

| ID | 深刻度 | 条件 |
|----|--------|------|
| **PSG5001** | Warning | `[NotifyDataErrorInfo]` を使用しているが、型が `BindableValidator` を継承せず `[BindableValidator]` も付与していない — 検証呼び出しは生成されません。 |


## 関連

- [ObservableProperty](/ja/generators/observable-property)
- [通知と転送](/ja/generators/notifications)
- [診断リファレンス](/ja/diagnostics/reference)

## トリミング後の検証

次のリリースでは、継承方式とインライン方式のどちらでも、派生クラスだけで宣言したものを含め、実行時の型の公開プロパティを保持します。コードから直接参照しない `[Required]` 付きの公開プロパティも `ValidateAllProperties()` で検証できます。`[NotifyDataErrorInfo]` を使う生成セッターはエラー表示に `[Display]` を利用します。

独自の検証規則でほかのメンバーをリフレクションから参照する場合は、保持する対象を別途指定してください。完全なトリミングを適用した発行物で動作を確認してください。.NET 8 と .NET 10 のテストは組み込みの検証経路が対象で、すべての NativeAOT アプリの互換性を保証するものではありません。
