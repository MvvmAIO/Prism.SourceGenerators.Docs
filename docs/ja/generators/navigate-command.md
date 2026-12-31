---
title: NavigateCommand
description: IRegionManager.RequestNavigate を呼び出す DelegateCommand ラッパーを生成します。
---

# NavigateCommand と NavigateOnChanged

**`IRegionManager.RequestNavigate`** を呼び出す **`DelegateCommand`** メンバーを生成します。ViewModel には、すでにアクセス可能な **`IRegionManager`** フィールドまたはプロパティが必要です（通常はコンストラクターインジェクション）。ジェネレーターはコンストラクターパラメーターを追加**しません**。

## NavigateCommand

```csharp
using Prism.Mvvm;
using Prism.Navigation.Regions; // Prism 9+
// using Prism.Regions;         // Prism 8（プラットフォームアセンブリ）
using Prism.SourceGenerators;

public partial class ShellViewModel : BindableBase
{
    private readonly IRegionManager _regionManager;

    public ShellViewModel(IRegionManager regionManager) => _regionManager = regionManager;

    [NavigateCommand(Region = "Content", Target = "Dashboard")]
    private void GoDashboard() { }
}
```

`_regionManager.RequestNavigate("Content", "Dashboard")` を呼び出す **`GoDashboardCommand`** を生成します。

省略可能な属性プロパティは **`CommandName`** と **`RegionManagerMember`** です。

プライマリコンストラクターのパラメーターも利用できます。生成したコマンドはサービスを直接呼び、マーカーのメソッド本体は実行しません。`GoAsync` から `GoCommand` が生成されます。

## NavigateOnChanged

**`[ObservableProperty]`** と同じフィールドまたは partial property に適用します。

```csharp
public record NavigationItem(string Key);

public partial class ShellViewModel
{
    [ObservableProperty]
    [NavigateOnChanged(Region = "Content", TargetMember = nameof(NavigationItem.Key))]
    private NavigationItem? _selectedItem;
}
```

プロパティが変更されたときにナビゲーションを実行する **`OnSelectedItemChanged`** を生成します。**`TargetMember`** は新しい値に対して評価されます（例：`Key`）。

この例を `ShellViewModel` と同じファイルに追加します。入れ子のパスには `"Child.Key"` を指定します。末尾は読み取り可能な `string` または `System.Uri` です。途中または終端が null なら移動しません。代入後にフックが実行され、その後にプロパティ変更通知やコマンド更新が続く場合があります。

## Prism 8 と Prism 9 の Region

| Prism | `INavigationAware` / `IRegionManager` の名前空間 |
|-------|--------------------------------------------------|
| **9+** | `Prism.Navigation.Regions`（`IRegionManager` は **Prism.Core** 内。`INavigationAware` はプラットフォームパッケージ由来の場合もあります） |
| **8** | `Prism.Regions`（**Prism.Wpf**、**Prism.Avalonia** などのプラットフォームアセンブリ内。**Prism.Core** だけには含まれません） |

ナビゲーションコマンドは実際の `IRegionManager` の型を使用します。Prism.Core 9 だけで利用でき、global using は不要です。

## 診断

| ID | 発生条件 |
|----|----------|
| **PSG7001** | アクセス可能な `IRegionManager` メンバーが見つからない |
| **PSG7002** | `[NavigateCommand]` に `Region` がない |
| **PSG7003** | `[NavigateCommand]` に `Target` がない |
| **PSG7004** | `[NavigateOnChanged]` に `[ObservableProperty]` がない |
| **PSG7005** | `[NavigateOnChanged]` に `TargetMember` がない |
| **PSG7009** | Region API が見つからない |
| **PSG7010** | パスが読み取れない、または結果の型が無効 |
| **PSG1003** | コマンド名が無効または重複 |

## 関連項目

- [NavigationAware](/ja/generators/navigation-aware)
- [コンテナー登録](/ja/generators/container-registration)
