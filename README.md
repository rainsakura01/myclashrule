# myclashrule

自用 Mihomo（FlClash / Clash Verge Rev）全局覆写脚本。

## 脚本地址

- 文件：[flclash-override.js](./flclash-override.js)
- Raw 直链：
  ```text
  https://raw.githubusercontent.com/rainsakura01/myclashrule/main/flclash-override.js
  ```

## 主要功能

- **双栈与并发**：启用 `ipv6: true` 与 `tcp-concurrent: true`。
- **DNS 分流（Fake-IP）**：国内/私有域名直连阿里 DoH（`dns.alidns.com`）与腾讯 DoH（`doh.pub`），国外域名经 `节点选择` 走 `1.1.1.1` / `8.8.8.8` DoH。
- **TUN 增强**：覆写 `strict-route: true` 与 `dns-hijack`（`any:53`、`tcp://any:53`），保留原有其他 TUN 设置。
- **策略组（12 个）**：`节点选择`、`延迟选优`、`故障转移`、`谷歌服务`、`ChatGPT`、`微软服务`、`苹果服务`、`动画疯`（自动过滤台湾节点）、`Steam`、`BT下载`、`猪圈`（国内直连）、`漏网之鱼`，均通过 `include-all: true` 自动引入订阅节点。
- **规则集**：已从归档的 `blackmatrix7/ios_rule_script` 迁移至持续维护的 [MetaCubeX/meta-rules-dat](https://github.com/MetaCubeX/meta-rules-dat)（`.mrs` 二进制规则集）与 [Loyalsoldier/clash-rules](https://github.com/Loyalsoldier/clash-rules)（BT/下载应用规则）。

## 使用方法

- **FlClash**：在「配置资源 → 脚本」中通过上述 Raw 直链导入（或粘贴脚本内容），然后在对应订阅配置的扩展设置中选择该脚本即可。
- **Clash Verge Rev**：在「订阅 → 全局扩展脚本」中粘贴脚本内容并启用。
