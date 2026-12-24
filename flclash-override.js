// 由 Clash Verge Rev 全局扩展配置 (Merge.yaml) 迁移并升级规则集
// 规则集已从归档的 blackmatrix7/ios_rule_script 迁移至持续维护的 MetaCubeX/meta-rules-dat (.mrs) 与 Loyalsoldier/clash-rules

function main(config) {
  config["ipv6"] = true;
  config["tcp-concurrent"] = true;

  config["dns"] = {
  "enable": true,
  "listen": "0.0.0.0:1053",
  "ipv6": true,
  "prefer-h3": false,
  "respect-rules": true,
  "use-system-hosts": false,
  "cache-algorithm": "arc",
  "enhanced-mode": "fake-ip",
  "fake-ip-range": "198.18.0.1/16",
  "fake-ip-filter": [
    "+.lan",
    "+.local",
    "*.local",
    "localhost",
    "+.msftconnecttest.com",
    "+.msftncsi.com",
    "localhost.ptlogin2.qq.com",
    "localhost.sec.qq.com",
    "localhost.work.weixin.qq.com",
    "+.in-addr.arpa",
    "+.ip6.arpa",
    "time.*.com",
    "time.*.gov",
    "pool.ntp.org"
  ],
  "default-nameserver": [
    "223.5.5.5",
    "119.29.29.29"
  ],
  "nameserver": [
    "https://1.1.1.1/dns-query#节点选择",
    "https://8.8.8.8/dns-query#节点选择"
  ],
  "proxy-server-nameserver": [
    "https://dns.alidns.com/dns-query#DIRECT",
    "https://doh.pub/dns-query#DIRECT"
  ],
  "direct-nameserver": [
    "https://dns.alidns.com/dns-query#DIRECT",
    "https://doh.pub/dns-query#DIRECT"
  ],
  "direct-nameserver-follow-policy": true,
  "nameserver-policy": {
    "geosite:private,cn": [
      "https://dns.alidns.com/dns-query#DIRECT",
      "https://doh.pub/dns-query#DIRECT"
    ]
  }
};

  config["tun"] = Object.assign({}, config["tun"] || {}, {
  "strict-route": true,
  "dns-hijack": [
    "any:53",
    "tcp://any:53"
  ]
});

  config["rule-providers"] = Object.assign({}, config["rule-providers"] || {}, {
  "openai": {
    "type": "http",
    "format": "mrs",
    "interval": 86400,
    "behavior": "domain",
    "url": "https://raw.githubusercontent.com/MetaCubeX/meta-rules-dat/meta/geo/geosite/openai.mrs",
    "path": "./ruleset/MetaCubeX/openai.mrs"
  },
  "bahamut": {
    "type": "http",
    "format": "mrs",
    "interval": 86400,
    "behavior": "domain",
    "url": "https://raw.githubusercontent.com/MetaCubeX/meta-rules-dat/meta/geo/geosite/bahamut.mrs",
    "path": "./ruleset/MetaCubeX/bahamut.mrs"
  },
  "google-domain": {
    "type": "http",
    "format": "mrs",
    "interval": 86400,
    "behavior": "domain",
    "url": "https://raw.githubusercontent.com/MetaCubeX/meta-rules-dat/meta/geo/geosite/google.mrs",
    "path": "./ruleset/MetaCubeX/google-domain.mrs"
  },
  "google-ip": {
    "type": "http",
    "format": "mrs",
    "interval": 86400,
    "behavior": "ipcidr",
    "url": "https://raw.githubusercontent.com/MetaCubeX/meta-rules-dat/meta/geo/geoip/google.mrs",
    "path": "./ruleset/MetaCubeX/google-ip.mrs"
  },
  "apple-domain": {
    "type": "http",
    "format": "mrs",
    "interval": 86400,
    "behavior": "domain",
    "url": "https://raw.githubusercontent.com/MetaCubeX/meta-rules-dat/meta/geo/geosite/apple.mrs",
    "path": "./ruleset/MetaCubeX/apple-domain.mrs"
  },
  "github": {
    "type": "http",
    "format": "mrs",
    "interval": 86400,
    "behavior": "domain",
    "url": "https://raw.githubusercontent.com/MetaCubeX/meta-rules-dat/meta/geo/geosite/github.mrs",
    "path": "./ruleset/MetaCubeX/github.mrs"
  },
  "microsoft": {
    "type": "http",
    "format": "mrs",
    "interval": 86400,
    "behavior": "domain",
    "url": "https://raw.githubusercontent.com/MetaCubeX/meta-rules-dat/meta/geo/geosite/microsoft.mrs",
    "path": "./ruleset/MetaCubeX/microsoft.mrs"
  },
  "steam": {
    "type": "http",
    "format": "mrs",
    "interval": 86400,
    "behavior": "domain",
    "url": "https://raw.githubusercontent.com/MetaCubeX/meta-rules-dat/meta/geo/geosite/steam.mrs",
    "path": "./ruleset/MetaCubeX/steam.mrs"
  },
  "gfw": {
    "type": "http",
    "format": "mrs",
    "interval": 86400,
    "behavior": "domain",
    "url": "https://raw.githubusercontent.com/MetaCubeX/meta-rules-dat/meta/geo/geosite/gfw.mrs",
    "path": "./ruleset/MetaCubeX/gfw.mrs"
  },
  "proxy-domain": {
    "type": "http",
    "format": "mrs",
    "interval": 86400,
    "behavior": "domain",
    "url": "https://raw.githubusercontent.com/MetaCubeX/meta-rules-dat/meta/geo/geosite/geolocation-!cn.mrs",
    "path": "./ruleset/MetaCubeX/geolocation-!cn.mrs"
  },
  "china-domain": {
    "type": "http",
    "format": "mrs",
    "interval": 86400,
    "behavior": "domain",
    "url": "https://raw.githubusercontent.com/MetaCubeX/meta-rules-dat/meta/geo/geosite/cn.mrs",
    "path": "./ruleset/MetaCubeX/cn-domain.mrs"
  },
  "china-ip": {
    "type": "http",
    "format": "mrs",
    "interval": 86400,
    "behavior": "ipcidr",
    "url": "https://raw.githubusercontent.com/MetaCubeX/meta-rules-dat/meta/geo/geoip/cn.mrs",
    "path": "./ruleset/MetaCubeX/cn-ip.mrs"
  },
  "download-tracker": {
    "type": "http",
    "format": "mrs",
    "interval": 86400,
    "behavior": "domain",
    "url": "https://raw.githubusercontent.com/MetaCubeX/meta-rules-dat/meta/geo/geosite/category-public-tracker.mrs",
    "path": "./ruleset/MetaCubeX/category-public-tracker.mrs"
  },
  "download-apps": {
    "type": "http",
    "format": "yaml",
    "interval": 86400,
    "behavior": "classical",
    "url": "https://raw.githubusercontent.com/Loyalsoldier/clash-rules/release/applications.txt",
    "path": "./ruleset/Loyalsoldier/applications.yaml"
  },
  "lan-domain": {
    "type": "http",
    "format": "mrs",
    "interval": 86400,
    "behavior": "domain",
    "url": "https://raw.githubusercontent.com/MetaCubeX/meta-rules-dat/meta/geo/geosite/private.mrs",
    "path": "./ruleset/MetaCubeX/private-domain.mrs"
  },
  "lan-ip": {
    "type": "http",
    "format": "mrs",
    "interval": 86400,
    "behavior": "ipcidr",
    "url": "https://raw.githubusercontent.com/MetaCubeX/meta-rules-dat/meta/geo/geoip/private.mrs",
    "path": "./ruleset/MetaCubeX/private-ip.mrs"
  }
});

  config["proxy-groups"] = [
  {
    "interval": 300,
    "timeout": 3000,
    "url": "https://www.gstatic.com/generate_204",
    "lazy": true,
    "max-failed-times": 3,
    "hidden": false,
    "include-all": true,
    "name": "节点选择",
    "type": "select",
    "proxies": [
      "延迟选优",
      "故障转移"
    ],
    "icon": "https://fastly.jsdelivr.net/gh/clash-verge-rev/clash-verge-rev.github.io@main/docs/assets/icons/adjust.svg"
  },
  {
    "interval": 300,
    "timeout": 3000,
    "url": "https://www.gstatic.com/generate_204",
    "lazy": true,
    "max-failed-times": 3,
    "hidden": false,
    "include-all": true,
    "name": "延迟选优",
    "type": "url-test",
    "tolerance": 200,
    "icon": "https://fastly.jsdelivr.net/gh/clash-verge-rev/clash-verge-rev.github.io@main/docs/assets/icons/speed.svg"
  },
  {
    "interval": 300,
    "timeout": 3000,
    "url": "https://www.gstatic.com/generate_204",
    "lazy": true,
    "max-failed-times": 3,
    "hidden": false,
    "include-all": true,
    "name": "故障转移",
    "type": "fallback",
    "icon": "https://fastly.jsdelivr.net/gh/clash-verge-rev/clash-verge-rev.github.io@main/docs/assets/icons/ambulance.svg"
  },
  {
    "interval": 300,
    "timeout": 3000,
    "url": "https://www.gstatic.com/generate_204",
    "lazy": true,
    "max-failed-times": 3,
    "hidden": false,
    "include-all": true,
    "name": "谷歌服务",
    "type": "select",
    "proxies": [
      "节点选择",
      "延迟选优",
      "故障转移",
      "DIRECT"
    ],
    "icon": "https://fastly.jsdelivr.net/gh/clash-verge-rev/clash-verge-rev.github.io@main/docs/assets/icons/google.svg"
  },
  {
    "interval": 300,
    "timeout": 3000,
    "url": "https://www.gstatic.com/generate_204",
    "lazy": true,
    "max-failed-times": 3,
    "hidden": false,
    "include-all": true,
    "name": "ChatGPT",
    "type": "select",
    "proxies": [
      "节点选择",
      "延迟选优",
      "故障转移",
      "DIRECT"
    ],
    "icon": "https://fastly.jsdelivr.net/gh/clash-verge-rev/clash-verge-rev.github.io@main/docs/assets/icons/chatgpt.svg"
  },
  {
    "interval": 300,
    "timeout": 3000,
    "url": "https://www.gstatic.com/generate_204",
    "lazy": true,
    "max-failed-times": 3,
    "hidden": false,
    "include-all": true,
    "name": "微软服务",
    "type": "select",
    "proxies": [
      "节点选择",
      "延迟选优",
      "DIRECT"
    ],
    "icon": "https://fastly.jsdelivr.net/gh/clash-verge-rev/clash-verge-rev.github.io@main/docs/assets/icons/microsoft.svg"
  },
  {
    "interval": 300,
    "timeout": 3000,
    "url": "https://www.gstatic.com/generate_204",
    "lazy": true,
    "max-failed-times": 3,
    "hidden": false,
    "include-all": true,
    "name": "苹果服务",
    "type": "select",
    "proxies": [
      "节点选择",
      "延迟选优",
      "故障转移",
      "DIRECT"
    ],
    "icon": "https://fastly.jsdelivr.net/gh/clash-verge-rev/clash-verge-rev.github.io@main/docs/assets/icons/apple.svg"
  },
  {
    "interval": 300,
    "timeout": 3000,
    "url": "https://www.gstatic.com/generate_204",
    "lazy": true,
    "max-failed-times": 3,
    "hidden": false,
    "include-all": true,
    "name": "动画疯",
    "type": "select",
    "proxies": [
      "节点选择",
      "DIRECT"
    ],
    "filter": "(?i)台|tw|TW",
    "icon": "https://raw.githubusercontent.com/Koolson/Qure/master/IconSet/Color/Bahamut.png"
  },
  {
    "interval": 300,
    "timeout": 3000,
    "url": "https://www.gstatic.com/generate_204",
    "lazy": true,
    "max-failed-times": 3,
    "hidden": false,
    "include-all": true,
    "name": "Steam",
    "type": "select",
    "proxies": [
      "节点选择",
      "延迟选优",
      "DIRECT"
    ],
    "icon": "https://fastly.jsdelivr.net/gh/clash-verge-rev/clash-verge-rev.github.io@main/docs/assets/icons/steam.svg"
  },
  {
    "interval": 300,
    "timeout": 3000,
    "url": "https://www.gstatic.com/generate_204",
    "lazy": true,
    "max-failed-times": 3,
    "hidden": false,
    "include-all": true,
    "name": "BT下载",
    "type": "select",
    "proxies": [
      "节点选择",
      "延迟选优",
      "DIRECT"
    ],
    "icon": "https://fastly.jsdelivr.net/gh/clash-verge-rev/clash-verge-rev.github.io@main/docs/assets/icons/balance.svg"
  },
  {
    "interval": 300,
    "timeout": 3000,
    "url": "https://www.gstatic.com/generate_204",
    "lazy": true,
    "max-failed-times": 3,
    "hidden": false,
    "include-all": true,
    "name": "猪圈",
    "type": "select",
    "proxies": [
      "DIRECT",
      "节点选择",
      "延迟选优",
      "故障转移"
    ],
    "icon": "https://fastly.jsdelivr.net/gh/clash-verge-rev/clash-verge-rev.github.io@main/docs/assets/icons/link.svg"
  },
  {
    "interval": 300,
    "timeout": 3000,
    "url": "https://www.gstatic.com/generate_204",
    "lazy": true,
    "max-failed-times": 3,
    "hidden": false,
    "include-all": true,
    "name": "漏网之鱼",
    "type": "select",
    "proxies": [
      "节点选择",
      "延迟选优",
      "故障转移",
      "DIRECT"
    ],
    "icon": "https://fastly.jsdelivr.net/gh/clash-verge-rev/clash-verge-rev.github.io@main/docs/assets/icons/fish.svg"
  }
];

  config["rules"] = [
  "RULE-SET,openai,ChatGPT",
  "RULE-SET,bahamut,动画疯",
  "RULE-SET,google-domain,谷歌服务",
  "RULE-SET,google-ip,谷歌服务,no-resolve",
  "RULE-SET,apple-domain,苹果服务",
  "RULE-SET,github,节点选择",
  "RULE-SET,microsoft,微软服务",
  "RULE-SET,steam,Steam",
  "RULE-SET,gfw,节点选择",
  "RULE-SET,proxy-domain,节点选择",
  "RULE-SET,china-domain,猪圈",
  "RULE-SET,download-tracker,BT下载",
  "RULE-SET,download-apps,BT下载",
  "RULE-SET,lan-domain,DIRECT",
  "RULE-SET,lan-ip,DIRECT,no-resolve",
  "GEOIP,LAN,DIRECT,no-resolve",
  "RULE-SET,china-ip,猪圈",
  "GEOIP,CN,猪圈",
  "MATCH,漏网之鱼"
];

  return config;
}
