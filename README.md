# Stash / Clash 规则

Stash 与 Clash 通用分流规则合集。分流规则按国内 / 国外分类，引用时自己选策略组。

## 入口

| 类别 | 说明 | 入口 |
| --- | --- | --- |
| 分流规则 | 1454 份 .rule 规则集，国内 879、国外 575，按类别排列，名称后带规则条数 | [查看分流索引](rule/README.md) |
| 检测面板 | 节点纯净度、家宽 / 机房、流媒体解锁检测面板 | [查看面板](tile/) |
| 覆写 | Stash 改写（.stoverride），去广告、解锁、净化等 | [查看覆写](override/) |
| 脚本 | Stash 脚本，覆写引用的脚本统一放这里 | [查看脚本](scripts/) |
| 配置备份 | Stash 配置备份（已去除订阅与证书） | [查看配置](config/) |

## 使用说明

- 引用方式：规则集用 payload 格式，在配置的 rule-providers 里引用，behavior 选 classical，format 选 yaml；规则里写 RULE-SET,名称,策略组。
- 顺序：广告拦截放最前面，国内直连其次，国外代理在后，兜底放最后。
- 广告拦截只保留 adrules 与 AdGuardSDNS 两份。
- 规则文件不写死策略组，引用时自选，换组不用改文件。

## 目录结构

- `rule/`：分流规则，文件按首字符分组在 `rule/split/partX/`，索引在 `rule/README.md`
- `tile/`：检测面板
- `override/`：覆写
- `scripts/`：脚本
- `config/`：配置备份
