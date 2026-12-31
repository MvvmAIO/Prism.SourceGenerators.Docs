---
title: NavigationAware
description: Prism INavigationAware メンバーと partial フックを生成します。
---

# NavigationAware

**partial** クラスに **`[NavigationAware]`** を適用すると、**`INavigationAware`** メンバーと、必要に応じて実装できる **`OnNavigatedToCore`** / **`OnNavigatedFromCore`** partial フックが生成されます。

コンパイルが Region API を参照しているときにジェネレーターが実行されます。

| Prism | 名前空間 |
|-------|-----------|
| **9+** | `Prism.Navigation.Regions` |
| **8** | `Prism.Regions`（**Prism.Wpf**、**Prism.Avalonia** などのプラットフォームアセンブリ） |

## 使用例

```csharp
using Prism.Mvvm;
using Prism.Navigation.Regions; // Prism 8 では Prism.Regions
using Prism.SourceGenerators;

[NavigationAware]
public partial class DashboardViewModel : BindableBase
{
    partial void OnNavigatedToCore(NavigationContext navigationContext)
    {
        // ビューが Region に入ったときに呼び出されます。
    }
}
```

生成された `IsNavigationTarget` は既定で `true` を返します。再利用しない場合は、ビュー モデルに `private partial bool IsNavigationTargetCore(NavigationContext navigationContext) => false;` を追加できます。Prism.Core 9 のみを参照する場合は `IRegionAware` を実装します。

## 生成されるメンバー

- `OnNavigatedTo` → `OnNavigatedToCore` を呼び出す
- `IsNavigationTarget` → `IsNavigationTargetCore`
- `OnNavigatedFrom` → `OnNavigatedFromCore` を呼び出す

## `[FromNavigationParameter]`

**`[FromNavigationParameter]`** を `[ObservableProperty]` フィールドまたは partial property に適用すると、`OnNavigatedToCore` が呼び出される前に `TryGetValue<T>` で `NavigationContext.Parameters` から型付き値を読み取り、プロパティ setter を通じて代入します。

```csharp
[NavigationAware]
public partial class DashboardViewModel : BindableBase
{
    [FromNavigationParameter("userId")]
    [ObservableProperty]
    private int _userId;

    [FromNavigationParameter]  // key は既定で "UserName"
    [ObservableProperty]
    private string _userName = string.Empty;
}
```

パラメーターが存在しない場合、プロパティの現在値は変わりません。key を省略した場合はプロパティ名が既定値になります。

明示した `Key` はコンストラクター引数より優先されます。空文字列または空白のみのキーはエラーです。

## 診断

| ID | 発生条件 |
|----|----------|
| **PSG0007** | クラスが `partial` でない — **Add partial** コード修正を使用 |
| **PSG7006** | 属性がフィールド/プロパティ以外のメンバーに適用された |
| **PSG7007** | メンバーに `[ObservableProperty]` がない |
| **PSG7008** | key が空 |
| **PSG7009** | Prism Region API が見つからない |
| **PSG7011** | 対象が隠れている、アクセスできない、static または init 専用のためバインドを省略。 |

## 関連項目

- [NavigateCommand](/ja/generators/navigate-command)
- [コンテナー登録](/ja/generators/container-registration) — `[RegisterForNavigation]`
- [サンプル](/ja/samples)
