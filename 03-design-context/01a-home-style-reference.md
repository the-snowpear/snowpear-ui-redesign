# 01a · Home 全文样式与动态视觉参考

> 这是当前源码的自包含参考，不是HTML或新UI。与[01主文](01-home-visual-dna.md)配套：原始声明完整保留，包括被更高特异性覆盖、条件启用以及保留但当前不可达的规则；主文的级联/状态索引判定何时生效。不得把保留字段或其他页面当视觉锚点。

## 阅读与证据规则

- 所有证据使用仓库相对路径；代码块保留原文、不加行号前缀，方便直接检索和准确读取完整 gradient/shadow/keyframes/base64；每块前注明源文件起止行及完整源文件 SHA256。
- 原始JS的 Unicode 转义是已存在源码的逐字摘录，不是本文另造的乱码；中文解释采用 UTF-8 无 BOM。
- 路径、路由、字段只描述源结构，没有采集任何真实用户、账号、定位值、服务端域名或凭据；未复制 env/appsettings/工程私有配置。
- `app.wxss` 的 `.container` 与 auth-state 的 `.auth-page-*` 在当前 Home 不激活；Home 的 `location-dialog-*` 只有声明，当前打开函数走 `wx.showModal`；这些在完整原文中保留用于排除误判。
- 本参考不包含独立 WeatherSky 验收页、Canvas SkyRenderer 类、历史 design-previews、未引用纹理或其他业务页的样式。
- 原文件注释提到其他参考页，不意味着该页被引用或采集；当前有效结构只以 Home 与组件实际 WXML/JS 为准。

## A. 来源清单与哈希

当前自包含参考共 **23个源文件、42个原文块**。完整原文件哈希用于复核版本；摘录按所示行范围逐字核对，文档行尾统一LF，不改变样式值或源码字符串。

| 原始仓库相对路径 | 原文件行数 | 原字节 | 完整源文件SHA256 | 本参考覆盖行 |
| --- | ---: | ---: | --- | --- |
| `Senparc.Weixin.WxOpen.AppDemo/app.wxss` | 10 | 203 | `ae97ba5cda814118a14fb69e4a960ae4b177bb7eac27d78856b17e6ce8e2820a` | 1–10 |
| `Senparc.Weixin.WxOpen.AppDemo/pages/Home/HomeIcons.wxss` | 4 | 10425 | `3f8295a1f609376f8ffc7564eb1145c9f7fda3f9df3815ae29c7ee6858084add` | 1–4 |
| `Senparc.Weixin.WxOpen.AppDemo/pages/Home/Home.wxss` | 2122 | 42242 | `192d8075cb75660834da359ad517af4eaade1124c4e0f8c8b7c69044fc6473df` | 1–2122 |
| `Senparc.Weixin.WxOpen.AppDemo/components/auth-state/auth-state.wxss` | 40 | 1892 | `efd7480cefa2e36c0fb5b34919c70a6a27b57bc0a78776bed07474dda4fc7c2f` | 1–40 |
| `Senparc.Weixin.WxOpen.AppDemo/pages/Home/WeatherSky/weather-sky/weather-sky.wxss` | 116 | 11402 | `1e340210183e729fa3db96645ef7bfe16b60d2de742df9dba16f9b7fcded0527` | 1–116 |
| `Senparc.Weixin.WxOpen.AppDemo/app.json` | 222 | 6109 | `efd55527c89e0b422097a17b77a1c9e418099129f49344c2c7f4b6044fbf465f` | 1–18；75–80；196–212 |
| `Senparc.Weixin.WxOpen.AppDemo/pages/Home/Home.json` | 16 | 509 | `bf505592549f8913b066c792fa36e0d00d5b46cc7648d3ce02d4474ed73c2b2d` | 1–16 |
| `Senparc.Weixin.WxOpen.AppDemo/components/auth-state/auth-state.json` | 3 | 27 | `8d7520a0c2b604d4fe0197e9f82e3c1cc9f4b96e0712724e71a8d3cd863f51f2` | 1–3 |
| `Senparc.Weixin.WxOpen.AppDemo/pages/Home/WeatherSky/weather-sky/weather-sky.json` | 3 | 27 | `8d7520a0c2b604d4fe0197e9f82e3c1cc9f4b96e0712724e71a8d3cd863f51f2` | 1–3 |
| `Senparc.Weixin.WxOpen.AppDemo/pages/Home/Home.wxml` | 453 | 21950 | `7a7f6032414ce4feb80885c5701b887706e34ce8fd1e2773b3790a2e73b4bf36` | 1–453 |
| `Senparc.Weixin.WxOpen.AppDemo/components/auth-state/auth-state.wxml` | 17 | 1353 | `dbe0b417c362695c2e6646dea4415e31f7b23ff36d31a4a1cd7c24b8c410ab01` | 1–17 |
| `Senparc.Weixin.WxOpen.AppDemo/pages/Home/WeatherSky/weather-sky/weather-sky.wxml` | 67 | 6011 | `6fee67e5e72a4d7b2279fce5a5b100ccbc9f1e7e80a3dae54c695b5bf44ef716` | 1–67 |
| `Senparc.Weixin.WxOpen.AppDemo/pages/Home/Home.js` | 2382 | 97068 | `d6afb18fad76d8f2a2ada15f6f03a560e44f5d027ff6a5feb0367e6a65e46895` | 26–96；263–383；385–1020；1123–1147；1195–1246；1248–1295；1347–1353；1435–1726；1748–1875；1881–1944；2363–2380；216–260；1022–1121；1149–1193；1355–1433；1728–1746 |
| `Senparc.Weixin.WxOpen.AppDemo/components/auth-state/auth-state.js` | 47 | 1877 | `b7274851db236e1cecd8ed3af6d907e95b64691d07f7444c4e082c28a8bc1656` | 1–47 |
| `Senparc.Weixin.WxOpen.AppDemo/behaviors/overlay-back-intercept.js` | 137 | 4541 | `a23e87fb4c2d3a4dfac6b57ff0a3d84431500af435e39b0c8c4ffdb5a2a0b17e` | 1–137 |
| `Senparc.Weixin.WxOpen.AppDemo/components/weather-sky/sky-view-state.js` | 178 | 12309 | `9c7deac819903d67af2e785686e95a0269fb081876e040f188be38802b8c8801` | 1–178 |
| `Senparc.Weixin.WxOpen.AppDemo/components/weather-sky/weather-assets.js` | 35 | 1892 | `4acad25f6f4bee1417dee43deddd529d7a6188c41a88ffdb784bfd9de026abcd` | 1–35 |
| `Senparc.Weixin.WxOpen.AppDemo/components/weather-sky/sky-renderer.js` | 185 | 10262 | `2e1ba07bbbb608839a0d1c8733274f7dc80eefc3d446d4748c31dc94c73d410f` | 23–27 |
| `Senparc.Weixin.WxOpen.AppDemo/utils/home-weather.js` | 306 | 16396 | `26c2af615fe32b52d2207d260dc8ade196b423551349b293b0ab281a25a38e82` | 1–306 |
| `Senparc.Weixin.WxOpen.AppDemo/pages/Home/WeatherSky/weather-sky/weather-sky.js` | 267 | 15312 | `72cddbd1144e9e740416cb15ae91a2cb78e87ddea27dbc3d4f7f2059ff71a770` | 1–267 |
| `Senparc.Weixin.WxOpen.AppDemo/utils/cache/policies.js` | 225 | 5685 | `252fe0978aedf216f247d57008d830997bfccadc9b0bd5bc5098cd096cf0f897` | 117–136 |
| `Senparc.Weixin.WxOpen.AppDemo/utils/avatar.js` | 313 | 9977 | `4b49ad7f1340535ea4c9f6cdebb477b006375d3b3d23cbccab4d53ff96e66ab1` | 1–8；127–138；224–250 |
| `Senparc.Weixin.WxOpen.AppDemo/utils/auth.js` | 514 | 20631 | `e511cc1be2960e8b780c90690bae637b81e2c50ca0c363b27601c2af87d83a04` | 344–363 |

另作边界核对而未作为Home外观收录：`Senparc.Weixin.WxOpen.AppDemo/app.js`（只检索，无字体/主题/底栏注入）；`Senparc.Weixin.WxOpen.AppDemo/pages/Home/WeatherSky/WeatherSky.json`、`.wxml`、`.wxss`（独立天气验收页，非Home实际挂载）；前端全部目录规范文件搜索未发现下级AGENTS/CLAUDE。规则阅读清单见01主文第11.1节，图片与字体来源清单见第12.2节。

## B. 全文原始样式（全部声明、媒体条件与关键帧）

以下代码块完整保留5份当前样式来源的文件文本。Home 基础规则、状态特异性与媒体覆盖索引在01主文第1.1节；不能仅按代码块的最后一项猜测最终生效值。

### B · app.wxss — 全局仅.container，Home未使用

证据：`Senparc.Weixin.WxOpen.AppDemo/app.wxss:1–10`；原文件SHA256=`ae97ba5cda814118a14fb69e4a960ae4b177bb7eac27d78856b17e6ce8e2820a`。

```css
/**app.wxss**/
.container {
  height: 100%;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: space-between;
  padding: 50rpx 0;
  box-sizing: border-box;
} 
```

### B · pages/Home/HomeIcons.wxss — 有效：原内嵌WOFF2，完整原串

证据：`Senparc.Weixin.WxOpen.AppDemo/pages/Home/HomeIcons.wxss:1–4`；原文件SHA256=`3f8295a1f609376f8ffc7564eb1145c9f7fda3f9df3815ae29c7ee6858084add`。

```css
@font-face {
  font-family: "Phosphor";
  src: url(data:font/woff2;charset=utf-8;base64,d09GMgABAAAAAB40AA0AAAAARuAAAB3iAAIZmgAAAAAAAAAAAAAAAAAAAAAAAAAAGxAcGgZgAIQMEQgKgYIk7DIBNgIkA3wLfAAEIAWBKgcgG486o6J2sloCRFE+OaXsLxOoHK5F4l4ZtkuFFVn0XOPSPoqOJqlBvvI7b88ISWZbH5506//cmUwSQgstQAoZsIEgkgCBQCBDEkoAIaBG+8RWnlK0r2asdVsJluezs6Wy/p/Z4hNLWyzbCfRthf0uuj/+v2v/b3YyY07oQ7s8e2BbB5yZeYAck2MTe6HvfiRfha4S8NSmtnqh++jeDoED5McwlmlrNxqmqvA8jbn/iHfVap438EhSqayagc8NqN7kx7y+dtftyjiKaRfCCcx1ek2HLMYf0iB5gRKn/lGJLg+aOknLePOauunvdaWtJBN3HlcOYOWkKBG7Snpf+lp90QJKuwe7Rp1h4VB3PsBdm3UBor0qYd0eGWjPAYbaULnKpOWiSlHbZZeib9OXuV/bRxsJ43+MQZRe97rzsmn/0sJEO6WsC6JBCzGjvfsyFAgABcIQgYMAj6pCAsjyOatWQA6wa5oOksNgAOpF6gaAQ9HAyA/IJiEAF6XEIFwg7CeOFoMi+4XADSLhppHNIgkAlaAgxXKZRPMk5NH/Ad0ADgwKAmGBZwK3Ar2B/sCPXYqusK6dXS90fdZt6i7odnd7uhd2N3V/3P2g+/fuP3vCekb2ZPZk9Th6anoO97zQM9jzY29Yb0JvUu/S3obept51vWd73+690fugN9An6Zvbt73v3b57fU/6pf0HB6IHYgdcA1MHvv++5vv9P977iQsGIYb9L1P9kH6FPlfP6vV6ddI/SU+StiU1JZl1D3Qduvd1rbqzOp/OpSvSpeiSdQrtH9rvtd9pH2hvavdrd2hN2mxtrDZEK9F8oHlb85bmomaTZpVmlmaSpkqTqr6uPqter56pzlVnJP47MSUxOaE/oTOhJu6HuIsxi6KfADiciYAEg/CQiwC9gfphasI7szQ/TpKvkYAC/XicBDQYUwIGVqkyScrghFJQChGCZcnOlEJRV5Wl4RkgmkLlaC+HnBhpeXgKQA4HLqpKtOaZZieKOgNmEK+aACmK4Uwiu0KWjrABLG7blVCLJDxh0u+fL/cXVI4JohUObpYayQAmEvLQ8rxNExYmAGqQLhxJWpXcFa5qZYsR18IVEU5ufECZk+nKTKZUUmJVLUCJfdtDAJIUXqkv2tJpsymcd+HQl2IQBXoTUZ2XqXw+dXtTaMLnR/W0SwudgepWVuM9Eq6GAMIJAKB3moLbhHFWKe4KAE/5/0J65lZBpDaHDE/nSwdQbxPcblNO+e+uYP4Lth26mEqGgbJFjFHuTr79GZDYQaYLCLkbzNVUGYXd800Z2s3H1I/UDqugLjZs3ROjX2LCOwS++ZMZmjUKf2ToKnxNmQS/RsD5QA8uPqV8fpB2OgISzSTIZKv0PWY0xmrIyz6ws2Quj+eQvx9FLNxYmY++9nuR97b5fC6X41PmNQWk9bcsm11+4jJlqJI5V34ccccdv3you5w5LduBc+hSaNkxJsdDTy32azlWu6u53fR1R2VXpaPJVGMBAlUD6Spbygzz8nJ1m2zNI1Pn2+XjYWSMN6+pwTqTawSiwQWhL6lKdhgIAiFiOSBa1m6YmqJV2/EvVdIysJFmhFZWNTHuTiQvNNW3Fl638fNcC4djp3x7K4SmrzPJmuysaKCKVKwdONkhS89IN3S9JhOJg2pwFvByI87iDiJ7rEqtBpfbB0Wkym7TVO2qQzacZCxbTLUkQDc8bjtt5NcvmPIlWsilTZizDJgpW6R+QBDdtAQ41EKVFw6m0q7OuLUQV/h6Rc1HAoBFY50mQSJ27pQxZtUMDM+wpqFpV4MgdEcwOLoRUWDR2eQCWcdFWadIGHGQRBQgMI3UOgJ+aZOLAuWR+4KY9JbsgIAVojBC45Cgjt2kjw0ww7ZXILRWVCDrZgVNHwrSRhxZvUuOZydPIi5LhqfaclKtbg99TO7DKsLM6r7oEYmg5pn9ym9mypL4V3EwjHNlBiAqqAcDFwdLQdpaSy0YORFR2uOgupZqTYgQQi9W2u1XCkyn64kivqpMNrS2HefBFLiHq2rgjnK5QNcNZTN8ITi4bHtJASCrEU8H62YAC4PskIkwVA16PGzbibBxbgTWprymrwUJB9DhGrwYafm+iCYLoUe324+GLKckPdEBTW88fY+SO/yvlUHScjw2e27daJLiQfzEE1osyrvlHZK59UmtLsefQaGuSpEJ6gAZAqIB/hKYIH420Tep8Vwa4f2+yLBCuburQScTCQyRqD92idVTPfBffnT0Qzn9o2AdQSZXnNO0+/rpv9Amg9mTxdRmpHpjQ7vQthPniX5dElZOAk5BeE4lQjvJ0mbWvJlkO4NnHdBEfW5k7dj+wjmrW2ksGmX/Cml/l50zaXCt5DdiXtdvfLDPL7/kcmGIZV+TkPZ16Nm7hHxxGHo9MTIg5SMjePlXcRxvVcUVXibak3w83oop4JjocT0xvfaWze3/OcdZ/Wc/bDjcvBQ/NKBX39e38bEof0JKJDiRjC6XBJQpkyplJCo4vcAACUvujCk5AXilHIl4L46uHse2cWEj7UbfmF8pSwpjBtEI0uS1b9Xv+t7Fr5XoR9pwJL7Grs49cQv1DyJKqk26NOE1cdSGCDNhcg5lKiGUkFyZLtyoEr+aMgsBcpLEJOGNeuc64qzCWU1C+xGOdE3HtaniAlOP8KRnSCYzeSobtv18aKPYKp7Nh4XxhW7eNpQLHnOqM4W+Tv7HQsvTeOnDw7RWyvz4pSlGGfITe/P44mVsA74LJjrr547hhd1drlg2kSlD6uUJeydjLI06US6/4Qyfl4hSs1DKKsBCkW9zbsooy+wgkDuFaDP8IXP1NcPm4iuVQSc67PJ4PYsaB2qlvftRyo5EuS9j8Ozly/Y/lowvqc0x5K/1s28TQRrjNyjTuhvqNk5N6MDUw0y372lB9U6EX3IjsPvQzy9nrWjCMiHJEdW4ZkUmBENKNK/EiZzI2dZ035PgDmohY6hqaSmkkPU3QrJQbZkocV9HFb7BXaGF5k724i8QY1ofR9ZBbUfNlhuHQeGhKaxRQo8oQCZITdi5CdROH8rnC5O60NB5AxxgB+4g6B0ZK9t4x642APs1zA135GAvWI02mcqa+d/idP1gCpKTS0CJ6IMgswwL4/dPveAc2PGNa7RIJcwVjk+PRrK0ZnsRySzYd+gnHIU7mMx4kqHVc3okNIk3oXRl+jqxb/ilCS4ng1Ivn5iB37LhVYQyWWtAAgkyggVpSoKz9hvSkv6HX68J7zjrtwTpTnYYk1KpAzPUx5vmB9Qzxwsg3QuXxYwrrHNV9isrFhXyBBSpnslWEEi1FUN7H7ii7PIOHXRNp0FJnkciTK2VZqljB00F3IMDWMqsmI7tyGIhhbYxog3m17fWPK8UIc8OO4keLYfY8dKN53a4ww7OSq22SLfvD7QgBC8epoc0RUw3MEAf/s65/Iiya4t5mxVPy52c8/F4aXB4yKbT3Yvp1d0vstZ5bbs6z3+B07JXFNKqRmkykJCPzCp+STx/01HYgq0E8m5yuu28EXDW8raQWdosIMrb1LN3q+7qGkPA6Opmh4oDgaiyym5wI0GS1bNZuKcFs9lxxybUbTDTfBPO3llfZlW3S0iLx0mV69dVyMDPlU92dkcNRiNpUExmpCRul2tDb5IjqQYnqC6dmCG2tZ5Q8NeGMkjJWs8dWJ4mZ80uR8aepyVgX+gcmUJkXSKEynv5GuJtN+t6xmGFDetpu+Yf35BVd9b/5SFJUsM2S2zVZfbNUuUtpOJ66daQAs4hMGTZ9Xal/4HaDppdU917dPGXXlbGoksyjV7C2BGT6yz+df7aPBUG3sKeHGMMkCjtWJtAoQgbaQL9Q9vgkuJEQPHA89pUnTWYjM9PzDAUoKwvDQHCMWI0jQTofxttFLakjVWEcql8q1SSDCoXrFZrSuC3dvBloRV4c/S2gtsBiUhDH/wDUkLsSLl6psYOY9lHVzlBl8HlH+AspxdsE0s/0YMReWvLHQJhS7+QDOqLzBGU7SiiL2nNsDpPEP2ddIR9VKqfbKDU1p6vINk/dkGwWqbIdIhJVIxkrOVH05LuUZ9hWQgvDTm67Ivcv1kgd0wBad8MhXiONuKNzttMpNJyU/8n7/0o2rYMvCBjV6O0+QhEuhzCq9DOlnDZha/IdQHPR7xQgXIYV6YkT9BxYFXKyyj6rfU3r5P1LK82jnlUJ4xIxO1hr66Ex6U7SHmVTpa6rKSZSY8uI2+1rxFPJCmvOmaUCSdtdzrlTwacemxf+Zqk13s4d9vhT2T4mi7+SNRarr0eDAQuTKuUdZ7qKVUfDa4rI+UCICv3qWrnQ/CFnW6449IzBxFOy6T5eaxDqo4EPFeS3d8zJeN/DUU7UUsEPNP28kISYaBUKT6ZRzNCDMB5HDyQa/XzD3VjlkXejr1I0Vxs0RFptirH5755Iw6vdWhinlXlnkwdLan908F293JVGGNZ0Y4gSU1wv7hYKrzUjmrFS7jcI8BY31+Y6tka9fkAvXA9R53YVumoDzJn3m4vjvWIdSlobcd7nbd516C6qzbChwwq1tykuHtM/S+Pmr0QgoJsXZi+bHJ7KGVuP8mtvLTxLtW9El758DZBeV49b5cwG+c8WduDFiS0pIZnOmqSVPiHomWt/GC9FeLaMUwRgqKa439c0gchnD75kGOHLJa8fhoyDqqjS1JSu8CiwoYK5BtQVYwxwAZm4xOeKCNka+8Zjo5+0AxLZI/6rgXFEC5KkJRDII5LXNM1WvO8KL+8V2whYq3zjcYxMhb1ng2rBbYc8KwFLWLk6sdTq1ltEqSnBWti5Ad3KshKRlIfOA6yxXLm9567Fwictk5Sm3fExa4MW+0a2DkrjL2KeJOoS2RdOuGo2FepJ1X9aARuRu2Xrgd349rxGBx792hA49DA81ko/N6u1Sp4hCDmENSHp4RDpDiS8K1AzPhQms+ebTLYKBCUNGWdQfYJaURUhLTQDuMec41rX2E2XmquFn1W+0G+qsS2ylCPk52hWTBib2HtqWv2mFNgr3rFyeGyE9lAXiOejH5hqW3vHrf7hdM22+kX3O49e21Yurg/MdWGqCerT7zrrigogNg75ITzjoTU5pE1Pj39Enn7ZVoPq/et1tbo+hKXKbe4qLS0oyc3t6fDphcV58LkKomymZJvIYf2sLmVlbloGYfKjYewy0HYWBIOd94qstVm41GGOWoEDmXVA0D0owEStX6SJw+53uV1mqsgaOLu4VBAgx1jS5mJmYcyBhHN1QGbujYVQ8CPmJvSW4HUKrEYGhwsDYohvtYAWbSHVAGOCxMAevXeOKo5yon4q9WmYxwASZd4u85vnDTLslIE77F/VmW1Bicgh+Y87Gx1LsZU0f6zX721zr+JIAheryAiOWP7c84KZ0VOpSwmO2m/Taf9ZHg1K3NyY3jXJODo6+yMcLnrg+erBduv5txEe7swGpvVKwgCfPytCgBRRO+DeGB2BlvWHQIUL3rkVWdyenpF8gX4bXRaQUPwUcRnXTbBFUXstaJcNWRZCwfu6+zT4jzwBHluujU4SWAE3B5HKeQ2rZ1jEJiBLk4IDrACwzzY2NTU7NNzokfAAr7OhhB279j7SB29vhVbp5BYG0U2Zv8FJUCxuXEr6lebQu+jhaIP+gaA0MdmNE6m1Uxo/RQyu23tNONRhuVCAMTJ5hLzxY3P6Pcste5BPiU2nfCOzo0wY35iSqLDcUjznZVevUd8p/3tvJ1coMdQLpe1vzAfH/b0xgIQ1ZPVYTvXAhHJ2cDDNhRxq4h3UvtjJQB8S9/62h3hsoxRcNlzKqU/eCdxAKRV2VCliQh6XStXuj6yUdvQUAsO9xgQhK/ovc9UGyZijR075DMc+K4i7SlWydGSRgPW2vo3amiU0BxLLlSkDRP7TBmwY4194gYVjGaVqsBBNfPvlAVXVZ62/24DwOu+Fu5t4lImRxPKFB2dymCLS3OWbbImjzR5tyQyCQgkjQbSbL2WUQcIktQYRI+KjplsQCOXoY2MzNBRjdtFpuBSM9i2MkKbScH0WbjVum59ePj6dbbhrufDAYBBliEgBE4+ATbn+V3I2C9myGJhTPRY94YwjUg5t8og/Zupm9ZSX3+9+zlUcrMYYyqGLwOAAjDdU+Ip12d/4cPfce8em82wqg2672KqLaW2zz7JAQD131OhnEPL3s7B2YnN35qn+fvv7VUyWkWR7YfUAJBjGWdzfPqpgZJQGqQlxVDEOyX2w9h3gtDZ6lcikzu7Ezm0RjbvNiTzqOkAjiLBzl03QMQbFPHeAK/A3DCl/crM9GbOqeFa+dmPHzudnObx7Nl+TbCI0++fzQ9zmgbN6ffJlXYFvA38ddoyb9KECaUmi8VUaqdOmifAHsj5uTU1E5MoJgERaeRjHI7GEWUp2lZhWVMepp6sVjafQFj5Ghza7J03ev3ubV4Ayh/acWlVnEKlnoTM18tC+GVOGAknDHX/viLtgw+OSo9uLLKPsYZC9bi0ze0TIPBdKodmBSMKn2Ic0etVqi4CZ79XYn13Cubsyn5bSjNKLMzTOB8P83yr36ltXkcRhg6PjqA4JbiYpVVzMTfdW+7WV7FVDQ1V+kp2CgCAoHxzhomYqpZkVgZV8ere8L+xbKTFOfyY5/2tTsuoZaE41GFU6nRKuNm3vpUrjyPIuqHs6laOKpIDfBArTnofjkw9Hzgn3l0QNQbGPNZuQ3FCAEDI+DFYcO/cGaTOs+L78/Na8rfn93oEj9crBATk/f4eL877Qy7/Yx54cUAXvTlaN4BkxubdXOsaDqikxjudJa0D46wXpwifiC3hLT00oOfN672egvyOCevWhzOCASQ4ODyiiin+i0w8ebK+oScGAGiq5HMbBoMQhE6QyIgRouZlEPicfn+2kfdks+IVvv8fxPhf+KXu+FbbrIkWZZCpTN6cmro5+QdgEptGL6moybHU5MzqdLNVekyuqGLd7qoHKwC3Be48gnABu3Il25pz+lt5fvixk0YwrCHcAqA5HDnpfaRim8CCTJPMySKN+fpmsHMkPxzXPDrvoTkxoy4V4D2bQyIAlV9ZoDZSnzuPiR125DVnsFQWRXEU2KaM0rxhCRM19ZG11LKPbP6RI6nT+h80aiakv5Z1a0KGmggP+4Pix47mB4S/3BaVKPSiw3U7mGjWYRDjdI4TOb9V3CM+3lAKZy6+YKWzu6P3HZdlAHYk7FBHhM3L2kHFgqyMU+sQmZaQWVKS+ZEbPrWSvOucqvoBxrttYltYkhqhpXdGVLtIloLai0rNI/HIQQ+FAvRKI9PUSaEE+CozGFD4WWH9gAE/RE//qlEaG8vMAbLjvm4ZpY58/zTeetk0QMkk2gWakNj5uLpRu8yPDdEs1EhkFJJsYb9PfxDJqGnc/+g/E2fKKJpC4TAECD6bfLnT0MQwTQa0QEBIFpflaqpkMyeinpBDWQjGCt+NIXN+AggBmftT6ndCqKCgnAKKA0BJKJjbJ4aoXKqQiSfATwCAG5Niu+yvRMFepiXHgLvid43znR+yihsOuCfB48sKW/AMURqUsGxIZL0+rsdD5PBTRJAJOWkgMVVV1eSZBWFsJFZkEzdYkESzHqIIkaOe964wrCFcD+coRR4Mso8ejJfBGhVksTw8PlDVDiApgioAyHXZTeS51BEKkaPVmnLy8zMpDcvdlv37dy8JB9AM5zYDCH9ud7pJxJLddXW7n4ugUXi9g3fiRNha/4SawBfqSnoGuJYuli/ZXV19ygioq1q8XiGFf2unCnfSDGvXj3n7GvtiCbAXo6LIp8Nxxp47bhxUnibtseZw0bdPMxT+ad47mn/D6+PA+fVR/l0CbGnnqz+5wBlmDiwmG/niV+jnHWccuRkQRFgrnild58wvqauoiJOY82MZZ8XtzXeGzbahY3nlpznmLfo2LjvQkV5YM+r0mXHjzpy2VmF6h+Py4r9oqTmHfPqvyg6+P32IWevi09N511pmKB1SEW7PoDyfRssZRk4jbf6BEDaCZEsyxk4abCIqbNhUWwcnYWzyFtV374QcmI+6Cg5Ck+BhTRneUm37XjnMi4uN6WM57s3jRuPxN23V2HRjcfhVBfGIryYkOpWJiIqQPywl3NVrjlFLl4wdu2SpY2TbNZ6UPZSHp4QzqTEkZnb1djbninPhQucHQVgk58g+w1amYQTQubhWZrR0iGI9ND0CCv825LUnGN58k+PSx45g2/JNk4DCrDuzZl++ptFc+5TgvkxfFB6+aDq53KYBwSWAaNpi0jRlXzwNK8oHFUDoCsVgOaLjJYwqBu2x8kchLocjxKgYSXw0Xv65ZSxC5FB7iIUd/bwF8vqSvpdusJFqXr1XBXaNHTi0f/d/wmNrpOQddo4f81k2jHJluSc9fzoiplZKcE3pommXEg9rb25M3Bc/KjgB4uRHmKWEJqiJyLbdrldF7DyFL7camphK2/7SNYSjRkelLGTTPCJUGxsTFPfrbhpFABAc2v+hLiZ8578JTFSLOT0rvtLnFzRRhGvZ6OrihhdZhgwbbvHUMv1BT6c0+1RghCBwgs+3JAdk3Np3KU7q1K/dnU67BzJcMcJ9Mi0vj5fav/hilvtKu6PSmxcUlzn/mk34EuIBop3+kmyzZtnAgZCx63YlOV2ecxjjIAp6WQaR70wcTE8AFuI5LoUc7ja33JiMHF+E8eoBjE+Q3dgiZGYKW27IEsbLEY9LbR2tnWuYsjRSKi67/d8mEvxJbhv/HeJQmMFmH8cJuwyJiibBwpZoiG8e8u4J3kObmP+roITKUEn8eXvIf/N8/rBCetKIY8/YIyLszxwbUSlVtG7D+qW6mfCH07LX2sivt+EvVjsKhroH4Elu//ryOb0lt6zazz3p1GmiqEpasQmGOYzscg46qbVLwtWT1eHPrQXVaZ8pk8TH4L/9SZnyhBtbGsYrkg9TT+0cWSmlaIK4xQnfbMHiOCVNSU/asXOjLFqRmSC/IWzJBCwQWVb9OrDs8jY0UqzIch6mWeppaRGprJ1/+w+qyHEBLoD8plHnygrMOmXYpoULH4rKu0+fmN9ml+j1Envb/BNP31WKDxcu3BSm1JkLys7lcHo9l1P3lY575dvW5sbU2DjTnhfmxcVujc8b/unnK2FhD7/9aTgvfmvKfd4Le0ZLYlMbm1u//fkpEtz0E5gqGX0J5nIXNMVd89dbrrd9ACgyLDQeZeT/LcU77gwjCKAYHkOipDQtjSapwwrYJJnJ+ZtIWnjoCC5TsmOSPV8YyhpxaTUillZhRBojXz4JD4ZixjCisWIwD58tshQXg3WX5A0qlPCoY2Kw1m7ZokxMrc10MDyZdzQRxxN3vhCPD12UIZ1U3ysDc8kO44dWR8cFz9ALi1fxYv3+mafPHB1DbQL/pcDdFXad91rzhxUUrcQj09SHRgulBY0fjAbirhRDA0BZozkzE9Qyu+PBG7UdmY+U7MOQXh+3RFa50TfX4x0JBv5n7THY68dbvdC2Yf713e1rSjPiaU8W2lInfYymlEaqEKHbZo4AbWM6Pxxz08y/3TbmVk7u4w9T709+bHiLAP7nxdUR42q/VeR0tSD6veMdkUc4FW+LekVRunRmhcdOPYDjQzvWWGyhCoPoIlpcCwAqG4EQgglY0VT76rxR8VD4H0OoptCxY2ffcYYr4cl05L9IZpS5zYwFH9kFzilLSckrFIjuCXY7Mx/Z//6XUbKPXDg1mtHKNjRjAu0AUXcop01vvvgMA3+YVBaFoJWwwCu2jd/q4ivCSe7hak+LxxjwPs/9XfTkrenT1i2JANB+VlqD1PoFKQkQVkRxdER2hMK3CpIlDKf+8Zr/xzX2kNfLhMfm+Hb8DQtAKnL4stI03jJxouXjhtLXXXBLAPhlfPLPyQ8S2G5+adW0LEbj70Ukq4FBnt2CAPto8bFAGM/bJErkQzx2V/wJ6N1pe5lyf0IYyST/cz94rktme/RegRO8n6Lf23s+/MYt997v/QzxQcXfQ9odPnoCgEp8qau94zwfaRmSh0oAAN0ZYS8CQP/RbaOBYAAI3QJADqoF+n+JMUhQoII3AoK9TLrI5CBAQIulRXySWjTjQWWyJ0/lY5mNZHYvC7eEg+EZnaQQRrOq50Pn8qFDEwBoTgAUEQJFqh8Kh93JMB00iCQEgBY4nUSghPYkChHIyKfz8iXgJAYqFMhS0NyFxViJZjREmU1g4cS888ZXoDl/sHoswCKsxnLMcWi31LT4l6DmYc7CiEwYQOMAAA==) format('woff2');
}
```

### B · pages/Home/Home.wxss — Home全部规则；location-dialog为当前不可达保留声明

证据：`Senparc.Weixin.WxOpen.AppDemo/pages/Home/Home.wxss:1–2122`；原文件SHA256=`192d8075cb75660834da359ad517af4eaade1124c4e0f8c8b7c69044fc6473df`。

```css
@import './HomeIcons.wxss';

page { min-height: 100%; background: #EEF1F5; }

/* Engineering-workbench palette: navy instrument panel + signal orange. */
.home-page {
  min-height: 100vh;
  box-sizing: border-box;
  color: #18222E;
  background: #EEF1F5;
  position: relative;
  z-index: 0;
  overflow-x: hidden;
}

/* 检测、挂载期间覆盖整页；脱离文档流，提示消失不会把正文从下方向上挤。 */
.home-auth-shell {
  position: fixed;
  inset: 0;
  z-index: 100;
  box-sizing: border-box;
  background: #EEF1F5;
}

/* 天空保持在页面内部的非负底层，避免图片合成时负层级露出窗口底色。 */
.home-weather-background {
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  z-index: 0;
  background-color: #0B1826;
  overflow: hidden;
  pointer-events: none;
}

.home-page:not(.has-weather) .home-weather-background {
  visibility: hidden;
}

.has-weather .home-top-nav-shell {
  background: rgba(11, 24, 38, var(--weather-nav-opacity, 0));
}

.has-weather .home-top-nav-placeholder,
.has-weather .header-card {
  background: transparent;
}

.has-weather .header-card::before,
.has-weather .hero-rings,
.has-weather .hero-beam {
  display: none;
}

/* Light fair-weather backgrounds use local text contrast instead of a dark full-sky wash. */
.has-fair-weather .header-card,
.has-fair-weather .home-top-nav-title {
  text-shadow: 0 1px 2px rgba(13, 47, 79, 0.38);
}

.weather-source {
  display: block;
  margin-top: 12rpx;
  font-size: 20rpx;
  line-height: 1.5;
  color: #647282;
  letter-spacing: 0;
}

.drawer-anchor {
  width: 100%;
  /* Keep the measurement anchor layout-neutral so it cannot expose a seam. */
  height: 0;
  opacity: 0;
  pointer-events: none;
}

/* Entry motion follows the restrained stagger from the reference. */
.enter-block {
  position: relative;
  z-index: 1;
  opacity: 0;
  transform: translateY(28rpx);
  transition: opacity 500ms ease, transform 500ms cubic-bezier(0.22, 0.8, 0.3, 1);
  will-change: opacity, transform;
}

.enter-block.entered {
  opacity: 1;
  transform: translateY(0);
}

.card-hover,
.icon-hover,
.hero-press,
.nav-press {
  opacity: 0.84;
  transform: scale(0.97);
}

/* Top navigation */
.home-top-nav-shell {
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  z-index: 18;
  box-sizing: border-box;
  color: #FFFFFF;
  background: #0B1826;
  pointer-events: none;
}

.home-top-nav-row {
  width: 100%;
  display: flex;
  align-items: center;
  gap: 18rpx;
  box-sizing: border-box;
  pointer-events: auto;
}

.home-top-nav-side {
  flex-shrink: 0;
  display: flex;
  align-items: center;
  justify-content: flex-start;
}

.home-top-nav-side.is-trailing {
  justify-content: flex-end;
}

.home-top-nav-title-wrap {
  flex: 1;
  min-width: 0;
  display: flex;
  align-items: center;
  justify-content: center;
}

.home-top-nav-title {
  max-width: 100%;
  padding: 0 18rpx;
  font-size: 30rpx;
  line-height: 1;
  font-weight: 600;
  letter-spacing: 3rpx;
  color: #FFFFFF;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}

.home-top-nav-placeholder {
  position: relative;
  z-index: 1;
  width: 100%;
  flex-shrink: 0;
  background: #0B1826;
  pointer-events: none;
}

.home-drawer-toggle {
  display: flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
  transition: transform 120ms cubic-bezier(0.32, 0.72, 0.28, 1), opacity 120ms ease;
}

.home-drawer-toggle-plate {
  width: 100%;
  height: 100%;
  border-radius: 18rpx;
  position: relative;
}

.home-drawer-toggle-line {
  position: absolute;
  top: 50%;
  left: 50%;
  width: 34rpx;
  height: 3rpx;
  border-radius: 999rpx;
  background: #FFFFFF;
  transform-origin: 50% 50%;
  transition: transform 220ms cubic-bezier(0.22, 0.61, 0.36, 1), opacity 180ms ease;
}

.home-drawer-toggle-line.line-a {
  transform: translate(-50%, -50%) translateY(-11rpx);
}

.home-drawer-toggle-line.line-b {
  width: 24rpx;
  margin-left: -5rpx;
  transform: translate(-50%, -50%);
}

.home-drawer-toggle-line.line-c {
  transform: translate(-50%, -50%) translateY(11rpx);
}

.home-drawer-toggle.is-active .line-a {
  transform: translate(-50%, -50%) rotate(45deg);
}

.home-drawer-toggle.is-active .line-b {
  opacity: 0;
}

.home-drawer-toggle.is-active .line-c {
  transform: translate(-50%, -50%) rotate(-45deg);
}

/* 抽屉挂载期间导航行不拦截点击：点标题等空白处落到下方遮罩上关闭抽屉，只保留 × 可点 */
.home-top-nav-shell.is-drawer-open .home-top-nav-row {
  pointer-events: none;
}

.home-top-nav-shell.is-drawer-open .home-drawer-toggle {
  pointer-events: auto;
}

/* Left business navigation */
/* 遮罩铺满全屏但留在导航壳（z-index 18）下方：导航后面的天空随页面一起压暗，× 与标题保持清晰。
   遮罩本身不能带 backdrop-filter（哪怕 blur(0)）、opacity、filter，否则会成为子层的 Backdrop Root，
   底层 home-drawer-backdrop 的模糊只能采样到透明遮罩（BlackboardPending 的 add-sheet-mask 同理）。 */
.home-drawer-mask {
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  z-index: 16;
}

/* 模糊与压暗固定为终态，只过渡 opacity，不逐帧重算整屏模糊半径（同 BlackboardPending 的 drawer-backdrop）；
   侧边抽屉没有拖拽，由 is-visible 类触发这段连续的透明度过渡 */
.home-drawer-backdrop {
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background: rgba(9, 16, 26, 0.48);
  backdrop-filter: blur(8rpx);
  -webkit-backdrop-filter: blur(8rpx);
  opacity: 0;
  transition: opacity 320ms cubic-bezier(0.22, 0.61, 0.36, 1);
  pointer-events: none;
}

.home-drawer-mask.is-visible .home-drawer-backdrop {
  opacity: 1;
}

/* 导航下方的悬浮卡片：top 由 drawerPanelStyle 按导航高度给出（导航行下方 8px），
   右缘仍在原抽屉的 79% 处，底部只留窄边并让开安全区，卡片可下探到更低位置；
   隐藏态 -120% 让卡片连同阴影在 320–430px 宽度下都完全移出屏幕 */
.home-drawer-panel {
  position: absolute;
  left: 24rpx;
  bottom: calc(12rpx + env(safe-area-inset-bottom, 0px));
  width: calc(79% - 24rpx);
  border-radius: 32rpx;
  background: #FFFFFF;
  display: flex;
  flex-direction: column;
  transform: translateX(-120%);
  transition: transform 320ms cubic-bezier(0.22, 0.61, 0.36, 1);
  box-shadow: 0 28rpx 72rpx -28rpx rgba(9, 16, 26, 0.6);
  overflow: hidden;
  will-change: transform;
}

.home-drawer-panel.is-visible {
  transform: translateX(0);
}

/* 卡片头部上下内边距均衡；原底部 48rpx 是给深色导航 + 抽屉头的倒 L 形留的 */
.home-drawer-head {
  position: relative;
  flex-shrink: 0;
  padding: 32rpx 30rpx 34rpx;
  color: #FFFFFF;
  background: linear-gradient(180deg, #0B1826 0%, #0F2135 58%, #14334F 100%);
  overflow: hidden;
}

.home-drawer-rings {
  position: absolute;
  top: -92rpx;
  right: -100rpx;
  width: 310rpx;
  height: 310rpx;
  pointer-events: none;
}

.home-drawer-ring {
  position: absolute;
  top: 50%;
  left: 50%;
  border: 2rpx solid rgba(255, 255, 255, 0.08);
  border-radius: 50%;
  transform: translate(-50%, -50%);
}

.home-drawer-ring.ring-one {
  width: 290rpx;
  height: 290rpx;
}

.home-drawer-ring.ring-two {
  width: 204rpx;
  height: 204rpx;
}

.home-drawer-ring.ring-three {
  width: 116rpx;
  height: 116rpx;
  border-color: rgba(232, 98, 26, 0.48);
}

.home-drawer-brand-row {
  position: relative;
  z-index: 1;
  display: flex;
  align-items: center;
  gap: 18rpx;
}

.home-drawer-avatar-wrap {
  width: 68rpx;
  height: 68rpx;
  padding: 3rpx;
  border: 3rpx solid rgba(255, 255, 255, 0.9);
  border-radius: 50%;
  background: linear-gradient(135deg, #F4832F, #E15A10);
  box-sizing: border-box;
  flex-shrink: 0;
  box-shadow: 0 8rpx 20rpx -10rpx rgba(232, 98, 26, 0.9);
}

.home-drawer-avatar {
  width: 100%;
  height: 100%;
  border-radius: 50%;
  display: block;
}

.home-drawer-copy {
  flex: 1;
  min-width: 0;
}

.home-drawer-name,
.home-drawer-meta {
  display: block;
}

.home-drawer-name {
  font-size: 26rpx;
  font-weight: 600;
  color: rgba(255, 255, 255, 0.94);
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}

.home-drawer-meta {
  margin-top: 6rpx;
  font-size: 18rpx;
  color: rgba(255, 255, 255, 0.52);
}

.home-drawer-list {
  flex: 1;
  min-height: 0;
  padding: 16rpx 16rpx 24rpx;
  box-sizing: border-box;
  background: #FFFFFF;
}

.home-drawer-item {
  width: 100%;
  min-height: 78rpx;
  padding: 0 16rpx;
  border-radius: 18rpx;
  box-sizing: border-box;
  display: flex;
  align-items: center;
  gap: 18rpx;
  color: #18222E;
  transition: background 120ms ease, color 120ms ease;
}

.home-drawer-item-hover {
  background: #F2F5F9;
}

.home-drawer-item.is-active {
  color: #C74E0F;
  background: #FCEBDF;
  font-weight: 600;
}

.home-drawer-item-icon {
  width: 42rpx;
  height: 42rpx;
  display: flex;
  align-items: center;
  justify-content: center;
  color: #52637A;
  flex-shrink: 0;
}

.home-drawer-item.is-active .home-drawer-item-icon {
  color: #E8621A;
}

.home-drawer-item-icon-text {
  font-family: "Phosphor";
  font-size: 34rpx;
  line-height: 1;
}

.home-drawer-item-label {
  flex: 1;
  min-width: 0;
  font-size: 25rpx;
  letter-spacing: 1rpx;
}

.home-drawer-item-arrow {
  font-size: 32rpx;
  color: #B7C1CE;
  line-height: 1;
}

/* Session control: 退出登录不参与菜单滚动，固定在抽屉脚部版本条上方 */
.home-drawer-session {
  flex-shrink: 0;
  padding: 6rpx 16rpx 10rpx;
  background: #FFFFFF;
}

/* 虚线撕口呼应票据语义：上方是可浏览的业务目录，下方是会话开关 */
.home-drawer-session-line {
  margin: 0 14rpx 14rpx;
  border-top: 1rpx dashed #D9E0E9;
}

.home-drawer-logout {
  min-height: 88rpx;
  padding: 12rpx 16rpx;
  box-sizing: border-box;
  border: 1rpx solid #F0E1DB;
  border-radius: 20rpx;
  display: flex;
  align-items: center;
  gap: 16rpx;
  background: linear-gradient(180deg, #FFFDFC 0%, #FBF5F2 100%);
  box-shadow: inset 0 1rpx 0 rgba(255, 255, 255, 0.9);
  transition: background 120ms ease, border-color 120ms ease;
}

.home-drawer-logout-hover {
  background: #FCEFEA;
  border-color: #EBCFC5;
}

.home-drawer-logout-plate {
  width: 52rpx;
  height: 52rpx;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  color: #B04330;
  background: #F9E8E2;
  border: 1rpx solid #F1D6CC;
  flex-shrink: 0;
}

/* 纯 CSS 电源符号：与仪器面板的硬件开关语义一致，不依赖图标字体字形 */
.home-drawer-logout-power {
  position: relative;
  width: 24rpx;
  height: 24rpx;
  box-sizing: border-box;
  border: 3rpx solid currentColor;
  border-top-color: transparent;
  border-radius: 50%;
}

.home-drawer-logout-power::before {
  content: '';
  position: absolute;
  top: -5rpx;
  left: 50%;
  width: 3rpx;
  height: 13rpx;
  margin-left: -1.5rpx;
  border-radius: 3rpx;
  background: currentColor;
}

.home-drawer-logout-copy {
  flex: 1;
  min-width: 0;
  display: flex;
  flex-direction: column;
}

.home-drawer-logout-label {
  font-size: 25rpx;
  font-weight: 600;
  line-height: 1.2;
  color: #96351F;
  letter-spacing: 1rpx;
}

.home-drawer-logout-meta {
  margin-top: 4rpx;
  font-family: "Bahnschrift", "DIN Alternate", "Segoe UI", sans-serif;
  font-size: 15rpx;
  line-height: 1;
  color: #BCA096;
  letter-spacing: 3rpx;
}

/* ESC 键帽只作控制台暗示，整行都是点击热区 */
.home-drawer-logout-key {
  flex-shrink: 0;
  min-width: 60rpx;
  height: 34rpx;
  padding: 0 10rpx;
  box-sizing: border-box;
  border: 1rpx solid #E7D9D2;
  border-bottom-width: 3rpx;
  border-radius: 10rpx;
  display: flex;
  align-items: center;
  justify-content: center;
  background: #FBF7F4;
}

.home-drawer-logout-key text {
  font-family: "Bahnschrift", "DIN Alternate", "Segoe UI", sans-serif;
  font-size: 15rpx;
  line-height: 1;
  color: #A9887C;
  letter-spacing: 1rpx;
}

.home-drawer-foot {
  flex-shrink: 0;
  padding: 20rpx 30rpx;
  border-top: 1rpx solid #E3E8EF;
  display: flex;
  align-items: center;
  justify-content: space-between;
  font-family: "Bahnschrift", "DIN Alternate", "Segoe UI", sans-serif;
  font-size: 18rpx;
  color: #8C99A9;
  letter-spacing: 2rpx;
}

/* Hero instrument panel */
.hero-enter {
  position: relative;
  z-index: 1;
}

.header-card {
  position: relative;
  min-height: 318rpx;
  padding: 24rpx 34rpx 104rpx;
  box-sizing: border-box;
  color: #FFFFFF;
  background: linear-gradient(180deg, #0B1826 0%, #0F2135 54%, #14334F 100%);
  overflow: hidden;
}

.header-card::before {
  content: '';
  position: absolute;
  inset: 0;
  background-image: radial-gradient(circle at 1rpx 1rpx, rgba(255, 255, 255, 0.055) 1rpx, transparent 0);
  background-size: 34rpx 34rpx;
  pointer-events: none;
}

.hero-rings {
  position: absolute;
  top: -68rpx;
  right: -136rpx;
  width: 480rpx;
  height: 480rpx;
  pointer-events: none;
}

.hero-ring,
.hero-ring-signal {
  position: absolute;
  top: 50%;
  left: 50%;
  border-radius: 50%;
  transform: translate(-50%, -50%);
  box-sizing: border-box;
}

.hero-ring {
  border: 2rpx solid rgba(255, 255, 255, 0.07);
}

.hero-ring.ring-one {
  width: 448rpx;
  height: 448rpx;
  border-color: rgba(255, 255, 255, 0.05);
}

.hero-ring.ring-two {
  width: 344rpx;
  height: 344rpx;
}

.hero-ring.ring-three {
  width: 244rpx;
  height: 244rpx;
  border-color: rgba(255, 255, 255, 0.08);
}

.hero-ring.ring-four {
  width: 146rpx;
  height: 146rpx;
  border-color: rgba(255, 255, 255, 0.05);
}

.hero-ring-signal {
  width: 344rpx;
  height: 344rpx;
  border-top: 5rpx solid rgba(232, 98, 26, 0.88);
  border-right: 5rpx solid transparent;
  border-bottom: 5rpx solid transparent;
  border-left: 5rpx solid transparent;
  transform: translate(-50%, -50%) rotate(-40deg);
}

.hero-cross {
  position: absolute;
  top: 50%;
  left: 50%;
  background: rgba(255, 255, 255, 0.035);
  transform: translate(-50%, -50%);
}

.hero-cross-horizontal {
  width: 448rpx;
  height: 2rpx;
}

.hero-cross-vertical {
  width: 2rpx;
  height: 448rpx;
}

.hero-user-row {
  position: relative;
  z-index: 2;
  display: flex;
  align-items: center;
  gap: 22rpx;
  transition: transform 120ms cubic-bezier(0.32, 0.72, 0.28, 1), opacity 120ms ease;
}

.avatar-wrap {
  position: relative;
  width: 92rpx;
  height: 92rpx;
  padding: 4rpx;
  border-radius: 50%;
  box-sizing: border-box;
  background: linear-gradient(135deg, #F4832F, #E15A10);
  border: 3rpx solid rgba(255, 255, 255, 0.38);
  box-shadow: 0 8rpx 24rpx rgba(0, 0, 0, 0.3);
  flex-shrink: 0;
}

.avatar {
  width: 100%;
  height: 100%;
  display: block;
  border-radius: 50%;
  background: #FFFFFF;
}

.hero-user-copy {
  flex: 1;
  min-width: 0;
}

.hero-greeting-row {
  display: flex;
  align-items: center;
  gap: 14rpx;
  min-width: 0;
}

.greeting {
  min-width: 0;
  font-size: 31rpx;
  font-weight: 600;
  line-height: 1.3;
  letter-spacing: 1rpx;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}

.duty-pill {
  flex-shrink: 0;
  padding: 5rpx 14rpx;
  border-radius: 999rpx;
  display: flex;
  align-items: center;
  gap: 8rpx;
  color: rgba(255, 255, 255, 0.86);
  background: rgba(255, 255, 255, 0.13);
  font-size: 18rpx;
}

.duty-dot {
  width: 11rpx;
  height: 11rpx;
  border-radius: 50%;
  background: #34D399;
  box-shadow: 0 0 12rpx #34D399;
}

.header-meta {
  display: block;
  margin-top: 8rpx;
  font-size: 21rpx;
  line-height: 1.35;
  color: rgba(255, 255, 255, 0.62);
  letter-spacing: 1rpx;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}

.hero-chevron {
  flex-shrink: 0;
  font-size: 36rpx;
  color: rgba(255, 255, 255, 0.4);
  line-height: 1;
}

.hero-clock-row {
  position: relative;
  z-index: 2;
  margin-top: 38rpx;
  display: flex;
  align-items: flex-end;
  justify-content: space-between;
}

.hero-clock-label {
  display: block;
  margin-bottom: 10rpx;
  color: rgba(255, 255, 255, 0.42);
  font-family: "Bahnschrift", "DIN Alternate", "Segoe UI", sans-serif;
  font-size: 16rpx;
  letter-spacing: 5rpx;
}

.hero-clock-value {
  display: flex;
  align-items: baseline;
  font-family: "Bahnschrift", "DIN Alternate", "Segoe UI", sans-serif;
  font-size: 70rpx;
  font-weight: 600;
  line-height: 1;
  letter-spacing: 4rpx;
}

.hero-clock-seconds {
  margin-left: 10rpx;
  font-size: 28rpx;
  font-weight: 500;
  color: rgba(255, 255, 255, 0.5);
  letter-spacing: 2rpx;
}

.hero-date-block {
  flex-shrink: 0;
  text-align: right;
  transition: transform 120ms cubic-bezier(0.32, 0.72, 0.28, 1), opacity 120ms ease;
}

.hero-date-main,
.hero-date-week {
  display: block;
}

.hero-date-main {
  font-size: 24rpx;
  font-weight: 600;
  letter-spacing: 1rpx;
}

.hero-date-week {
  margin-top: 6rpx;
  font-size: 20rpx;
  color: rgba(255, 255, 255, 0.58);
}

.calendar-pill {
  margin-top: 12rpx;
  padding: 6rpx 16rpx;
  border: 1rpx solid rgba(232, 98, 26, 0.46);
  border-radius: 999rpx;
  display: inline-flex;
  align-items: center;
  gap: 5rpx;
  color: #FF9A5C;
  background: rgba(232, 98, 26, 0.12);
  font-size: 18rpx;
  letter-spacing: 1rpx;
}

.calendar-pill-arrow {
  font-size: 22rpx;
  line-height: 1;
}

.hero-beam {
  position: absolute;
  left: 0;
  right: 0;
  bottom: 0;
  height: 3rpx;
  background: linear-gradient(90deg, transparent, rgba(232, 98, 26, 0.85) 28%, rgba(255, 158, 90, 0.96) 50%, rgba(232, 98, 26, 0.85) 72%, transparent);
  box-shadow: 0 0 22rpx rgba(232, 98, 26, 0.55);
}

/* Floating live statistics */
.stats-enter {
  position: relative;
  z-index: 3;
  margin: -66rpx 28rpx 0;
}

.stats-row {
  min-height: 120rpx;
  box-sizing: border-box;
  border: 1rpx solid #E3E8EF;
  border-radius: 28rpx;
  display: flex;
  align-items: stretch;
  background: #FFFFFF;
  box-shadow: 0 28rpx 52rpx -28rpx rgba(16, 32, 51, 0.28);
  overflow: hidden;
}

.stat-card {
  --stat-accent: #E8621A;
  --stat-tint: rgba(232, 98, 26, 0.06);
  flex: 1;
  min-width: 0;
  min-height: 120rpx;
  padding: 18rpx 16rpx 16rpx;
  box-sizing: border-box;
  display: flex;
  align-items: flex-start;
  position: relative;
  background: linear-gradient(160deg, rgba(255, 255, 255, 0) 48%, var(--stat-tint) 100%);
  overflow: hidden;
  transition: transform 120ms cubic-bezier(0.32, 0.72, 0.28, 1), opacity 120ms ease;
}

.stat-card.has-divider::before {
  content: '';
  position: absolute;
  top: 18rpx;
  bottom: 18rpx;
  left: 0;
  width: 1rpx;
  background: #E3E8EF;
}

.stat-card::after {
  content: '';
  position: absolute;
  left: 16rpx;
  bottom: 0;
  width: 46rpx;
  height: 4rpx;
  border-radius: 999rpx 999rpx 0 0;
  background: var(--stat-accent);
  box-shadow: 0 -4rpx 12rpx -4rpx var(--stat-accent);
}

.stat-engineer {
  --stat-accent: #E8621A;
  --stat-tint: rgba(232, 98, 26, 0.07);
}

.stat-business {
  --stat-accent: #159A91;
  --stat-tint: rgba(21, 154, 145, 0.07);
}

.stat-announcement {
  --stat-accent: #315F91;
  --stat-tint: rgba(49, 95, 145, 0.07);
}

.stat-icon-wrap {
  position: absolute;
  right: -12rpx;
  bottom: -22rpx;
  width: 122rpx;
  height: 122rpx;
  display: flex;
  align-items: center;
  justify-content: center;
  color: var(--stat-accent);
  opacity: 0.28;
  pointer-events: none;
}

.stat-icon-text {
  font-family: "Phosphor";
  font-size: 112rpx;
  line-height: 1;
  color: currentColor;
}

.stat-copy {
  position: relative;
  top: 5rpx;
  z-index: 1;
  width: 100%;
  min-width: 0;
}

.stat-value,
.stat-label {
  display: block;
}

.stat-value {
  font-family: "Bahnschrift", "DIN Alternate", "Segoe UI", sans-serif;
  font-size: 40rpx;
  font-weight: 600;
  line-height: 1;
  letter-spacing: 1rpx;
  color: #18222E;
}

.stat-label {
  margin-top: 5rpx;
  font-size: 20rpx;
  line-height: 1.2;
  color: #5C6B7D;
  white-space: nowrap;
}

/* Shared page sections */
.home-section {
  margin: 36rpx 28rpx 0;
}

.section-bar {
  margin-bottom: 18rpx;
  display: flex;
  align-items: baseline;
  justify-content: space-between;
}

.quick-section-bar {
  margin-bottom: 10rpx;
  align-items: center;
}

.section-title {
  position: relative;
  padding-left: 18rpx;
  font-size: 28rpx;
  font-weight: 600;
  line-height: 1.3;
  letter-spacing: 1rpx;
  color: #18222E;
}

.section-title::before {
  content: '';
  position: absolute;
  top: 5rpx;
  bottom: 5rpx;
  left: 0;
  width: 6rpx;
  border-radius: 4rpx;
  background: #E8621A;
}

.section-more {
  font-size: 20rpx;
  color: #8C99A9;
}

.refresh-btn {
  min-height: 52rpx;
  padding: 0 20rpx;
  border-radius: 999rpx;
  box-sizing: border-box;
  display: flex;
  align-items: center;
  align-self: center;
  justify-content: center;
  color: #C74E0F;
  background: #FCEBDF;
  transition: transform 120ms cubic-bezier(0.32, 0.72, 0.28, 1), opacity 120ms ease;
}

.refresh-text {
  display: block;
  font-size: 22rpx;
  font-weight: 600;
  line-height: 1.2;
}

/* Pending carousel */
.pending-swiper {
  height: 232rpx;
  overflow: visible;
}

.pending-card {
  position: relative;
  height: 100%;
  margin-right: 16rpx;
  padding: 25rpx 27rpx 22rpx;
  box-sizing: border-box;
  border: 1rpx solid #E3E8EF;
  border-radius: 28rpx;
  background: #FFFFFF;
  overflow: hidden;
  transition: transform 120ms cubic-bezier(0.32, 0.72, 0.28, 1), opacity 120ms ease;
}

.pending-label,
.pending-detail {
  display: block;
}

.pending-label {
  padding-right: 70rpx;
  font-size: 27rpx;
  font-weight: 600;
  color: #18222E;
  letter-spacing: 1rpx;
}

.pending-badge {
  position: absolute;
  top: 22rpx;
  right: 24rpx;
  min-width: 38rpx;
  height: 38rpx;
  padding: 0 11rpx;
  box-sizing: border-box;
  border-radius: 999rpx;
  display: flex;
  align-items: center;
  justify-content: center;
  color: #FFFFFF;
  /* Reuse the original per-card palette retained in the card data. */
  background: var(--pending-accent, #E8621A);
  box-shadow: 0 6rpx 16rpx -4rpx var(--pending-glow, rgba(232, 98, 26, 0.24));
  font-family: "Bahnschrift", "DIN Alternate", "Segoe UI", sans-serif;
  font-size: 20rpx;
  font-weight: 600;
}

.pending-detail {
  min-height: 62rpx;
  margin-top: 12rpx;
  font-size: 21rpx;
  line-height: 1.5;
  color: #5C6B7D;
  overflow: hidden;
}

.pending-footer {
  position: absolute;
  right: 27rpx;
  bottom: 25rpx;
  left: 27rpx;
  display: flex;
  align-items: flex-end;
  justify-content: space-between;
}

.pending-metric {
  display: flex;
  align-items: baseline;
}

.pending-value {
  font-family: "Bahnschrift", "DIN Alternate", "Segoe UI", sans-serif;
  font-size: 52rpx;
  font-weight: 700;
  line-height: 1;
  color: var(--pending-color, #18222E);
  letter-spacing: 1rpx;
}

.pending-unit {
  margin-left: 6rpx;
  font-size: 19rpx;
  color: #8C99A9;
}

.pending-go {
  display: flex;
  align-items: flex-end;
  gap: 12rpx;
  font-size: 24rpx;
  font-weight: 600;
  line-height: 1;
  color: var(--pending-accent, #C74E0F);
}

.pending-go-label {
  /* Optically align the label's lower edge with the larger arrow glyph. */
  transform: translateY(-8rpx);
}

.pending-go-arrow {
  font-size: 52rpx;
  line-height: 1;
}

.pending-dots {
  position: relative;
  width: 96rpx;
  height: 24rpx;
  margin: 18rpx auto 0;
  padding: 0 8rpx;
  box-sizing: border-box;
  display: flex;
  align-items: center;
  gap: 16rpx;
  overflow: visible;
}

.pending-dot {
  width: 8rpx;
  height: 8rpx;
  flex-shrink: 0;
  border-radius: 999rpx;
  background: #D5DCE4;
  opacity: 0.82;
  transition: opacity 260ms ease, transform 320ms cubic-bezier(0.22, 1, 0.36, 1);
}

.pending-dot.active {
  opacity: 0;
  transform: scale(0.45);
}

.pending-dot-blob {
  position: absolute;
  top: 50%;
  left: 0;
  z-index: 1;
  width: 24rpx;
  height: 10rpx;
  border-radius: 999rpx;
  background: linear-gradient(90deg, #CF4F13 0%, #E8621A 58%, #F38A46 100%);
  box-shadow:
    inset 0 1rpx 0 rgba(255, 255, 255, 0.34),
    0 4rpx 10rpx -5rpx rgba(207, 79, 19, 0.58);
  transition: transform 460ms cubic-bezier(0.4, 0, 0.2, 1);
  animation-duration: 460ms;
  animation-timing-function: cubic-bezier(0.4, 0, 0.2, 1);
  animation-fill-mode: both;
  will-change: transform, width, height, border-radius;
}

.pending-dot-blob-0 {
  animation-name: pending-dot-morph-0;
}

.pending-dot-blob-1 {
  animation-name: pending-dot-morph-1;
}

.pending-dot-blob-2 {
  animation-name: pending-dot-morph-2;
}

.pending-dot-blob-3 {
  animation-name: pending-dot-morph-3;
}

@keyframes pending-dot-morph-0 {
  0%, 100% { width: 24rpx; height: 10rpx; border-radius: 999rpx; }
  44% { width: 32rpx; height: 9rpx; border-radius: 60% 40% 40% 60%; }
  70% { width: 24rpx; height: 10rpx; border-radius: 999rpx; }
  86% { width: 23rpx; height: 11rpx; border-radius: 47% 53% 52% 48%; }
}

@keyframes pending-dot-morph-1 {
  0%, 100% { width: 24rpx; height: 10rpx; border-radius: 999rpx; }
  44% { width: 32rpx; height: 9rpx; border-radius: 60% 40% 40% 60%; }
  70% { width: 24rpx; height: 10rpx; border-radius: 999rpx; }
  86% { width: 23rpx; height: 11rpx; border-radius: 47% 53% 52% 48%; }
}

@keyframes pending-dot-morph-2 {
  0%, 100% { width: 24rpx; height: 10rpx; border-radius: 999rpx; }
  44% { width: 32rpx; height: 9rpx; border-radius: 60% 40% 40% 60%; }
  70% { width: 24rpx; height: 10rpx; border-radius: 999rpx; }
  86% { width: 23rpx; height: 11rpx; border-radius: 47% 53% 52% 48%; }
}

@keyframes pending-dot-morph-3 {
  0%, 100% { width: 24rpx; height: 10rpx; border-radius: 999rpx; }
  44% { width: 32rpx; height: 9rpx; border-radius: 60% 40% 40% 60%; }
  70% { width: 24rpx; height: 10rpx; border-radius: 999rpx; }
  86% { width: 23rpx; height: 11rpx; border-radius: 47% 53% 52% 48%; }
}

/* Quick actions */
.quick-grid {
  padding: 28rpx 12rpx 24rpx;
  border: 1rpx solid #E3E8EF;
  border-radius: 28rpx;
  display: flex;
  flex-wrap: wrap;
  background: #FFFFFF;
  box-shadow: 0 16rpx 34rpx -28rpx rgba(16, 32, 51, 0.3);
}

.quick-item {
  flex: 0 0 25%;
  width: 25%;
  min-width: 0;
  padding: 14rpx 0;
  box-sizing: border-box;
  display: flex;
  flex-direction: column;
  align-items: center;
  transition: transform 120ms cubic-bezier(0.32, 0.72, 0.28, 1), opacity 120ms ease;
}

.quick-icon-wrap {
  position: relative;
}

.quick-icon {
  width: 88rpx;
  height: 88rpx;
  border-radius: 27rpx;
  display: flex;
  align-items: center;
  justify-content: center;
  background: #46586E;
}

.quick-myPending .quick-icon {
  background: #E8621A;
}

.quick-calendar .quick-icon {
  background: #3B82C4;
}

.quick-location .quick-icon {
  background: #3D9A6C;
}

.quick-directory .quick-icon {
  background: #7A6FD0;
}

.quick-help .quick-icon {
  background: #3A9BB5;
}

.quick-board .quick-icon {
  background: #C98F2D;
}

.quick-office .quick-icon {
  background: #4A6A8A;
}

.quick-profile .quick-icon {
  background: #C4677C;
}

.quick-icon-image {
  width: 57rpx;
  height: 57rpx;
  display: block;
}

.quick-icon-text {
  color: #FFFFFF;
  font-size: 27rpx;
  font-weight: 600;
}

.quick-badge {
  position: absolute;
  top: -10rpx;
  right: -12rpx;
  min-width: 32rpx;
  height: 32rpx;
  padding: 0 8rpx;
  box-sizing: border-box;
  border: 3rpx solid #FFFFFF;
  border-radius: 999rpx;
  color: #FFFFFF;
  background: #E8621A;
  box-shadow: 0 5rpx 12rpx -2rpx rgba(232, 98, 26, 0.6);
  font-family: "Bahnschrift", "DIN Alternate", "Segoe UI", sans-serif;
  font-size: 18rpx;
  font-weight: 600;
  line-height: 29rpx;
  text-align: center;
}

.quick-label {
  display: block;
  max-width: 100%;
  margin-top: 11rpx;
  font-size: 20rpx;
  line-height: 1.3;
  color: #39465A;
  text-align: center;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}

/* Business module groups */
.module-groups {
  padding-bottom: 4rpx;
}

.module-group {
  padding: 26rpx 24rpx 28rpx;
  border: 1rpx solid #E3E8EF;
  border-radius: 28rpx;
  box-sizing: border-box;
  background: #FFFFFF;
  box-shadow: 0 16rpx 36rpx -32rpx rgba(16, 32, 51, 0.34);
}

.module-group-head,
.module-group-heading {
  display: flex;
  align-items: flex-start;
}

.module-group-head {
  justify-content: space-between;
  gap: 18rpx;
}

.module-group-heading {
  flex: 1;
  min-width: 0;
}

.module-group-copy {
  flex: 1;
  min-width: 0;
  padding-left: 8rpx;
  box-sizing: border-box;
}

.module-group-title,
.module-group-note {
  display: block;
}

.module-group-title {
  font-size: 30rpx;
  font-weight: 600;
  line-height: 1.25;
  color: #18222E;
  letter-spacing: 1rpx;
}

.module-group-note {
  margin-top: 8rpx;
  font-size: 20rpx;
  line-height: 1.4;
  color: #8C99A9;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}

.module-group-count {
  flex-shrink: 0;
  margin-top: 2rpx;
  padding: 6rpx 16rpx;
  border-radius: 999rpx;
  display: flex;
  align-items: baseline;
  gap: 4rpx;
  color: #51637A;
  background: #EEF2F7;
  font-size: 18rpx;
}

.module-group-count-value {
  font-family: "Bahnschrift", "DIN Alternate", "Segoe UI", sans-serif;
  font-size: 21rpx;
  font-weight: 600;
}

.module-grid {
  margin-top: 16rpx;
  display: flex;
  flex-wrap: wrap;
}

.module-item {
  flex: 0 0 25%;
  width: 25%;
  min-width: 0;
  padding: 14rpx 0;
  box-sizing: border-box;
  display: flex;
  flex-direction: column;
  align-items: center;
  transition: transform 120ms cubic-bezier(0.32, 0.72, 0.28, 1), opacity 120ms ease;
}

.module-icon-wrap {
  position: relative;
}

.module-icon {
  width: 90rpx;
  height: 90rpx;
  border-radius: 26rpx;
  display: flex;
  align-items: center;
  justify-content: center;
  color: #46586E;
  background: #F1F4F8;
}

.module-icon-text {
  font-family: "Phosphor";
  font-size: 44rpx;
  line-height: 1;
}

.module-badge {
  position: absolute;
  min-width: 31rpx;
  height: 31rpx;
  padding: 0 7rpx;
  box-sizing: border-box;
  border: 3rpx solid #FFFFFF;
  border-radius: 999rpx;
  color: #FFFFFF;
  font-family: "Bahnschrift", "DIN Alternate", "Segoe UI", sans-serif;
  font-size: 17rpx;
  font-weight: 600;
  line-height: 28rpx;
  text-align: center;
  z-index: 2;
}

.module-badge-right {
  top: -9rpx;
  right: -13rpx;
  background: #E8621A;
  box-shadow: 0 5rpx 12rpx -2rpx rgba(232, 98, 26, 0.56);
}

.module-badge-left {
  top: -9rpx;
  left: -13rpx;
  background: #2FA36B;
  box-shadow: 0 5rpx 12rpx -2rpx rgba(47, 163, 107, 0.5);
}

.module-item-label {
  display: block;
  max-width: 100%;
  margin-top: 11rpx;
  padding: 0 3rpx;
  box-sizing: border-box;
  font-size: 20rpx;
  line-height: 1.32;
  color: #3B4759;
  text-align: center;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}

.page-footer {
  padding: 48rpx 0 70rpx;
  display: flex;
  flex-direction: column;
  align-items: center;
  color: #A7B2C0;
  font-size: 18rpx;
  letter-spacing: 2rpx;
}

.page-footer-line {
  width: 62rpx;
  height: 1rpx;
  margin-bottom: 18rpx;
  background: #D5DCE4;
}

/* Centered personal-task popup. This deliberately is not a bottom sheet. */
.pending-dialog-mask {
  position: fixed;
  inset: 0;
  z-index: 98;
  padding: 40rpx 30rpx;
  box-sizing: border-box;
  display: flex;
  align-items: center;
  justify-content: center;
  background: rgba(9, 16, 26, 0.42);
  opacity: 0;
  backdrop-filter: blur(0);
  -webkit-backdrop-filter: blur(0);
  transition: opacity 220ms ease, backdrop-filter 220ms ease, -webkit-backdrop-filter 220ms ease;
}

.pending-dialog-mask.is-visible {
  opacity: 1;
  backdrop-filter: blur(8rpx);
  -webkit-backdrop-filter: blur(8rpx);
}

.pending-dialog-panel {
  position: relative;
  width: 100%;
  max-width: 640rpx;
  max-height: 80vh;
  padding: 36rpx 30rpx 28rpx;
  box-sizing: border-box;
  border-radius: 32rpx;
  background: #FFFFFF;
  box-shadow: 0 48rpx 100rpx -34rpx rgba(9, 16, 26, 0.58);
  overflow: hidden;
  opacity: 0;
  transform: translateY(26rpx) scale(0.94);
  transition: opacity 220ms ease, transform 300ms cubic-bezier(0.32, 0.72, 0.28, 1);
}

.pending-dialog-panel.is-visible {
  opacity: 1;
  transform: translateY(0) scale(1);
}

.pending-dialog-signal,
.location-dialog-signal {
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  height: 5rpx;
  background: linear-gradient(90deg, transparent, #E8621A 28%, #FF9A5C 50%, #E8621A 72%, transparent);
  box-shadow: 0 0 18rpx rgba(232, 98, 26, 0.45);
}

.pending-dialog-head {
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  gap: 20rpx;
}

.pending-dialog-copy {
  min-width: 0;
}

.pending-dialog-eyebrow,
.pending-dialog-title,
.pending-dialog-subtitle {
  display: block;
}

.pending-dialog-eyebrow {
  font-family: "Bahnschrift", "DIN Alternate", "Segoe UI", sans-serif;
  font-size: 16rpx;
  color: #8C99A9;
  letter-spacing: 4rpx;
}

.pending-dialog-title {
  margin-top: 8rpx;
  font-size: 32rpx;
  font-weight: 600;
  color: #18222E;
}

.pending-dialog-subtitle {
  margin-top: 8rpx;
  font-size: 22rpx;
  color: #5C6B7D;
}

.pending-dialog-close {
  width: 52rpx;
  height: 52rpx;
  border-radius: 16rpx;
  display: flex;
  align-items: center;
  justify-content: center;
  color: #46586E;
  background: #F1F4F8;
  flex-shrink: 0;
}

.pending-dialog-close-text {
  font-size: 36rpx;
  line-height: 1;
}

.pending-dialog-list {
  max-height: 50vh;
  margin-top: 22rpx;
  overflow-y: auto;
}

.pending-dialog-item {
  min-height: 86rpx;
  padding: 14rpx 4rpx;
  border-bottom: 1rpx solid #EEF1F5;
  box-sizing: border-box;
  display: flex;
  align-items: center;
  gap: 16rpx;
  opacity: 0;
  transform: translateY(14rpx);
  transition: opacity 220ms ease, transform 300ms cubic-bezier(0.32, 0.72, 0.28, 1);
}

.pending-dialog-item.is-visible {
  opacity: 1;
  transform: translateY(0);
}

.pending-dialog-item-icon {
  width: 62rpx;
  height: 62rpx;
  border-radius: 18rpx;
  display: flex;
  align-items: center;
  justify-content: center;
  color: #46586E;
  background: #F1F4F8;
  flex-shrink: 0;
}

.pending-dialog-item-icon-text {
  font-family: "Phosphor";
  font-size: 31rpx;
  line-height: 1;
}

.pending-dialog-item-copy {
  flex: 1;
  min-width: 0;
}

.pending-dialog-item-title,
.pending-dialog-item-note {
  display: block;
}

.pending-dialog-item-title {
  font-size: 25rpx;
  font-weight: 600;
  color: #18222E;
}

.pending-dialog-item-note {
  margin-top: 5rpx;
  font-size: 19rpx;
  line-height: 1.35;
  color: #8C99A9;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}

.pending-dialog-count-pill {
  /* Keep the task count in a compact, balanced circle. */
  width: 54rpx;
  min-width: 54rpx;
  height: 54rpx;
  padding: 0;
  box-sizing: border-box;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  color: #C74E0F;
  background: linear-gradient(180deg, #FFF3EA 0%, #FCEBDF 100%);
  box-shadow:
    inset 0 1rpx 0 rgba(255, 255, 255, 0.76),
    0 4rpx 10rpx rgba(199, 78, 15, 0.08);
  flex-shrink: 0;
}

.pending-dialog-count-text {
  /* Use a broader, cleaner display face for quick count scanning. */
  font-family: "DIN Alternate", "SF Pro Display", "Helvetica Neue", sans-serif;
  font-size: 28rpx;
  font-weight: 700;
  line-height: 1;
  letter-spacing: 1rpx;
}

.pending-dialog-btn {
  height: 82rpx;
  margin-top: 24rpx;
  border-radius: 22rpx;
  display: flex;
  align-items: center;
  justify-content: center;
  color: #FFFFFF;
  background: #E8621A;
  box-shadow: 0 16rpx 32rpx -16rpx rgba(232, 98, 26, 0.72);
}

.pending-dialog-btn-hover {
  opacity: 0.86;
  transform: scale(0.98);
}

.pending-dialog-btn-text {
  font-size: 27rpx;
  font-weight: 600;
  letter-spacing: 2rpx;
}

/* Location alert reuses the same instrument-panel visual language. */
.location-dialog-mask {
  position: fixed;
  inset: 0;
  z-index: 99;
  padding: 40rpx;
  box-sizing: border-box;
  display: flex;
  align-items: center;
  justify-content: center;
  background: rgba(9, 16, 26, 0.48);
  backdrop-filter: blur(8rpx);
  -webkit-backdrop-filter: blur(8rpx);
}

.location-dialog-panel {
  position: relative;
  width: 100%;
  max-width: 620rpx;
  padding: 38rpx 32rpx 28rpx;
  border-radius: 32rpx;
  box-sizing: border-box;
  background: #FFFFFF;
  box-shadow: 0 48rpx 100rpx -34rpx rgba(9, 16, 26, 0.58);
  overflow: hidden;
}

.location-dialog-title,
.location-dialog-message {
  display: block;
}

.location-dialog-title {
  font-size: 30rpx;
  font-weight: 600;
  color: #18222E;
}

.location-dialog-message {
  margin-top: 16rpx;
  font-size: 24rpx;
  line-height: 1.65;
  color: #5C6B7D;
}

.location-dialog-actions {
  margin-top: 28rpx;
  display: flex;
  gap: 16rpx;
}

.location-dialog-btn {
  flex: 1;
  min-height: 78rpx;
  border-radius: 20rpx;
  display: flex;
  align-items: center;
  justify-content: center;
  box-sizing: border-box;
}

.location-dialog-btn-retry {
  color: #FFFFFF;
  background: #E8621A;
  box-shadow: 0 14rpx 28rpx -16rpx rgba(232, 98, 26, 0.7);
}

.location-dialog-btn-confirm {
  color: #18222E;
  background: #F1F4F8;
  border: 1rpx solid #E3E8EF;
}

.location-dialog-btn-text {
  font-size: 26rpx;
  font-weight: 600;
  color: #FFFFFF;
}

.location-dialog-btn-text-dark {
  color: #18222E;
}

/* Logout confirm: 深色头部沿用抽屉的仪器面板，朱红只留给退出动作本身 */
.logout-dialog-mask {
  position: fixed;
  inset: 0;
  z-index: 100;
  padding: 40rpx 30rpx;
  box-sizing: border-box;
  display: flex;
  align-items: center;
  justify-content: center;
  background: rgba(9, 16, 26, 0.42);
  opacity: 0;
  backdrop-filter: blur(0);
  -webkit-backdrop-filter: blur(0);
  transition: opacity 220ms ease, backdrop-filter 220ms ease, -webkit-backdrop-filter 220ms ease;
}

.logout-dialog-mask.is-visible {
  opacity: 1;
  backdrop-filter: blur(8rpx);
  -webkit-backdrop-filter: blur(8rpx);
}

.logout-dialog-panel {
  position: relative;
  width: 100%;
  max-width: 620rpx;
  border-radius: 32rpx;
  background: #FFFFFF;
  box-shadow: 0 48rpx 100rpx -34rpx rgba(9, 16, 26, 0.58);
  overflow: hidden;
  opacity: 0;
  transform: translateY(26rpx) scale(0.94);
  transition: opacity 220ms ease, transform 300ms cubic-bezier(0.32, 0.72, 0.28, 1);
}

.logout-dialog-panel.is-visible {
  opacity: 1;
  transform: translateY(0) scale(1);
}

.logout-dialog-signal {
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  z-index: 2;
  height: 5rpx;
  background: linear-gradient(90deg, transparent, #B04330 28%, #E8765C 50%, #B04330 72%, transparent);
  box-shadow: 0 0 18rpx rgba(176, 67, 48, 0.5);
}

.logout-dialog-head {
  position: relative;
  display: flex;
  align-items: center;
  gap: 20rpx;
  padding: 36rpx 30rpx 30rpx;
  color: #FFFFFF;
  background: linear-gradient(180deg, #0B1826 0%, #0F2135 58%, #14334F 100%);
  overflow: hidden;
}

.logout-dialog-rings {
  position: absolute;
  top: -70rpx;
  right: -80rpx;
  width: 250rpx;
  height: 250rpx;
  pointer-events: none;
}

.logout-dialog-ring {
  position: absolute;
  top: 50%;
  left: 50%;
  border: 2rpx solid rgba(255, 255, 255, 0.07);
  border-radius: 50%;
  transform: translate(-50%, -50%);
}

.logout-dialog-ring.ring-one {
  width: 236rpx;
  height: 236rpx;
}

.logout-dialog-ring.ring-two {
  width: 164rpx;
  height: 164rpx;
}

.logout-dialog-ring.ring-three {
  width: 92rpx;
  height: 92rpx;
  border-color: rgba(216, 98, 72, 0.5);
}

.logout-dialog-power {
  position: relative;
  z-index: 1;
  width: 64rpx;
  height: 64rpx;
  box-sizing: border-box;
  border: 3rpx solid rgba(255, 255, 255, 0.85);
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  color: #FFFFFF;
  background: linear-gradient(135deg, #D86248, #A93222);
  box-shadow: 0 0 24rpx rgba(216, 98, 72, 0.42);
  flex-shrink: 0;
}

.logout-dialog-power-glyph {
  position: relative;
  width: 26rpx;
  height: 26rpx;
  box-sizing: border-box;
  border: 3rpx solid currentColor;
  border-top-color: transparent;
  border-radius: 50%;
}

.logout-dialog-power-glyph::before {
  content: '';
  position: absolute;
  top: -5rpx;
  left: 50%;
  width: 3rpx;
  height: 14rpx;
  margin-left: -1.5rpx;
  border-radius: 3rpx;
  background: currentColor;
}

.logout-dialog-head-copy {
  position: relative;
  z-index: 1;
  flex: 1;
  min-width: 0;
}

.logout-dialog-eyebrow {
  display: block;
  font-family: "Bahnschrift", "DIN Alternate", "Segoe UI", sans-serif;
  font-size: 15rpx;
  color: rgba(255, 255, 255, 0.5);
  letter-spacing: 4rpx;
}

.logout-dialog-title {
  display: block;
  margin-top: 8rpx;
  font-size: 31rpx;
  font-weight: 600;
  color: rgba(255, 255, 255, 0.96);
  letter-spacing: 1rpx;
}

.logout-dialog-body {
  padding: 28rpx 30rpx 30rpx;
}

.logout-dialog-message {
  display: block;
  font-size: 23rpx;
  line-height: 1.65;
  color: #5C6B7D;
}

.logout-dialog-account {
  margin-top: 22rpx;
  padding: 16rpx 18rpx;
  box-sizing: border-box;
  border: 1rpx solid #E9EEF4;
  border-radius: 16rpx;
  display: flex;
  align-items: baseline;
  gap: 14rpx;
  background: #F5F7FA;
}

.logout-dialog-account-label {
  flex-shrink: 0;
  font-size: 18rpx;
  color: #8C99A9;
  letter-spacing: 1rpx;
}

.logout-dialog-account-value {
  flex: 1;
  min-width: 0;
  font-size: 22rpx;
  font-weight: 600;
  color: #18222E;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}

.logout-dialog-actions {
  margin-top: 26rpx;
  display: flex;
  gap: 16rpx;
}

.logout-dialog-btn {
  flex: 1;
  height: 80rpx;
  border-radius: 20rpx;
  display: flex;
  align-items: center;
  justify-content: center;
  box-sizing: border-box;
  transition: opacity 120ms ease, transform 120ms ease;
}

.logout-dialog-btn-hover {
  opacity: 0.86;
  transform: scale(0.98);
}

.logout-dialog-btn-cancel {
  color: #18222E;
  background: #F1F4F8;
  border: 1rpx solid #E3E8EF;
}

.logout-dialog-btn-confirm {
  color: #FFFFFF;
  background: linear-gradient(180deg, #CF5138 0%, #A93222 100%);
  box-shadow: 0 16rpx 32rpx -18rpx rgba(169, 50, 34, 0.72);
}

.logout-dialog-btn-text {
  font-size: 26rpx;
  font-weight: 600;
  letter-spacing: 2rpx;
  color: #FFFFFF;
}

.logout-dialog-btn-text-cancel {
  color: #18222E;
}

@media (max-width: 360px) {
  .header-card {
    padding-left: 28rpx;
    padding-right: 28rpx;
  }

  .greeting {
    font-size: 28rpx;
  }

  .duty-pill {
    display: none;
  }

  .stat-card {
    padding-left: 12rpx;
    padding-right: 12rpx;
  }

  .stat-icon-wrap {
    right: -14rpx;
    bottom: -18rpx;
    width: 108rpx;
    height: 108rpx;
  }

  .stat-icon-text {
    font-size: 100rpx;
  }
}
```

### B · components/auth-state/auth-state.wxss — Home激活.auth-state；.auth-page为非当前pageMode

证据：`Senparc.Weixin.WxOpen.AppDemo/components/auth-state/auth-state.wxss:1–40`；原文件SHA256=`efd7480cefa2e36c0fb5b34919c70a6a27b57bc0a78776bed07474dda4fc7c2f`。

```css
.auth-state {
  padding: 120rpx 48rpx;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 28rpx;
  text-align: center;
  color: #647282;
}
.auth-state-text { font-size: 26rpx; line-height: 1.65; }
.auth-state-spinner {
  width: 34rpx;
  height: 34rpx;
  border: 3rpx solid rgba(100, 114, 130, 0.18);
  border-top-color: #647282;
  border-radius: 50%;
  animation: auth-state-spin 850ms linear infinite;
}
.auth-state-retry {
  margin: 0;
  padding: 0 40rpx;
  border-radius: 40rpx;
  background: #18222E;
  color: #FFFFFF;
  font-size: 26rpx;
  line-height: 2.6;
}
.auth-state-retry::after { border: 0; }
.auth-state-hover { opacity: 0.75; }
@keyframes auth-state-spin { to { transform: rotate(360deg); } }

/* 与首页稳定底壳一致；没有账号字段，冷启动可直接渲染。 */
.auth-page-shell { position: fixed; inset: 0; z-index: 2147483000; background: #EEF1F5; color: #18222E; }
.auth-page-retained { background: transparent; }
.auth-page-nav-row { position: relative; display: flex; align-items: center; justify-content: center; }
.auth-page-title { max-width: 50%; overflow: hidden; white-space: nowrap; text-overflow: ellipsis; font-size: 32rpx; font-weight: 600; }
.auth-page-back { position: absolute; left: 24rpx; width: 72rpx; height: 64rpx; margin: 0; padding: 0; display: flex; align-items: center; justify-content: center; background: transparent; }
.auth-page-back::after { border: 0; }
.auth-page-arrow { width: 17rpx; height: 17rpx; border-left: 4rpx solid #18222E; border-bottom: 4rpx solid #18222E; transform: rotate(45deg); }
.auth-page-error { position: absolute; left: 32rpx; right: 32rpx; top: 30%; padding: 40rpx; display: flex; flex-direction: column; align-items: center; gap: 28rpx; border-radius: 24rpx; background: #FFFFFF; box-shadow: 0 16rpx 60rpx rgba(24, 34, 46, 0.12); text-align: center; }
```

### B · pages/Home/WeatherSky/weather-sky/weather-sky.wxss — Home实际异步天气全部规则与完整关键帧

证据：`Senparc.Weixin.WxOpen.AppDemo/pages/Home/WeatherSky/weather-sky/weather-sky.wxss:1–116`；原文件SHA256=`1e340210183e729fa3db96645ef7bfe16b60d2de742df9dba16f9b7fcded0527`。

```css
:host { display: block; width: 100%; height: 100%; pointer-events: none; }
.sky-shell { position: relative; width: 100%; height: 100%; overflow: hidden; pointer-events: none; background: transparent; }
.sky-scene { position: absolute; inset: 0; opacity: 0; overflow: hidden; pointer-events: none; }
.sky-scene.is-ready { opacity: 1; }
/* 分组在两幅场景之间交错叠放，底图变暗时，旧云仍能平滑退出。 */
.sky-motion-group { position: absolute; inset: 0; pointer-events: none; }
.sky-base-group { z-index: 0; }
.sky-celestial-group { z-index: 1; }
.sky-cloud-group { z-index: 2; }
.sky-mist-group { z-index: 3; }
.sky-discharge-group { z-index: 4; }
.sky-scrim-group { z-index: 5; }
.sky-water-group { z-index: 6; }
.sky-snow-group { z-index: 7; }
/* 一次 3 秒天气过渡：天光 → 云层 → 降水；外层位移不干扰云朵的循环漂移。 */
/* 首屏没有旧天气可切换：整幅天空同步渐显，云保持正常风速，不从屏外加速冲入。 */
.is-initial-entering .sky-motion-group { animation: sky-reveal 3000ms ease both; }
.is-initial-entering .sky-discharge-group { visibility: hidden; }
.is-initial-entering .sky-discharge { animation-play-state: paused; }
.is-entering .sky-base-group, .is-entering .sky-scrim-group { animation: sky-reveal 1000ms ease both; }
.is-entering.towards-fair .sky-base-group { animation-duration: 1800ms; animation-delay: 400ms; }
.is-entering .sky-celestial-group { animation: sky-reveal 1200ms ease 1800ms both; }
.is-entering .sky-cloud-group { animation: sky-cloud-arrive 1600ms cubic-bezier(0.22,0.61,0.36,1) 600ms both; }
.is-entering .sky-mist-group { animation: sky-reveal 2200ms ease 600ms both; }
.is-entering .sky-water-group, .is-entering .sky-snow-group { animation: sky-reveal 1200ms ease 1800ms both; }
.is-entering .sky-discharge-group, .is-leaving .sky-discharge-group { visibility: hidden; }
.is-entering .sky-discharge, .is-leaving .sky-discharge { animation-play-state: paused; }
.is-leaving .sky-celestial-group { animation: sky-conceal 900ms ease both; }
.is-leaving .sky-cloud-group { animation: sky-cloud-depart 1800ms ease 400ms both; }
.is-leaving .sky-mist-group { animation: sky-conceal 1800ms ease 400ms both; }
.is-leaving .sky-water-group, .is-leaving .sky-snow-group { animation: sky-conceal 700ms ease both; }
.is-leaving .sky-scrim-group { animation: sky-conceal 1000ms ease both; }
.sky-shell.is-paused .sky-motion-group { animation-play-state: paused; }
.sky-scene:not(.is-ready) .sky-motion-group { animation-play-state: paused; }
@keyframes sky-reveal { from { opacity: 0; } to { opacity: 1; } }
@keyframes sky-conceal { from { opacity: 1; } to { opacity: 0; } }
@keyframes sky-cloud-arrive { from { opacity: 0; transform: translate3d(-28%,0,0); } to { opacity: 1; transform: translate3d(0,0,0); } }
@keyframes sky-cloud-depart { from { opacity: 1; transform: translate3d(0,0,0); } to { opacity: 0; transform: translate3d(24%,0,0); } }
.sky-image, .sky-precipitation, .sky-scrim, .sky-time-light, .sky-atmosphere, .sky-discharge { position: absolute; inset: 0; width: 100%; height: 100%; pointer-events: none; }
.sky-image { object-fit: cover; transition: opacity 1800ms linear, filter 1800ms linear; }
.sky-stars { position: absolute; inset: 0; transition: opacity 1800ms linear; }
.sky-star { position: absolute; border-radius: 50%; background: #e5edff; box-shadow: 0 0 3px rgba(212,230,255,0.5); }
/* The sun moves under a pixel per minute; transitioning left/top would keep layout running every frame. */
.sky-sun { position: absolute; width: 120px; height: 120px; transform: translate(-50%,-50%); transition: opacity 1800ms linear; }
.sky-sun image, .sky-sun img { position: absolute; inset: 0; width: 100%; height: 100%; transition: opacity 1800ms linear; }
.sky-cloud { position: absolute; left: 0; width: 100%; height: 100%; pointer-events: none; animation: sky-cloud-flight 120s linear infinite; transition: filter 1800ms linear, opacity 1800ms linear; }
.sky-cloud image, .sky-cloud img { display: block; width: var(--cloud-width); height: auto; }
.sky-morning-light { background: #ceddec; }
.sky-evening-light { background: #c79a76; }
.sky-time-light { transition: opacity 1800ms linear; }
.sky-mist { position: absolute; pointer-events: none; animation: sky-mist-drift 40s ease-in-out infinite alternate; }
.sky-mist image, .sky-mist img { display: block; width: 100%; height: 100%; object-fit: cover; }
.sky-discharge { opacity: 0; animation: sky-lightning-strike 17s linear var(--strike-delay) infinite; }
.sky-bolt { position: absolute; object-fit: contain; }
.sky-strike-glow { position: absolute; inset: 0; background: linear-gradient(115deg, rgba(196,215,241,0), rgba(196,215,241,0.14) 65%, rgba(196,215,241,0.04)); }
.sky-particle-cycle { position: absolute; width: 0; height: 0; pointer-events: none; }
.sky-particle { position: absolute; bottom: 0; left: calc(var(--particle-width) * -0.5); width: var(--particle-width); height: var(--particle-height); transform-origin: 50% 100%; animation: sky-rain-fall var(--cycle-duration) linear var(--cycle-delay) infinite; pointer-events: none; }
.is-rain { border-radius: 1px; background: linear-gradient(transparent, rgba(213,229,243,0.9)); }
.is-snow { border-radius: 50%; background: #edf4fa; animation-name: sky-snow-fall; }
.is-ice { border-radius: 1px; background: rgba(214,231,240,0.8); }
.sky-impact-dot { position: absolute; left: -1px; bottom: 0; width: var(--splash-size); height: var(--splash-size); border-radius: 50%; background: #d7e9f5; opacity: 0; animation: sky-splash var(--cycle-duration) linear var(--cycle-delay) infinite; }
.impact-left { --splash-direction: -1; }
.impact-right { --splash-direction: 1; }
.sky-impact-ring { position: absolute; left: -3px; bottom: 0; width: 6px; height: 2px; border: 1px solid rgba(214,235,248,0.8); border-radius: 50%; opacity: 0; animation: sky-ripple var(--cycle-duration) linear var(--cycle-delay) infinite; }
.sky-snow-edge { position: absolute; overflow: hidden; transform: translateY(-100%); pointer-events: none; }
.sky-snow-edge image, .sky-snow-edge img { display: block; width: 100%; min-width: 320px; height: 100%; }
.edge-card { -webkit-mask-image: linear-gradient(90deg, transparent, #000 3%, #000 97%, transparent); mask-image: linear-gradient(90deg, transparent, #000 3%, #000 97%, transparent); }
/* Protect white labels locally while leaving the middle of the sky visible. */
.sky-scrim { background: linear-gradient(180deg, rgba(3,7,12,0.36), transparent 33%, rgba(3,7,12,0.2) 65%, rgba(3,7,12,0.5)), linear-gradient(90deg, rgba(3,7,12,0.48), rgba(3,7,12,0.1) 64%, rgba(3,7,12,0.25)); transition: opacity 1800ms linear; }
/* Clear daylight keeps blue sky saturation instead of a heavy black/gray wash. */
.sky-clear-scrim { background: linear-gradient(180deg, rgba(10,66,124,0.16), rgba(10,66,124,0) 32%, rgba(10,66,124,0.02) 65%, rgba(10,66,124,0.035)), linear-gradient(90deg, rgba(7,47,98,0.2), rgba(7,47,98,0.015) 62%, rgba(7,47,98,0.035)); }
.sky-cloudy-scrim { background: linear-gradient(180deg, rgba(20,48,83,0.18), rgba(20,48,83,0.025) 34%, rgba(20,48,83,0.045) 70%, rgba(20,48,83,0.065)), linear-gradient(90deg, rgba(17,41,70,0.23), rgba(17,41,70,0.02) 65%, rgba(17,41,70,0.1)); }
.sky-fog-scrim { background: linear-gradient(180deg, rgba(22,43,56,0.3), rgba(22,43,56,0.02) 36%, rgba(22,43,56,0.13)), linear-gradient(90deg, rgba(22,43,56,0.43), rgba(22,43,56,0.11) 64%, rgba(22,43,56,0.26)); }
.sky-haze-scrim { background: linear-gradient(180deg, rgba(48,44,36,0.3), rgba(48,44,36,0.02) 38%, rgba(48,44,36,0.15)), linear-gradient(90deg, rgba(48,44,36,0.42), rgba(48,44,36,0.08) 64%, rgba(48,44,36,0.24)); }
.sky-scene:not(.is-ready) .sky-sun, .sky-scene:not(.is-ready) .sky-cloud,
.sky-scene:not(.is-ready) .sky-mist, .sky-scene:not(.is-ready) .sky-discharge,
.sky-scene:not(.is-ready) .sky-precipitation, .sky-scene:not(.is-ready) .sky-snow-edge { visibility: hidden; }
.sky-scene:not(.is-ready) .sky-cloud, .sky-scene:not(.is-ready) .sky-particle,
.sky-scene:not(.is-ready) .sky-mist, .sky-scene:not(.is-ready) .sky-discharge,
.sky-scene:not(.is-ready) .sky-impact-dot, .sky-scene:not(.is-ready) .sky-impact-ring { animation-play-state: paused; }
.sky-shell.is-paused .sky-cloud, .sky-shell.is-paused .sky-particle, .sky-shell.is-paused .sky-mist, .sky-shell.is-paused .sky-discharge,
.sky-shell.is-paused .sky-impact-dot, .sky-shell.is-paused .sky-impact-ring { animation-play-state: paused; }
.sky-shell.is-paused .sky-discharge { visibility: hidden; }
@keyframes sky-cloud-flight { from { transform: translate3d(calc(0% - var(--cloud-width)),0,0); } to { transform: translate3d(100%,0,0); } }
/* Fall and rebound share a clock: impact is at 70% of each cycle. */
@keyframes sky-rain-fall {
  0% { transform: translate3d(var(--fall-start-x),var(--fall-start-y),0) rotate(var(--rain-angle)); opacity: var(--particle-opacity); }
  70% { transform: translate3d(0,0,0) rotate(var(--rain-angle)); opacity: var(--particle-opacity); }
  70.1%, 100% { transform: translate3d(0,0,0) rotate(var(--rain-angle)); opacity: 0; }
}
@keyframes sky-snow-fall {
  0% { transform: translate3d(var(--fall-start-x),var(--fall-start-y),0); opacity: var(--particle-opacity); }
  35% { transform: translate3d(12px,calc(var(--fall-start-y) * 0.5),0); opacity: var(--particle-opacity); }
  70% { transform: translate3d(0,0,0) scale(0.8); opacity: var(--particle-opacity); }
  83%,100% { transform: translate3d(0,0,0) scale(0.3); opacity: 0; }
}
@keyframes sky-splash {
  0%,69.99% { transform: translate3d(0,0,0); opacity: 0; }
  70% { transform: translate3d(0,0,0); opacity: var(--particle-opacity); }
  77.5% { transform: translate3d(calc(var(--splash-spread) * var(--splash-direction) * 0.25),calc(var(--splash-height) * -0.75),0); opacity: var(--particle-opacity); }
  85% { transform: translate3d(calc(var(--splash-spread) * var(--splash-direction) * 0.5),calc(var(--splash-height) * -1),0); opacity: var(--particle-opacity); }
  92.5% { transform: translate3d(calc(var(--splash-spread) * var(--splash-direction) * 0.75),calc(var(--splash-height) * -0.75),0); opacity: 0.3; }
  100% { transform: translate3d(calc(var(--splash-spread) * var(--splash-direction)),0,0); opacity: 0; }
}
@keyframes sky-ripple { 0%,69.99% { transform: scale(0.4); opacity: 0; } 70% { transform: scale(0.4); opacity: 0.65; } 88%,100% { transform: scale(2.6,0.6); opacity: 0; } }
@keyframes sky-mist-drift { from { transform: translate3d(0,0,0) scale(1); } to { transform: translate3d(var(--mist-travel),4%,0) scale(1.06); } }
/* Two staggered single discharges illuminate their own cloud glow, with long quiet gaps. */
@keyframes sky-lightning-strike { 0%,88.9%,91.8%,100% { opacity: 0; } 89.15% { opacity: 0.9; } 90.3% { opacity: 0.2; } }
@media (prefers-reduced-motion: reduce) {
  .is-initial-entering .sky-motion-group { animation: sky-reveal 160ms ease both; }
  .is-entering .sky-motion-group { animation: sky-reveal 160ms ease both; }
  .is-leaving .sky-motion-group { animation: sky-conceal 160ms ease both; }
  .sky-cloud, .sky-particle, .sky-mist, .sky-discharge, .sky-impact-dot, .sky-impact-ring { animation-play-state: paused; }
  .sky-discharge { display: none; }
  .sky-scene, .sky-image, .sky-sun, .sky-cloud { transition: none; }
}
```

## C. 精确色值 → 声明 → 状态/选择器索引

逐条列出完整样式中的色值、透明色和currentColor，以及完整声明、条件作用域、原行号。动态JS颜色见E中原始计算和01主文色板。该表不会消除不同状态对同色的独立使用。

| 精确颜色token | selector / 条件作用域 | 属性与完整值 | 原行号 |
| --- | --- | --- | --- |
| `#EEF1F5` | `page` | `background: #EEF1F5` | `Senparc.Weixin.WxOpen.AppDemo/pages/Home/Home.wxss:3` |
| `#18222E` | `.home-page` | `color: #18222E` | `Senparc.Weixin.WxOpen.AppDemo/pages/Home/Home.wxss:9` |
| `#EEF1F5` | `.home-page` | `background: #EEF1F5` | `Senparc.Weixin.WxOpen.AppDemo/pages/Home/Home.wxss:10` |
| `#EEF1F5` | `.home-auth-shell` | `background: #EEF1F5` | `Senparc.Weixin.WxOpen.AppDemo/pages/Home/Home.wxss:22` |
| `#0B1826` | `.home-weather-background` | `background-color: #0B1826` | `Senparc.Weixin.WxOpen.AppDemo/pages/Home/Home.wxss:32` |
| `rgba(11, 24, 38, var(--weather-nav-opacity, 0))` | `.has-weather .home-top-nav-shell` | `background: rgba(11, 24, 38, var(--weather-nav-opacity, 0))` | `Senparc.Weixin.WxOpen.AppDemo/pages/Home/Home.wxss:42` |
| `transparent` | `.has-weather .home-top-nav-placeholder, .has-weather .header-card` | `background: transparent` | `Senparc.Weixin.WxOpen.AppDemo/pages/Home/Home.wxss:47` |
| `rgba(13, 47, 79, 0.38)` | `.has-fair-weather .header-card, .has-fair-weather .home-top-nav-title` | `text-shadow: 0 1px 2px rgba(13, 47, 79, 0.38)` | `Senparc.Weixin.WxOpen.AppDemo/pages/Home/Home.wxss:59` |
| `#647282` | `.weather-source` | `color: #647282` | `Senparc.Weixin.WxOpen.AppDemo/pages/Home/Home.wxss:67` |
| `#FFFFFF` | `.home-top-nav-shell` | `color: #FFFFFF` | `Senparc.Weixin.WxOpen.AppDemo/pages/Home/Home.wxss:110` |
| `#0B1826` | `.home-top-nav-shell` | `background: #0B1826` | `Senparc.Weixin.WxOpen.AppDemo/pages/Home/Home.wxss:111` |
| `#FFFFFF` | `.home-top-nav-title` | `color: #FFFFFF` | `Senparc.Weixin.WxOpen.AppDemo/pages/Home/Home.wxss:150` |
| `#0B1826` | `.home-top-nav-placeholder` | `background: #0B1826` | `Senparc.Weixin.WxOpen.AppDemo/pages/Home/Home.wxss:161` |
| `#FFFFFF` | `.home-drawer-toggle-line` | `background: #FFFFFF` | `Senparc.Weixin.WxOpen.AppDemo/pages/Home/Home.wxss:187` |
| `rgba(9, 16, 26, 0.48)` | `.home-drawer-backdrop` | `background: rgba(9, 16, 26, 0.48)` | `Senparc.Weixin.WxOpen.AppDemo/pages/Home/Home.wxss:248` |
| `#FFFFFF` | `.home-drawer-panel` | `background: #FFFFFF` | `Senparc.Weixin.WxOpen.AppDemo/pages/Home/Home.wxss:269` |
| `rgba(9, 16, 26, 0.6)` | `.home-drawer-panel` | `box-shadow: 0 28rpx 72rpx -28rpx rgba(9, 16, 26, 0.6)` | `Senparc.Weixin.WxOpen.AppDemo/pages/Home/Home.wxss:274` |
| `#FFFFFF` | `.home-drawer-head` | `color: #FFFFFF` | `Senparc.Weixin.WxOpen.AppDemo/pages/Home/Home.wxss:288` |
| `#0B1826` / `#0F2135` / `#14334F` | `.home-drawer-head` | `background: linear-gradient(180deg, #0B1826 0%, #0F2135 58%, #14334F 100%)` | `Senparc.Weixin.WxOpen.AppDemo/pages/Home/Home.wxss:289` |
| `rgba(255, 255, 255, 0.08)` | `.home-drawer-ring` | `border: 2rpx solid rgba(255, 255, 255, 0.08)` | `Senparc.Weixin.WxOpen.AppDemo/pages/Home/Home.wxss:306` |
| `rgba(232, 98, 26, 0.48)` | `.home-drawer-ring.ring-three` | `border-color: rgba(232, 98, 26, 0.48)` | `Senparc.Weixin.WxOpen.AppDemo/pages/Home/Home.wxss:324` |
| `rgba(255, 255, 255, 0.9)` | `.home-drawer-avatar-wrap` | `border: 3rpx solid rgba(255, 255, 255, 0.9)` | `Senparc.Weixin.WxOpen.AppDemo/pages/Home/Home.wxss:339` |
| `#F4832F` / `#E15A10` | `.home-drawer-avatar-wrap` | `background: linear-gradient(135deg, #F4832F, #E15A10)` | `Senparc.Weixin.WxOpen.AppDemo/pages/Home/Home.wxss:341` |
| `rgba(232, 98, 26, 0.9)` | `.home-drawer-avatar-wrap` | `box-shadow: 0 8rpx 20rpx -10rpx rgba(232, 98, 26, 0.9)` | `Senparc.Weixin.WxOpen.AppDemo/pages/Home/Home.wxss:344` |
| `rgba(255, 255, 255, 0.94)` | `.home-drawer-name` | `color: rgba(255, 255, 255, 0.94)` | `Senparc.Weixin.WxOpen.AppDemo/pages/Home/Home.wxss:367` |
| `rgba(255, 255, 255, 0.52)` | `.home-drawer-meta` | `color: rgba(255, 255, 255, 0.52)` | `Senparc.Weixin.WxOpen.AppDemo/pages/Home/Home.wxss:376` |
| `#FFFFFF` | `.home-drawer-list` | `background: #FFFFFF` | `Senparc.Weixin.WxOpen.AppDemo/pages/Home/Home.wxss:384` |
| `#18222E` | `.home-drawer-item` | `color: #18222E` | `Senparc.Weixin.WxOpen.AppDemo/pages/Home/Home.wxss:396` |
| `#F2F5F9` | `.home-drawer-item-hover` | `background: #F2F5F9` | `Senparc.Weixin.WxOpen.AppDemo/pages/Home/Home.wxss:401` |
| `#C74E0F` | `.home-drawer-item.is-active` | `color: #C74E0F` | `Senparc.Weixin.WxOpen.AppDemo/pages/Home/Home.wxss:405` |
| `#FCEBDF` | `.home-drawer-item.is-active` | `background: #FCEBDF` | `Senparc.Weixin.WxOpen.AppDemo/pages/Home/Home.wxss:406` |
| `#52637A` | `.home-drawer-item-icon` | `color: #52637A` | `Senparc.Weixin.WxOpen.AppDemo/pages/Home/Home.wxss:416` |
| `#E8621A` | `.home-drawer-item.is-active .home-drawer-item-icon` | `color: #E8621A` | `Senparc.Weixin.WxOpen.AppDemo/pages/Home/Home.wxss:421` |
| `#B7C1CE` | `.home-drawer-item-arrow` | `color: #B7C1CE` | `Senparc.Weixin.WxOpen.AppDemo/pages/Home/Home.wxss:439` |
| `#FFFFFF` | `.home-drawer-session` | `background: #FFFFFF` | `Senparc.Weixin.WxOpen.AppDemo/pages/Home/Home.wxss:447` |
| `#D9E0E9` | `.home-drawer-session-line` | `border-top: 1rpx dashed #D9E0E9` | `Senparc.Weixin.WxOpen.AppDemo/pages/Home/Home.wxss:453` |
| `#F0E1DB` | `.home-drawer-logout` | `border: 1rpx solid #F0E1DB` | `Senparc.Weixin.WxOpen.AppDemo/pages/Home/Home.wxss:460` |
| `#FFFDFC` / `#FBF5F2` | `.home-drawer-logout` | `background: linear-gradient(180deg, #FFFDFC 0%, #FBF5F2 100%)` | `Senparc.Weixin.WxOpen.AppDemo/pages/Home/Home.wxss:465` |
| `rgba(255, 255, 255, 0.9)` | `.home-drawer-logout` | `box-shadow: inset 0 1rpx 0 rgba(255, 255, 255, 0.9)` | `Senparc.Weixin.WxOpen.AppDemo/pages/Home/Home.wxss:466` |
| `#FCEFEA` | `.home-drawer-logout-hover` | `background: #FCEFEA` | `Senparc.Weixin.WxOpen.AppDemo/pages/Home/Home.wxss:471` |
| `#EBCFC5` | `.home-drawer-logout-hover` | `border-color: #EBCFC5` | `Senparc.Weixin.WxOpen.AppDemo/pages/Home/Home.wxss:472` |
| `#B04330` | `.home-drawer-logout-plate` | `color: #B04330` | `Senparc.Weixin.WxOpen.AppDemo/pages/Home/Home.wxss:482` |
| `#F9E8E2` | `.home-drawer-logout-plate` | `background: #F9E8E2` | `Senparc.Weixin.WxOpen.AppDemo/pages/Home/Home.wxss:483` |
| `#F1D6CC` | `.home-drawer-logout-plate` | `border: 1rpx solid #F1D6CC` | `Senparc.Weixin.WxOpen.AppDemo/pages/Home/Home.wxss:484` |
| `currentColor` | `.home-drawer-logout-power` | `border: 3rpx solid currentColor` | `Senparc.Weixin.WxOpen.AppDemo/pages/Home/Home.wxss:494` |
| `transparent` | `.home-drawer-logout-power` | `border-top-color: transparent` | `Senparc.Weixin.WxOpen.AppDemo/pages/Home/Home.wxss:495` |
| `currentColor` | `.home-drawer-logout-power::before` | `background: currentColor` | `Senparc.Weixin.WxOpen.AppDemo/pages/Home/Home.wxss:508` |
| `#96351F` | `.home-drawer-logout-label` | `color: #96351F` | `Senparc.Weixin.WxOpen.AppDemo/pages/Home/Home.wxss:522` |
| `#BCA096` | `.home-drawer-logout-meta` | `color: #BCA096` | `Senparc.Weixin.WxOpen.AppDemo/pages/Home/Home.wxss:531` |
| `#E7D9D2` | `.home-drawer-logout-key` | `border: 1rpx solid #E7D9D2` | `Senparc.Weixin.WxOpen.AppDemo/pages/Home/Home.wxss:542` |
| `#FBF7F4` | `.home-drawer-logout-key` | `background: #FBF7F4` | `Senparc.Weixin.WxOpen.AppDemo/pages/Home/Home.wxss:548` |
| `#A9887C` | `.home-drawer-logout-key text` | `color: #A9887C` | `Senparc.Weixin.WxOpen.AppDemo/pages/Home/Home.wxss:555` |
| `#E3E8EF` | `.home-drawer-foot` | `border-top: 1rpx solid #E3E8EF` | `Senparc.Weixin.WxOpen.AppDemo/pages/Home/Home.wxss:562` |
| `#8C99A9` | `.home-drawer-foot` | `color: #8C99A9` | `Senparc.Weixin.WxOpen.AppDemo/pages/Home/Home.wxss:568` |
| `#FFFFFF` | `.header-card` | `color: #FFFFFF` | `Senparc.Weixin.WxOpen.AppDemo/pages/Home/Home.wxss:583` |
| `#0B1826` / `#0F2135` / `#14334F` | `.header-card` | `background: linear-gradient(180deg, #0B1826 0%, #0F2135 54%, #14334F 100%)` | `Senparc.Weixin.WxOpen.AppDemo/pages/Home/Home.wxss:584` |
| `rgba(255, 255, 255, 0.055)` / `transparent` | `.header-card::before` | `background-image: radial-gradient(circle at 1rpx 1rpx, rgba(255, 255, 255, 0.055) 1rpx, transparent 0)` | `Senparc.Weixin.WxOpen.AppDemo/pages/Home/Home.wxss:592` |
| `rgba(255, 255, 255, 0.07)` | `.hero-ring` | `border: 2rpx solid rgba(255, 255, 255, 0.07)` | `Senparc.Weixin.WxOpen.AppDemo/pages/Home/Home.wxss:617` |
| `rgba(255, 255, 255, 0.05)` | `.hero-ring.ring-one` | `border-color: rgba(255, 255, 255, 0.05)` | `Senparc.Weixin.WxOpen.AppDemo/pages/Home/Home.wxss:623` |
| `rgba(255, 255, 255, 0.08)` | `.hero-ring.ring-three` | `border-color: rgba(255, 255, 255, 0.08)` | `Senparc.Weixin.WxOpen.AppDemo/pages/Home/Home.wxss:634` |
| `rgba(255, 255, 255, 0.05)` | `.hero-ring.ring-four` | `border-color: rgba(255, 255, 255, 0.05)` | `Senparc.Weixin.WxOpen.AppDemo/pages/Home/Home.wxss:640` |
| `rgba(232, 98, 26, 0.88)` | `.hero-ring-signal` | `border-top: 5rpx solid rgba(232, 98, 26, 0.88)` | `Senparc.Weixin.WxOpen.AppDemo/pages/Home/Home.wxss:646` |
| `transparent` | `.hero-ring-signal` | `border-right: 5rpx solid transparent` | `Senparc.Weixin.WxOpen.AppDemo/pages/Home/Home.wxss:647` |
| `transparent` | `.hero-ring-signal` | `border-bottom: 5rpx solid transparent` | `Senparc.Weixin.WxOpen.AppDemo/pages/Home/Home.wxss:648` |
| `transparent` | `.hero-ring-signal` | `border-left: 5rpx solid transparent` | `Senparc.Weixin.WxOpen.AppDemo/pages/Home/Home.wxss:649` |
| `rgba(255, 255, 255, 0.035)` | `.hero-cross` | `background: rgba(255, 255, 255, 0.035)` | `Senparc.Weixin.WxOpen.AppDemo/pages/Home/Home.wxss:657` |
| `#F4832F` / `#E15A10` | `.avatar-wrap` | `background: linear-gradient(135deg, #F4832F, #E15A10)` | `Senparc.Weixin.WxOpen.AppDemo/pages/Home/Home.wxss:687` |
| `rgba(255, 255, 255, 0.38)` | `.avatar-wrap` | `border: 3rpx solid rgba(255, 255, 255, 0.38)` | `Senparc.Weixin.WxOpen.AppDemo/pages/Home/Home.wxss:688` |
| `rgba(0, 0, 0, 0.3)` | `.avatar-wrap` | `box-shadow: 0 8rpx 24rpx rgba(0, 0, 0, 0.3)` | `Senparc.Weixin.WxOpen.AppDemo/pages/Home/Home.wxss:689` |
| `#FFFFFF` | `.avatar` | `background: #FFFFFF` | `Senparc.Weixin.WxOpen.AppDemo/pages/Home/Home.wxss:698` |
| `rgba(255, 255, 255, 0.86)` | `.duty-pill` | `color: rgba(255, 255, 255, 0.86)` | `Senparc.Weixin.WxOpen.AppDemo/pages/Home/Home.wxss:731` |
| `rgba(255, 255, 255, 0.13)` | `.duty-pill` | `background: rgba(255, 255, 255, 0.13)` | `Senparc.Weixin.WxOpen.AppDemo/pages/Home/Home.wxss:732` |
| `#34D399` | `.duty-dot` | `background: #34D399` | `Senparc.Weixin.WxOpen.AppDemo/pages/Home/Home.wxss:740` |
| `#34D399` | `.duty-dot` | `box-shadow: 0 0 12rpx #34D399` | `Senparc.Weixin.WxOpen.AppDemo/pages/Home/Home.wxss:741` |
| `rgba(255, 255, 255, 0.62)` | `.header-meta` | `color: rgba(255, 255, 255, 0.62)` | `Senparc.Weixin.WxOpen.AppDemo/pages/Home/Home.wxss:749` |
| `rgba(255, 255, 255, 0.4)` | `.hero-chevron` | `color: rgba(255, 255, 255, 0.4)` | `Senparc.Weixin.WxOpen.AppDemo/pages/Home/Home.wxss:759` |
| `rgba(255, 255, 255, 0.42)` | `.hero-clock-label` | `color: rgba(255, 255, 255, 0.42)` | `Senparc.Weixin.WxOpen.AppDemo/pages/Home/Home.wxss:775` |
| `rgba(255, 255, 255, 0.5)` | `.hero-clock-seconds` | `color: rgba(255, 255, 255, 0.5)` | `Senparc.Weixin.WxOpen.AppDemo/pages/Home/Home.wxss:795` |
| `rgba(255, 255, 255, 0.58)` | `.hero-date-week` | `color: rgba(255, 255, 255, 0.58)` | `Senparc.Weixin.WxOpen.AppDemo/pages/Home/Home.wxss:819` |
| `rgba(232, 98, 26, 0.46)` | `.calendar-pill` | `border: 1rpx solid rgba(232, 98, 26, 0.46)` | `Senparc.Weixin.WxOpen.AppDemo/pages/Home/Home.wxss:825` |
| `#FF9A5C` | `.calendar-pill` | `color: #FF9A5C` | `Senparc.Weixin.WxOpen.AppDemo/pages/Home/Home.wxss:830` |
| `rgba(232, 98, 26, 0.12)` | `.calendar-pill` | `background: rgba(232, 98, 26, 0.12)` | `Senparc.Weixin.WxOpen.AppDemo/pages/Home/Home.wxss:831` |
| `transparent` / `rgba(232, 98, 26, 0.85)` / `rgba(255, 158, 90, 0.96)` | `.hero-beam` | `background: linear-gradient(90deg, transparent, rgba(232, 98, 26, 0.85) 28%, rgba(255, 158, 90, 0.96) 50%, rgba(232, 98, 26, 0.85) 72%, transparent)` | `Senparc.Weixin.WxOpen.AppDemo/pages/Home/Home.wxss:847` |
| `rgba(232, 98, 26, 0.55)` | `.hero-beam` | `box-shadow: 0 0 22rpx rgba(232, 98, 26, 0.55)` | `Senparc.Weixin.WxOpen.AppDemo/pages/Home/Home.wxss:848` |
| `#E3E8EF` | `.stats-row` | `border: 1rpx solid #E3E8EF` | `Senparc.Weixin.WxOpen.AppDemo/pages/Home/Home.wxss:861` |
| `#FFFFFF` | `.stats-row` | `background: #FFFFFF` | `Senparc.Weixin.WxOpen.AppDemo/pages/Home/Home.wxss:865` |
| `rgba(16, 32, 51, 0.28)` | `.stats-row` | `box-shadow: 0 28rpx 52rpx -28rpx rgba(16, 32, 51, 0.28)` | `Senparc.Weixin.WxOpen.AppDemo/pages/Home/Home.wxss:866` |
| `#E8621A` | `.stat-card` | `--stat-accent: #E8621A` | `Senparc.Weixin.WxOpen.AppDemo/pages/Home/Home.wxss:871` |
| `rgba(232, 98, 26, 0.06)` | `.stat-card` | `--stat-tint: rgba(232, 98, 26, 0.06)` | `Senparc.Weixin.WxOpen.AppDemo/pages/Home/Home.wxss:872` |
| `rgba(255, 255, 255, 0)` | `.stat-card` | `background: linear-gradient(160deg, rgba(255, 255, 255, 0) 48%, var(--stat-tint) 100%)` | `Senparc.Weixin.WxOpen.AppDemo/pages/Home/Home.wxss:881` |
| `#E3E8EF` | `.stat-card.has-divider::before` | `background: #E3E8EF` | `Senparc.Weixin.WxOpen.AppDemo/pages/Home/Home.wxss:893` |
| `#E8621A` | `.stat-engineer` | `--stat-accent: #E8621A` | `Senparc.Weixin.WxOpen.AppDemo/pages/Home/Home.wxss:909` |
| `rgba(232, 98, 26, 0.07)` | `.stat-engineer` | `--stat-tint: rgba(232, 98, 26, 0.07)` | `Senparc.Weixin.WxOpen.AppDemo/pages/Home/Home.wxss:910` |
| `#159A91` | `.stat-business` | `--stat-accent: #159A91` | `Senparc.Weixin.WxOpen.AppDemo/pages/Home/Home.wxss:914` |
| `rgba(21, 154, 145, 0.07)` | `.stat-business` | `--stat-tint: rgba(21, 154, 145, 0.07)` | `Senparc.Weixin.WxOpen.AppDemo/pages/Home/Home.wxss:915` |
| `#315F91` | `.stat-announcement` | `--stat-accent: #315F91` | `Senparc.Weixin.WxOpen.AppDemo/pages/Home/Home.wxss:919` |
| `rgba(49, 95, 145, 0.07)` | `.stat-announcement` | `--stat-tint: rgba(49, 95, 145, 0.07)` | `Senparc.Weixin.WxOpen.AppDemo/pages/Home/Home.wxss:920` |
| `currentColor` | `.stat-icon-text` | `color: currentColor` | `Senparc.Weixin.WxOpen.AppDemo/pages/Home/Home.wxss:941` |
| `#18222E` | `.stat-value` | `color: #18222E` | `Senparc.Weixin.WxOpen.AppDemo/pages/Home/Home.wxss:963` |
| `#5C6B7D` | `.stat-label` | `color: #5C6B7D` | `Senparc.Weixin.WxOpen.AppDemo/pages/Home/Home.wxss:970` |
| `#18222E` | `.section-title` | `color: #18222E` | `Senparc.Weixin.WxOpen.AppDemo/pages/Home/Home.wxss:998` |
| `#E8621A` | `.section-title::before` | `background: #E8621A` | `Senparc.Weixin.WxOpen.AppDemo/pages/Home/Home.wxss:1009` |
| `#8C99A9` | `.section-more` | `color: #8C99A9` | `Senparc.Weixin.WxOpen.AppDemo/pages/Home/Home.wxss:1014` |
| `#C74E0F` | `.refresh-btn` | `color: #C74E0F` | `Senparc.Weixin.WxOpen.AppDemo/pages/Home/Home.wxss:1026` |
| `#FCEBDF` | `.refresh-btn` | `background: #FCEBDF` | `Senparc.Weixin.WxOpen.AppDemo/pages/Home/Home.wxss:1027` |
| `#E3E8EF` | `.pending-card` | `border: 1rpx solid #E3E8EF` | `Senparc.Weixin.WxOpen.AppDemo/pages/Home/Home.wxss:1050` |
| `#FFFFFF` | `.pending-card` | `background: #FFFFFF` | `Senparc.Weixin.WxOpen.AppDemo/pages/Home/Home.wxss:1052` |
| `#18222E` | `.pending-label` | `color: #18222E` | `Senparc.Weixin.WxOpen.AppDemo/pages/Home/Home.wxss:1066` |
| `#FFFFFF` | `.pending-badge` | `color: #FFFFFF` | `Senparc.Weixin.WxOpen.AppDemo/pages/Home/Home.wxss:1082` |
| `#E8621A` | `.pending-badge` | `background: var(--pending-accent, #E8621A)` | `Senparc.Weixin.WxOpen.AppDemo/pages/Home/Home.wxss:1084` |
| `rgba(232, 98, 26, 0.24)` | `.pending-badge` | `box-shadow: 0 6rpx 16rpx -4rpx var(--pending-glow, rgba(232, 98, 26, 0.24))` | `Senparc.Weixin.WxOpen.AppDemo/pages/Home/Home.wxss:1085` |
| `#5C6B7D` | `.pending-detail` | `color: #5C6B7D` | `Senparc.Weixin.WxOpen.AppDemo/pages/Home/Home.wxss:1096` |
| `#18222E` | `.pending-value` | `color: var(--pending-color, #18222E)` | `Senparc.Weixin.WxOpen.AppDemo/pages/Home/Home.wxss:1120` |
| `#8C99A9` | `.pending-unit` | `color: #8C99A9` | `Senparc.Weixin.WxOpen.AppDemo/pages/Home/Home.wxss:1127` |
| `#C74E0F` | `.pending-go` | `color: var(--pending-accent, #C74E0F)` | `Senparc.Weixin.WxOpen.AppDemo/pages/Home/Home.wxss:1137` |
| `#D5DCE4` | `.pending-dot` | `background: #D5DCE4` | `Senparc.Weixin.WxOpen.AppDemo/pages/Home/Home.wxss:1168` |
| `#CF4F13` / `#E8621A` / `#F38A46` | `.pending-dot-blob` | `background: linear-gradient(90deg, #CF4F13 0%, #E8621A 58%, #F38A46 100%)` | `Senparc.Weixin.WxOpen.AppDemo/pages/Home/Home.wxss:1186` |
| `rgba(255, 255, 255, 0.34)` / `rgba(207, 79, 19, 0.58)` | `.pending-dot-blob` | `box-shadow: inset 0 1rpx 0 rgba(255, 255, 255, 0.34), 0 4rpx 10rpx -5rpx rgba(207, 79, 19, 0.58)` | `Senparc.Weixin.WxOpen.AppDemo/pages/Home/Home.wxss:1187` |
| `#E3E8EF` | `.quick-grid` | `border: 1rpx solid #E3E8EF` | `Senparc.Weixin.WxOpen.AppDemo/pages/Home/Home.wxss:1244` |
| `#FFFFFF` | `.quick-grid` | `background: #FFFFFF` | `Senparc.Weixin.WxOpen.AppDemo/pages/Home/Home.wxss:1248` |
| `rgba(16, 32, 51, 0.3)` | `.quick-grid` | `box-shadow: 0 16rpx 34rpx -28rpx rgba(16, 32, 51, 0.3)` | `Senparc.Weixin.WxOpen.AppDemo/pages/Home/Home.wxss:1249` |
| `#46586E` | `.quick-icon` | `background: #46586E` | `Senparc.Weixin.WxOpen.AppDemo/pages/Home/Home.wxss:1275` |
| `#E8621A` | `.quick-myPending .quick-icon` | `background: #E8621A` | `Senparc.Weixin.WxOpen.AppDemo/pages/Home/Home.wxss:1279` |
| `#3B82C4` | `.quick-calendar .quick-icon` | `background: #3B82C4` | `Senparc.Weixin.WxOpen.AppDemo/pages/Home/Home.wxss:1283` |
| `#3D9A6C` | `.quick-location .quick-icon` | `background: #3D9A6C` | `Senparc.Weixin.WxOpen.AppDemo/pages/Home/Home.wxss:1287` |
| `#7A6FD0` | `.quick-directory .quick-icon` | `background: #7A6FD0` | `Senparc.Weixin.WxOpen.AppDemo/pages/Home/Home.wxss:1291` |
| `#3A9BB5` | `.quick-help .quick-icon` | `background: #3A9BB5` | `Senparc.Weixin.WxOpen.AppDemo/pages/Home/Home.wxss:1295` |
| `#C98F2D` | `.quick-board .quick-icon` | `background: #C98F2D` | `Senparc.Weixin.WxOpen.AppDemo/pages/Home/Home.wxss:1299` |
| `#4A6A8A` | `.quick-office .quick-icon` | `background: #4A6A8A` | `Senparc.Weixin.WxOpen.AppDemo/pages/Home/Home.wxss:1303` |
| `#C4677C` | `.quick-profile .quick-icon` | `background: #C4677C` | `Senparc.Weixin.WxOpen.AppDemo/pages/Home/Home.wxss:1307` |
| `#FFFFFF` | `.quick-icon-text` | `color: #FFFFFF` | `Senparc.Weixin.WxOpen.AppDemo/pages/Home/Home.wxss:1317` |
| `#FFFFFF` | `.quick-badge` | `border: 3rpx solid #FFFFFF` | `Senparc.Weixin.WxOpen.AppDemo/pages/Home/Home.wxss:1330` |
| `#FFFFFF` | `.quick-badge` | `color: #FFFFFF` | `Senparc.Weixin.WxOpen.AppDemo/pages/Home/Home.wxss:1332` |
| `#E8621A` | `.quick-badge` | `background: #E8621A` | `Senparc.Weixin.WxOpen.AppDemo/pages/Home/Home.wxss:1333` |
| `rgba(232, 98, 26, 0.6)` | `.quick-badge` | `box-shadow: 0 5rpx 12rpx -2rpx rgba(232, 98, 26, 0.6)` | `Senparc.Weixin.WxOpen.AppDemo/pages/Home/Home.wxss:1334` |
| `#39465A` | `.quick-label` | `color: #39465A` | `Senparc.Weixin.WxOpen.AppDemo/pages/Home/Home.wxss:1348` |
| `#E3E8EF` | `.module-group` | `border: 1rpx solid #E3E8EF` | `Senparc.Weixin.WxOpen.AppDemo/pages/Home/Home.wxss:1362` |
| `#FFFFFF` | `.module-group` | `background: #FFFFFF` | `Senparc.Weixin.WxOpen.AppDemo/pages/Home/Home.wxss:1365` |
| `rgba(16, 32, 51, 0.34)` | `.module-group` | `box-shadow: 0 16rpx 36rpx -32rpx rgba(16, 32, 51, 0.34)` | `Senparc.Weixin.WxOpen.AppDemo/pages/Home/Home.wxss:1366` |
| `#18222E` | `.module-group-title` | `color: #18222E` | `Senparc.Weixin.WxOpen.AppDemo/pages/Home/Home.wxss:1401` |
| `#8C99A9` | `.module-group-note` | `color: #8C99A9` | `Senparc.Weixin.WxOpen.AppDemo/pages/Home/Home.wxss:1409` |
| `#51637A` | `.module-group-count` | `color: #51637A` | `Senparc.Weixin.WxOpen.AppDemo/pages/Home/Home.wxss:1423` |
| `#EEF2F7` | `.module-group-count` | `background: #EEF2F7` | `Senparc.Weixin.WxOpen.AppDemo/pages/Home/Home.wxss:1424` |
| `#46586E` | `.module-icon` | `color: #46586E` | `Senparc.Weixin.WxOpen.AppDemo/pages/Home/Home.wxss:1463` |
| `#F1F4F8` | `.module-icon` | `background: #F1F4F8` | `Senparc.Weixin.WxOpen.AppDemo/pages/Home/Home.wxss:1464` |
| `#FFFFFF` | `.module-badge` | `border: 3rpx solid #FFFFFF` | `Senparc.Weixin.WxOpen.AppDemo/pages/Home/Home.wxss:1479` |
| `#FFFFFF` | `.module-badge` | `color: #FFFFFF` | `Senparc.Weixin.WxOpen.AppDemo/pages/Home/Home.wxss:1481` |
| `#E8621A` | `.module-badge-right` | `background: #E8621A` | `Senparc.Weixin.WxOpen.AppDemo/pages/Home/Home.wxss:1493` |
| `rgba(232, 98, 26, 0.56)` | `.module-badge-right` | `box-shadow: 0 5rpx 12rpx -2rpx rgba(232, 98, 26, 0.56)` | `Senparc.Weixin.WxOpen.AppDemo/pages/Home/Home.wxss:1494` |
| `#2FA36B` | `.module-badge-left` | `background: #2FA36B` | `Senparc.Weixin.WxOpen.AppDemo/pages/Home/Home.wxss:1500` |
| `rgba(47, 163, 107, 0.5)` | `.module-badge-left` | `box-shadow: 0 5rpx 12rpx -2rpx rgba(47, 163, 107, 0.5)` | `Senparc.Weixin.WxOpen.AppDemo/pages/Home/Home.wxss:1501` |
| `#3B4759` | `.module-item-label` | `color: #3B4759` | `Senparc.Weixin.WxOpen.AppDemo/pages/Home/Home.wxss:1512` |
| `#A7B2C0` | `.page-footer` | `color: #A7B2C0` | `Senparc.Weixin.WxOpen.AppDemo/pages/Home/Home.wxss:1524` |
| `#D5DCE4` | `.page-footer-line` | `background: #D5DCE4` | `Senparc.Weixin.WxOpen.AppDemo/pages/Home/Home.wxss:1533` |
| `rgba(9, 16, 26, 0.42)` | `.pending-dialog-mask` | `background: rgba(9, 16, 26, 0.42)` | `Senparc.Weixin.WxOpen.AppDemo/pages/Home/Home.wxss:1546` |
| `#FFFFFF` | `.pending-dialog-panel` | `background: #FFFFFF` | `Senparc.Weixin.WxOpen.AppDemo/pages/Home/Home.wxss:1567` |
| `rgba(9, 16, 26, 0.58)` | `.pending-dialog-panel` | `box-shadow: 0 48rpx 100rpx -34rpx rgba(9, 16, 26, 0.58)` | `Senparc.Weixin.WxOpen.AppDemo/pages/Home/Home.wxss:1568` |
| `transparent` / `#E8621A` / `#FF9A5C` | `.pending-dialog-signal, .location-dialog-signal` | `background: linear-gradient(90deg, transparent, #E8621A 28%, #FF9A5C 50%, #E8621A 72%, transparent)` | `Senparc.Weixin.WxOpen.AppDemo/pages/Home/Home.wxss:1587` |
| `rgba(232, 98, 26, 0.45)` | `.pending-dialog-signal, .location-dialog-signal` | `box-shadow: 0 0 18rpx rgba(232, 98, 26, 0.45)` | `Senparc.Weixin.WxOpen.AppDemo/pages/Home/Home.wxss:1588` |
| `#8C99A9` | `.pending-dialog-eyebrow` | `color: #8C99A9` | `Senparc.Weixin.WxOpen.AppDemo/pages/Home/Home.wxss:1611` |
| `#18222E` | `.pending-dialog-title` | `color: #18222E` | `Senparc.Weixin.WxOpen.AppDemo/pages/Home/Home.wxss:1619` |
| `#5C6B7D` | `.pending-dialog-subtitle` | `color: #5C6B7D` | `Senparc.Weixin.WxOpen.AppDemo/pages/Home/Home.wxss:1625` |
| `#46586E` | `.pending-dialog-close` | `color: #46586E` | `Senparc.Weixin.WxOpen.AppDemo/pages/Home/Home.wxss:1635` |
| `#F1F4F8` | `.pending-dialog-close` | `background: #F1F4F8` | `Senparc.Weixin.WxOpen.AppDemo/pages/Home/Home.wxss:1636` |
| `#EEF1F5` | `.pending-dialog-item` | `border-bottom: 1rpx solid #EEF1F5` | `Senparc.Weixin.WxOpen.AppDemo/pages/Home/Home.wxss:1654` |
| `#46586E` | `.pending-dialog-item-icon` | `color: #46586E` | `Senparc.Weixin.WxOpen.AppDemo/pages/Home/Home.wxss:1676` |
| `#F1F4F8` | `.pending-dialog-item-icon` | `background: #F1F4F8` | `Senparc.Weixin.WxOpen.AppDemo/pages/Home/Home.wxss:1677` |
| `#18222E` | `.pending-dialog-item-title` | `color: #18222E` | `Senparc.Weixin.WxOpen.AppDemo/pages/Home/Home.wxss:1700` |
| `#8C99A9` | `.pending-dialog-item-note` | `color: #8C99A9` | `Senparc.Weixin.WxOpen.AppDemo/pages/Home/Home.wxss:1707` |
| `#C74E0F` | `.pending-dialog-count-pill` | `color: #C74E0F` | `Senparc.Weixin.WxOpen.AppDemo/pages/Home/Home.wxss:1724` |
| `#FFF3EA` / `#FCEBDF` | `.pending-dialog-count-pill` | `background: linear-gradient(180deg, #FFF3EA 0%, #FCEBDF 100%)` | `Senparc.Weixin.WxOpen.AppDemo/pages/Home/Home.wxss:1725` |
| `rgba(255, 255, 255, 0.76)` / `rgba(199, 78, 15, 0.08)` | `.pending-dialog-count-pill` | `box-shadow: inset 0 1rpx 0 rgba(255, 255, 255, 0.76), 0 4rpx 10rpx rgba(199, 78, 15, 0.08)` | `Senparc.Weixin.WxOpen.AppDemo/pages/Home/Home.wxss:1726` |
| `#FFFFFF` | `.pending-dialog-btn` | `color: #FFFFFF` | `Senparc.Weixin.WxOpen.AppDemo/pages/Home/Home.wxss:1748` |
| `#E8621A` | `.pending-dialog-btn` | `background: #E8621A` | `Senparc.Weixin.WxOpen.AppDemo/pages/Home/Home.wxss:1749` |
| `rgba(232, 98, 26, 0.72)` | `.pending-dialog-btn` | `box-shadow: 0 16rpx 32rpx -16rpx rgba(232, 98, 26, 0.72)` | `Senparc.Weixin.WxOpen.AppDemo/pages/Home/Home.wxss:1750` |
| `rgba(9, 16, 26, 0.48)` | `.location-dialog-mask` | `background: rgba(9, 16, 26, 0.48)` | `Senparc.Weixin.WxOpen.AppDemo/pages/Home/Home.wxss:1774` |
| `#FFFFFF` | `.location-dialog-panel` | `background: #FFFFFF` | `Senparc.Weixin.WxOpen.AppDemo/pages/Home/Home.wxss:1786` |
| `rgba(9, 16, 26, 0.58)` | `.location-dialog-panel` | `box-shadow: 0 48rpx 100rpx -34rpx rgba(9, 16, 26, 0.58)` | `Senparc.Weixin.WxOpen.AppDemo/pages/Home/Home.wxss:1787` |
| `#18222E` | `.location-dialog-title` | `color: #18222E` | `Senparc.Weixin.WxOpen.AppDemo/pages/Home/Home.wxss:1799` |
| `#5C6B7D` | `.location-dialog-message` | `color: #5C6B7D` | `Senparc.Weixin.WxOpen.AppDemo/pages/Home/Home.wxss:1806` |
| `#FFFFFF` | `.location-dialog-btn-retry` | `color: #FFFFFF` | `Senparc.Weixin.WxOpen.AppDemo/pages/Home/Home.wxss:1826` |
| `#E8621A` | `.location-dialog-btn-retry` | `background: #E8621A` | `Senparc.Weixin.WxOpen.AppDemo/pages/Home/Home.wxss:1827` |
| `rgba(232, 98, 26, 0.7)` | `.location-dialog-btn-retry` | `box-shadow: 0 14rpx 28rpx -16rpx rgba(232, 98, 26, 0.7)` | `Senparc.Weixin.WxOpen.AppDemo/pages/Home/Home.wxss:1828` |
| `#18222E` | `.location-dialog-btn-confirm` | `color: #18222E` | `Senparc.Weixin.WxOpen.AppDemo/pages/Home/Home.wxss:1832` |
| `#F1F4F8` | `.location-dialog-btn-confirm` | `background: #F1F4F8` | `Senparc.Weixin.WxOpen.AppDemo/pages/Home/Home.wxss:1833` |
| `#E3E8EF` | `.location-dialog-btn-confirm` | `border: 1rpx solid #E3E8EF` | `Senparc.Weixin.WxOpen.AppDemo/pages/Home/Home.wxss:1834` |
| `#FFFFFF` | `.location-dialog-btn-text` | `color: #FFFFFF` | `Senparc.Weixin.WxOpen.AppDemo/pages/Home/Home.wxss:1840` |
| `#18222E` | `.location-dialog-btn-text-dark` | `color: #18222E` | `Senparc.Weixin.WxOpen.AppDemo/pages/Home/Home.wxss:1844` |
| `rgba(9, 16, 26, 0.42)` | `.logout-dialog-mask` | `background: rgba(9, 16, 26, 0.42)` | `Senparc.Weixin.WxOpen.AppDemo/pages/Home/Home.wxss:1857` |
| `#FFFFFF` | `.logout-dialog-panel` | `background: #FFFFFF` | `Senparc.Weixin.WxOpen.AppDemo/pages/Home/Home.wxss:1875` |
| `rgba(9, 16, 26, 0.58)` | `.logout-dialog-panel` | `box-shadow: 0 48rpx 100rpx -34rpx rgba(9, 16, 26, 0.58)` | `Senparc.Weixin.WxOpen.AppDemo/pages/Home/Home.wxss:1876` |
| `transparent` / `#B04330` / `#E8765C` | `.logout-dialog-signal` | `background: linear-gradient(90deg, transparent, #B04330 28%, #E8765C 50%, #B04330 72%, transparent)` | `Senparc.Weixin.WxOpen.AppDemo/pages/Home/Home.wxss:1895` |
| `rgba(176, 67, 48, 0.5)` | `.logout-dialog-signal` | `box-shadow: 0 0 18rpx rgba(176, 67, 48, 0.5)` | `Senparc.Weixin.WxOpen.AppDemo/pages/Home/Home.wxss:1896` |
| `#FFFFFF` | `.logout-dialog-head` | `color: #FFFFFF` | `Senparc.Weixin.WxOpen.AppDemo/pages/Home/Home.wxss:1905` |
| `#0B1826` / `#0F2135` / `#14334F` | `.logout-dialog-head` | `background: linear-gradient(180deg, #0B1826 0%, #0F2135 58%, #14334F 100%)` | `Senparc.Weixin.WxOpen.AppDemo/pages/Home/Home.wxss:1906` |
| `rgba(255, 255, 255, 0.07)` | `.logout-dialog-ring` | `border: 2rpx solid rgba(255, 255, 255, 0.07)` | `Senparc.Weixin.WxOpen.AppDemo/pages/Home/Home.wxss:1923` |
| `rgba(216, 98, 72, 0.5)` | `.logout-dialog-ring.ring-three` | `border-color: rgba(216, 98, 72, 0.5)` | `Senparc.Weixin.WxOpen.AppDemo/pages/Home/Home.wxss:1941` |
| `rgba(255, 255, 255, 0.85)` | `.logout-dialog-power` | `border: 3rpx solid rgba(255, 255, 255, 0.85)` | `Senparc.Weixin.WxOpen.AppDemo/pages/Home/Home.wxss:1950` |
| `#FFFFFF` | `.logout-dialog-power` | `color: #FFFFFF` | `Senparc.Weixin.WxOpen.AppDemo/pages/Home/Home.wxss:1955` |
| `#D86248` / `#A93222` | `.logout-dialog-power` | `background: linear-gradient(135deg, #D86248, #A93222)` | `Senparc.Weixin.WxOpen.AppDemo/pages/Home/Home.wxss:1956` |
| `rgba(216, 98, 72, 0.42)` | `.logout-dialog-power` | `box-shadow: 0 0 24rpx rgba(216, 98, 72, 0.42)` | `Senparc.Weixin.WxOpen.AppDemo/pages/Home/Home.wxss:1957` |
| `currentColor` | `.logout-dialog-power-glyph` | `border: 3rpx solid currentColor` | `Senparc.Weixin.WxOpen.AppDemo/pages/Home/Home.wxss:1966` |
| `transparent` | `.logout-dialog-power-glyph` | `border-top-color: transparent` | `Senparc.Weixin.WxOpen.AppDemo/pages/Home/Home.wxss:1967` |
| `currentColor` | `.logout-dialog-power-glyph::before` | `background: currentColor` | `Senparc.Weixin.WxOpen.AppDemo/pages/Home/Home.wxss:1980` |
| `rgba(255, 255, 255, 0.5)` | `.logout-dialog-eyebrow` | `color: rgba(255, 255, 255, 0.5)` | `Senparc.Weixin.WxOpen.AppDemo/pages/Home/Home.wxss:1994` |
| `rgba(255, 255, 255, 0.96)` | `.logout-dialog-title` | `color: rgba(255, 255, 255, 0.96)` | `Senparc.Weixin.WxOpen.AppDemo/pages/Home/Home.wxss:2003` |
| `#5C6B7D` | `.logout-dialog-message` | `color: #5C6B7D` | `Senparc.Weixin.WxOpen.AppDemo/pages/Home/Home.wxss:2015` |
| `#E9EEF4` | `.logout-dialog-account` | `border: 1rpx solid #E9EEF4` | `Senparc.Weixin.WxOpen.AppDemo/pages/Home/Home.wxss:2022` |
| `#F5F7FA` | `.logout-dialog-account` | `background: #F5F7FA` | `Senparc.Weixin.WxOpen.AppDemo/pages/Home/Home.wxss:2027` |
| `#8C99A9` | `.logout-dialog-account-label` | `color: #8C99A9` | `Senparc.Weixin.WxOpen.AppDemo/pages/Home/Home.wxss:2033` |
| `#18222E` | `.logout-dialog-account-value` | `color: #18222E` | `Senparc.Weixin.WxOpen.AppDemo/pages/Home/Home.wxss:2042` |
| `#18222E` | `.logout-dialog-btn-cancel` | `color: #18222E` | `Senparc.Weixin.WxOpen.AppDemo/pages/Home/Home.wxss:2071` |
| `#F1F4F8` | `.logout-dialog-btn-cancel` | `background: #F1F4F8` | `Senparc.Weixin.WxOpen.AppDemo/pages/Home/Home.wxss:2072` |
| `#E3E8EF` | `.logout-dialog-btn-cancel` | `border: 1rpx solid #E3E8EF` | `Senparc.Weixin.WxOpen.AppDemo/pages/Home/Home.wxss:2073` |
| `#FFFFFF` | `.logout-dialog-btn-confirm` | `color: #FFFFFF` | `Senparc.Weixin.WxOpen.AppDemo/pages/Home/Home.wxss:2077` |
| `#CF5138` / `#A93222` | `.logout-dialog-btn-confirm` | `background: linear-gradient(180deg, #CF5138 0%, #A93222 100%)` | `Senparc.Weixin.WxOpen.AppDemo/pages/Home/Home.wxss:2078` |
| `rgba(169, 50, 34, 0.72)` | `.logout-dialog-btn-confirm` | `box-shadow: 0 16rpx 32rpx -18rpx rgba(169, 50, 34, 0.72)` | `Senparc.Weixin.WxOpen.AppDemo/pages/Home/Home.wxss:2079` |
| `#FFFFFF` | `.logout-dialog-btn-text` | `color: #FFFFFF` | `Senparc.Weixin.WxOpen.AppDemo/pages/Home/Home.wxss:2086` |
| `#18222E` | `.logout-dialog-btn-text-cancel` | `color: #18222E` | `Senparc.Weixin.WxOpen.AppDemo/pages/Home/Home.wxss:2090` |
| `#647282` | `.auth-state` | `color: #647282` | `Senparc.Weixin.WxOpen.AppDemo/components/auth-state/auth-state.wxss:8` |
| `rgba(100, 114, 130, 0.18)` | `.auth-state-spinner` | `border: 3rpx solid rgba(100, 114, 130, 0.18)` | `Senparc.Weixin.WxOpen.AppDemo/components/auth-state/auth-state.wxss:14` |
| `#647282` | `.auth-state-spinner` | `border-top-color: #647282` | `Senparc.Weixin.WxOpen.AppDemo/components/auth-state/auth-state.wxss:15` |
| `#18222E` | `.auth-state-retry` | `background: #18222E` | `Senparc.Weixin.WxOpen.AppDemo/components/auth-state/auth-state.wxss:23` |
| `#FFFFFF` | `.auth-state-retry` | `color: #FFFFFF` | `Senparc.Weixin.WxOpen.AppDemo/components/auth-state/auth-state.wxss:24` |
| `#EEF1F5` | `.auth-page-shell` | `background: #EEF1F5` | `Senparc.Weixin.WxOpen.AppDemo/components/auth-state/auth-state.wxss:33` |
| `#18222E` | `.auth-page-shell` | `color: #18222E` | `Senparc.Weixin.WxOpen.AppDemo/components/auth-state/auth-state.wxss:33` |
| `transparent` | `.auth-page-retained` | `background: transparent` | `Senparc.Weixin.WxOpen.AppDemo/components/auth-state/auth-state.wxss:34` |
| `transparent` | `.auth-page-back` | `background: transparent` | `Senparc.Weixin.WxOpen.AppDemo/components/auth-state/auth-state.wxss:37` |
| `#18222E` | `.auth-page-arrow` | `border-left: 4rpx solid #18222E` | `Senparc.Weixin.WxOpen.AppDemo/components/auth-state/auth-state.wxss:39` |
| `#18222E` | `.auth-page-arrow` | `border-bottom: 4rpx solid #18222E` | `Senparc.Weixin.WxOpen.AppDemo/components/auth-state/auth-state.wxss:39` |
| `#FFFFFF` | `.auth-page-error` | `background: #FFFFFF` | `Senparc.Weixin.WxOpen.AppDemo/components/auth-state/auth-state.wxss:40` |
| `rgba(24, 34, 46, 0.12)` | `.auth-page-error` | `box-shadow: 0 16rpx 60rpx rgba(24, 34, 46, 0.12)` | `Senparc.Weixin.WxOpen.AppDemo/components/auth-state/auth-state.wxss:40` |
| `transparent` | `.sky-shell` | `background: transparent` | `Senparc.Weixin.WxOpen.AppDemo/pages/Home/WeatherSky/weather-sky/weather-sky.wxss:2` |
| `#e5edff` | `.sky-star` | `background: #e5edff` | `Senparc.Weixin.WxOpen.AppDemo/pages/Home/WeatherSky/weather-sky/weather-sky.wxss:42` |
| `rgba(212,230,255,0.5)` | `.sky-star` | `box-shadow: 0 0 3px rgba(212,230,255,0.5)` | `Senparc.Weixin.WxOpen.AppDemo/pages/Home/WeatherSky/weather-sky/weather-sky.wxss:42` |
| `#ceddec` | `.sky-morning-light` | `background: #ceddec` | `Senparc.Weixin.WxOpen.AppDemo/pages/Home/WeatherSky/weather-sky/weather-sky.wxss:48` |
| `#c79a76` | `.sky-evening-light` | `background: #c79a76` | `Senparc.Weixin.WxOpen.AppDemo/pages/Home/WeatherSky/weather-sky/weather-sky.wxss:49` |
| `rgba(196,215,241,0)` / `rgba(196,215,241,0.14)` / `rgba(196,215,241,0.04)` | `.sky-strike-glow` | `background: linear-gradient(115deg, rgba(196,215,241,0), rgba(196,215,241,0.14) 65%, rgba(196,215,241,0.04))` | `Senparc.Weixin.WxOpen.AppDemo/pages/Home/WeatherSky/weather-sky/weather-sky.wxss:55` |
| `transparent` / `rgba(213,229,243,0.9)` | `.is-rain` | `background: linear-gradient(transparent, rgba(213,229,243,0.9))` | `Senparc.Weixin.WxOpen.AppDemo/pages/Home/WeatherSky/weather-sky/weather-sky.wxss:58` |
| `#edf4fa` | `.is-snow` | `background: #edf4fa` | `Senparc.Weixin.WxOpen.AppDemo/pages/Home/WeatherSky/weather-sky/weather-sky.wxss:59` |
| `rgba(214,231,240,0.8)` | `.is-ice` | `background: rgba(214,231,240,0.8)` | `Senparc.Weixin.WxOpen.AppDemo/pages/Home/WeatherSky/weather-sky/weather-sky.wxss:60` |
| `#d7e9f5` | `.sky-impact-dot` | `background: #d7e9f5` | `Senparc.Weixin.WxOpen.AppDemo/pages/Home/WeatherSky/weather-sky/weather-sky.wxss:61` |
| `rgba(214,235,248,0.8)` | `.sky-impact-ring` | `border: 1px solid rgba(214,235,248,0.8)` | `Senparc.Weixin.WxOpen.AppDemo/pages/Home/WeatherSky/weather-sky/weather-sky.wxss:64` |
| `transparent` / `#000` | `.edge-card` | `-webkit-mask-image: linear-gradient(90deg, transparent, #000 3%, #000 97%, transparent)` | `Senparc.Weixin.WxOpen.AppDemo/pages/Home/WeatherSky/weather-sky/weather-sky.wxss:67` |
| `transparent` / `#000` | `.edge-card` | `mask-image: linear-gradient(90deg, transparent, #000 3%, #000 97%, transparent)` | `Senparc.Weixin.WxOpen.AppDemo/pages/Home/WeatherSky/weather-sky/weather-sky.wxss:67` |
| `rgba(3,7,12,0.36)` / `transparent` / `rgba(3,7,12,0.2)` / `rgba(3,7,12,0.5)` / `rgba(3,7,12,0.48)` / `rgba(3,7,12,0.1)` / `rgba(3,7,12,0.25)` | `.sky-scrim` | `background: linear-gradient(180deg, rgba(3,7,12,0.36), transparent 33%, rgba(3,7,12,0.2) 65%, rgba(3,7,12,0.5)), linear-gradient(90deg, rgba(3,7,12,0.48), rgba(3,7,12,0.1) 64%, rgba(3,7,12,0.25))` | `Senparc.Weixin.WxOpen.AppDemo/pages/Home/WeatherSky/weather-sky/weather-sky.wxss:69` |
| `rgba(10,66,124,0.16)` / `rgba(10,66,124,0)` / `rgba(10,66,124,0.02)` / `rgba(10,66,124,0.035)` / `rgba(7,47,98,0.2)` / `rgba(7,47,98,0.015)` / `rgba(7,47,98,0.035)` | `.sky-clear-scrim` | `background: linear-gradient(180deg, rgba(10,66,124,0.16), rgba(10,66,124,0) 32%, rgba(10,66,124,0.02) 65%, rgba(10,66,124,0.035)), linear-gradient(90deg, rgba(7,47,98,0.2), rgba(7,47,98,0.015) 62%, rgba(7,47,98,0.035))` | `Senparc.Weixin.WxOpen.AppDemo/pages/Home/WeatherSky/weather-sky/weather-sky.wxss:71` |
| `rgba(20,48,83,0.18)` / `rgba(20,48,83,0.025)` / `rgba(20,48,83,0.045)` / `rgba(20,48,83,0.065)` / `rgba(17,41,70,0.23)` / `rgba(17,41,70,0.02)` / `rgba(17,41,70,0.1)` | `.sky-cloudy-scrim` | `background: linear-gradient(180deg, rgba(20,48,83,0.18), rgba(20,48,83,0.025) 34%, rgba(20,48,83,0.045) 70%, rgba(20,48,83,0.065)), linear-gradient(90deg, rgba(17,41,70,0.23), rgba(17,41,70,0.02) 65%, rgba(17,41,70,0.1))` | `Senparc.Weixin.WxOpen.AppDemo/pages/Home/WeatherSky/weather-sky/weather-sky.wxss:72` |
| `rgba(22,43,56,0.3)` / `rgba(22,43,56,0.02)` / `rgba(22,43,56,0.13)` / `rgba(22,43,56,0.43)` / `rgba(22,43,56,0.11)` / `rgba(22,43,56,0.26)` | `.sky-fog-scrim` | `background: linear-gradient(180deg, rgba(22,43,56,0.3), rgba(22,43,56,0.02) 36%, rgba(22,43,56,0.13)), linear-gradient(90deg, rgba(22,43,56,0.43), rgba(22,43,56,0.11) 64%, rgba(22,43,56,0.26))` | `Senparc.Weixin.WxOpen.AppDemo/pages/Home/WeatherSky/weather-sky/weather-sky.wxss:73` |
| `rgba(48,44,36,0.3)` / `rgba(48,44,36,0.02)` / `rgba(48,44,36,0.15)` / `rgba(48,44,36,0.42)` / `rgba(48,44,36,0.08)` / `rgba(48,44,36,0.24)` | `.sky-haze-scrim` | `background: linear-gradient(180deg, rgba(48,44,36,0.3), rgba(48,44,36,0.02) 38%, rgba(48,44,36,0.15)), linear-gradient(90deg, rgba(48,44,36,0.42), rgba(48,44,36,0.08) 64%, rgba(48,44,36,0.24))` | `Senparc.Weixin.WxOpen.AppDemo/pages/Home/WeatherSky/weather-sky/weather-sky.wxss:74` |

色值索引统计：250条含颜色声明；递归叶规则399个、属性声明1593条（包括@font-face与keyframe step；不是“唯一生效选择器数”）。

## D. 当前完整结构与配置

WXML的条件、内联style、hover、属性和事件原样保留。app.json只节录Home相关配置，已检查完整配置无tabBar，不包含其他业务页的旧样式或其结构。

### D · 启动入口首项Home

证据：`Senparc.Weixin.WxOpen.AppDemo/app.json:1–18`；原文件SHA256=`efd55527c89e0b422097a17b77a1c9e418099129f49344c2c7f4b6044fbf465f`。

```json
{
  "pages": [
    "pages/Home/Home",
    "pages/index/index",
    "pages/logs/logs",
    "pages/websocket/websocket",
    "pages/LivePusher/LivePusher",
    "pages/QrCode/QrCode",
    "pages/websocket_signalr/websocket_signalr",
    "pages/Login/EmployeeBind/EmployeeBind",
    "pages/Profile/PersonalInfo/PersonalInfo",
    "pages/Apply/DispatchApply/DispatchApply",
    "pages/Apply/NoServiceApply/NoServiceApply",
    "pages/Apply/VisitPlanApply/VisitPlanApply",
    "pages/Apply/PartsApply/PartsApply",
    "pages/Apply/quickapply/Directories/Directories",
    "pages/Apply/quickapply/DirectoryProfile/DirectoryProfile",
    "pages/Apply/quickapply/Calendar/Calendar"
```

### D · WeatherSky分包入口

证据：`Senparc.Weixin.WxOpen.AppDemo/app.json:75–80`；原文件SHA256=`efd55527c89e0b422097a17b77a1c9e418099129f49344c2c7f4b6044fbf465f`。

```json
    {
      "root": "pages/Home/WeatherSky",
      "pages": [
        "WeatherSky"
      ]
    },
```

### D · Home预下载与全局window

证据：`Senparc.Weixin.WxOpen.AppDemo/app.json:196–212`；原文件SHA256=`efd55527c89e0b422097a17b77a1c9e418099129f49344c2c7f4b6044fbf465f`。

```json
  "preloadRule": {
    "pages/Home/Home": {
      "network": "all",
      "packages": [
        "pages/Home/WeatherSky"
      ]
    }
  },
  "window": {
    "backgroundTextStyle": "light",
    "backgroundColor": "#D6E9FF",
    "backgroundColorTop": "#EBF5FF",
    "backgroundColorBottom": "#C4DEFF",
    "navigationBarBackgroundColor": "#fff",
    "navigationBarTitleText": "WeChat",
    "navigationBarTextStyle": "black"
  },
```

### D · Home页面配置全文

证据：`Senparc.Weixin.WxOpen.AppDemo/pages/Home/Home.json:1–16`；原文件SHA256=`bf505592549f8913b066c792fa36e0d00d5b46cc7648d3ce02d4474ed73c2b2d`。

```json
{
  "navigationStyle": "custom",
  "navigationBarTitleText": "\u670d\u52a1\u5de5\u4f5c\u53f0",
  "navigationBarBackgroundColor": "#EEF1F5",
  "navigationBarTextStyle": "white",
  "backgroundColor": "#EEF1F5",
  "backgroundColorTop": "#EEF1F5",
  "backgroundColorBottom": "#EEF1F5",
  "usingComponents": {
    "auth-state": "/components/auth-state/auth-state",
    "weather-sky": "/pages/Home/WeatherSky/weather-sky/weather-sky"
  },
  "componentPlaceholder": {
    "weather-sky": "view"
  }
}
```

### D · auth-state配置全文

证据：`Senparc.Weixin.WxOpen.AppDemo/components/auth-state/auth-state.json:1–3`；原文件SHA256=`8d7520a0c2b604d4fe0197e9f82e3c1cc9f4b96e0712724e71a8d3cd863f51f2`。

```json
{
  "component": true
}
```

### D · 活动天气组件配置全文

证据：`Senparc.Weixin.WxOpen.AppDemo/pages/Home/WeatherSky/weather-sky/weather-sky.json:1–3`；原文件SHA256=`8d7520a0c2b604d4fe0197e9f82e3c1cc9f4b96e0712724e71a8d3cd863f51f2`。

```json
{
  "component": true
}
```

### D · Home当前结构全文

证据：`Senparc.Weixin.WxOpen.AppDemo/pages/Home/Home.wxml:1–453`；原文件SHA256=`7a7f6032414ce4feb80885c5701b887706e34ce8fd1e2773b3790a2e73b4bf36`。

```xml
<!-- 抽屉打开期间锁定页面滚动：overflow:hidden 只禁止滚动，布局和滚动位置都不变。
     锁随 drawerToggleActive 在开始收起时解除：点菜单项要在收起动画期间滚到对应分组，滚动在关闭的 setData 回调里发起，此时锁已撤掉；
     收起期间仍挂载的全屏遮罩 catchtouchmove 继续挡住手势。 -->
<page-meta root-background-color="#EEF1F5" background-color="#EEF1F5" page-style="{{drawerToggleActive ? 'overflow:hidden;' : ''}}"></page-meta>
<view class="home-page {{weatherLoading || weatherVisible ? 'has-weather' : ''}} {{(weatherLoading || weatherVisible) && weatherDisplayed && (weatherDisplayed.scene === 'clear' || weatherDisplayed.scene === 'cloudy') ? 'has-fair-weather' : ''}}">
  <!-- 天气仅作背景，独立于业务内容的入场挂载。抽屉挂载期间天空动画照常播放（按用户要求），遮罩模糊会逐帧重采样移动的云层。 -->
  <view class="home-weather-background" style="height:{{weatherHeight}}px;{{weatherFallbackStyle}}">
    <weather-sky wx:if="{{weatherSnapshot}}" weather="{{weatherSnapshot}}" presentation="{{weatherPresentation}}" current-time="{{weatherTime}}" active="{{weatherActive}}" height="{{weatherHeight}}" surface="{{weatherSurface}}" pixel-ratio="{{weatherPixelRatio}}" bind:availability="onWeatherAvailability" bind:transition="onWeatherTransition" />
  </view>
  <!-- 自定义导航与参考稿的深色仪器面板保持连贯；抽屉挂载期间导航行只保留 × 可点，其余点击落到下方遮罩 -->
  <view class="home-top-nav-shell {{drawerVisible ? 'is-drawer-open' : ''}}" style="{{topNavShellStyle}}--weather-nav-opacity:{{weatherNavOpacity}};">
    <view class="home-top-nav-row" style="{{topNavRowStyle}}">
      <view class="home-top-nav-side" style="{{topNavSideStyle}}">
        <view
          class="home-drawer-toggle {{drawerToggleActive ? 'is-active' : ''}}"
          style="{{drawerToggleStyle}}"
          bindtap="toggleDrawer"
          hover-class="nav-press"
          hover-stay-time="80"
        >
          <view class="home-drawer-toggle-plate">
            <view class="home-drawer-toggle-line line-a"></view>
            <view class="home-drawer-toggle-line line-b"></view>
            <view class="home-drawer-toggle-line line-c"></view>
          </view>
        </view>
      </view>
      <view class="home-top-nav-title-wrap" style="{{topNavTitleWrapStyle}}">
        <text class="home-top-nav-title">{{navBarTitle}}</text>
      </view>
      <view class="home-top-nav-side is-trailing" style="{{topNavSideStyle}}"></view>
    </view>
  </view>
  <view class="home-top-nav-placeholder" style="{{topNavPlaceholderStyle}}"></view>
  <!-- 页面同一次入场提交撤掉底壳，避免子组件稍晚隐藏时撑开正文或提前露出导航。 -->
  <view wx:if="{{authState !== 'authenticated' || !isEntered}}" class="home-auth-shell">
    <view style="{{topNavPlaceholderStyle}}"></view>
    <auth-state state="{{authState === 'authenticated' && !isEntered ? 'checking' : authState}}" message="{{authMessage}}" bind:retry="retryAuth" />
  </view>

  <!-- 左侧业务导航保留原有锚点、返回拦截和滚动逻辑 -->
  <!-- 全屏遮罩位于导航壳下方，天空随页面一起压暗；模糊压暗在底层 home-drawer-backdrop 上只过渡 opacity，面板是导航下方的悬浮卡片 -->
  <view
    wx:if="{{drawerVisible}}"
    class="home-drawer-mask {{drawerEntered ? 'is-visible' : ''}}"
    bindtap="closeDrawer"
    catchtouchmove="noopTap"
  >
    <view class="home-drawer-backdrop"></view>
    <view
      class="home-drawer-panel {{drawerEntered ? 'is-visible' : ''}}"
      style="{{drawerPanelStyle}}"
      catchtap="noopTap"
    >
      <view class="home-drawer-head">
        <view class="home-drawer-rings">
          <view class="home-drawer-ring ring-one"></view>
          <view class="home-drawer-ring ring-two"></view>
          <view class="home-drawer-ring ring-three"></view>
        </view>
        <view class="home-drawer-brand-row">
          <view class="home-drawer-avatar-wrap">
            <image class="home-drawer-avatar" src="{{user.avatarUrl}}" mode="aspectFill" bindload="onHomeAvatarLoad" binderror="onHomeAvatarError"></image>
          </view>
          <view class="home-drawer-copy">
            <text class="home-drawer-name">{{user.name}} · {{user.area}}</text>
            <text class="home-drawer-meta">{{user.role}}</text>
            <text wx:if="{{authState === 'authenticated' && techSupportLabel}}" class="home-drawer-meta home-drawer-tech" selectable="{{true}}">技术支持：{{techSupportLabel}}</text>
          </view>
        </view>
      </view>

      <scroll-view class="home-drawer-list" scroll-y enhanced show-scrollbar="{{false}}">
        <block wx:for="{{drawerMenuItems}}" wx:key="key" wx:for-item="item">
          <view
            class="home-drawer-item {{drawerActiveKey === item.key ? 'is-active' : ''}}"
            bindtap="handleDrawerMenuTap"
            data-key="{{item.key}}"
            hover-class="home-drawer-item-hover"
            hover-stay-time="80"
          >
            <view class="home-drawer-item-icon">
              <text class="home-drawer-item-icon-text">{{item.symbol}}</text>
            </view>
            <text class="home-drawer-item-label">{{item.label}}</text>
            <text class="home-drawer-item-arrow">›</text>
          </view>
        </block>
      </scroll-view>
      <!-- 会话控制：退出登录固定在抽屉底部，虚线撕口把可滚动菜单与脚部控制区分开 -->
      <view class="home-drawer-session">
        <view class="home-drawer-session-line"></view>
        <view
          class="home-drawer-logout"
          bindtap="openLogoutDialog"
          hover-class="home-drawer-logout-hover"
          hover-stay-time="80"
        >
          <view class="home-drawer-logout-plate">
            <view class="home-drawer-logout-power"></view>
          </view>
          <view class="home-drawer-logout-copy">
            <text class="home-drawer-logout-label">退出登录</text>
            <text class="home-drawer-logout-meta">SIGN OUT</text>
          </view>
          <view class="home-drawer-logout-key">
            <text>ESC</text>
          </view>
        </view>
      </view>
      <view class="home-drawer-foot">
        <text>V2.4.0</text>
        <text>INTERNAL</text>
      </view>
    </view>
  </view>

  <block wx:if="{{isContentMounted}}">
    <view id="drawer-anchor-home" class="drawer-anchor"></view>

    <!-- A. 深色 Hero：用户、实时钟表与工作日历 -->
    <view class="enter-block hero-enter {{isEntered ? 'entered' : ''}}" style="transition-delay: 0ms;">
      <view class="header-card">
        <view class="hero-rings">
          <view class="hero-cross hero-cross-horizontal"></view>
          <view class="hero-cross hero-cross-vertical"></view>
          <view class="hero-ring ring-one"></view>
          <view class="hero-ring ring-two"></view>
          <view class="hero-ring ring-three"></view>
          <view class="hero-ring ring-four"></view>
          <view class="hero-ring-signal"></view>
        </view>

        <view class="hero-user-row" bindtap="openProfile" hover-class="hero-press" hover-stay-time="80">
          <view class="avatar-wrap">
            <image class="avatar" src="{{user.avatarUrl}}" mode="aspectFill" bindload="onHomeAvatarLoad" binderror="onHomeAvatarError"></image>
          </view>
          <view class="hero-user-copy">
            <view class="hero-greeting-row">
              <text class="greeting">{{greetText}}，{{user.name}}</text>
              <view class="duty-pill">
                <view class="duty-dot"></view>
                <text>在岗</text>
              </view>
            </view>
            <text class="header-meta">{{user.area}}　|　{{user.role}}</text>
          </view>
          <text class="hero-chevron">›</text>
        </view>

        <view class="hero-clock-row">
          <view class="hero-clock-block">
            <text class="hero-clock-label">CURRENT TIME</text>
            <view class="hero-clock-value">
              <text>{{lastUpdatedText}}</text>
              <text class="hero-clock-seconds">{{timeSecondsText}}</text>
            </view>
          </view>
          <view
            class="hero-date-block"
            catchtap="openWorkCalendar"
            hover-class="hero-press"
            hover-stop-propagation="true"
            hover-stay-time="80"
          >
            <text class="hero-date-main">{{todayDateLabel}}</text>
            <text class="hero-date-week">{{todayWeekLabel}}</text>
            <view class="calendar-pill">
              <text>工作日历</text>
              <text class="calendar-pill-arrow">›</text>
            </view>
          </view>
        </view>
        <view class="hero-beam"></view>
      </view>
    </view>

    <!-- B. 三项实时统计合并为一张悬浮卡 -->
    <view class="enter-block stats-enter {{isEntered ? 'entered' : ''}}" style="transition-delay: 100ms;">
      <view class="stats-row">
        <block wx:for="{{heroStats}}" wx:key="key" wx:for-item="stat" wx:for-index="statIndex">
          <view
            class="stat-card stat-{{stat.key}} {{statIndex ? 'has-divider' : ''}}"
            bindtap="handleFeatureTap"
            data-label="{{stat.label}}"
            data-page="{{stat.page}}"
            data-legacy="{{stat.legacy}}"
            hover-class="card-hover"
            hover-stay-time="80"
          >
            <view class="stat-icon-wrap">
              <text class="stat-icon-text">{{stat.icon}}</text>
            </view>
            <view class="stat-copy">
              <text class="stat-value">{{stat.value}}</text>
              <text class="stat-label">{{stat.label}}</text>
            </view>
          </view>
        </block>
      </view>
    </view>

    <!-- C. 待办概览继续使用真实数据与原 Swiper 交互 -->
    <view class="home-section enter-block {{isEntered ? 'entered' : ''}}" style="transition-delay: 200ms;">
      <view class="section-bar">
        <text class="section-title">待办概览</text>
        <text class="section-more">左右滑动查看</text>
      </view>
      <swiper
        class="pending-swiper"
        circular
        autoplay
        interval="3800"
        duration="420"
        next-margin="132rpx"
        bindchange="onPendingChange"
      >
        <block wx:for="{{pendingCards}}" wx:key="key" wx:for-item="card">
          <swiper-item>
            <view
              class="pending-card"
              style="--pending-color: {{card.accentColor || card.color}}; --pending-accent: {{card.accentColor || card.color}}; --pending-glow: {{card.glowColor}};"
              bindtap="handleFeatureTap"
              data-label="{{card.label}}"
              data-page="{{card.page}}"
              data-legacy="{{card.legacy}}"
              hover-class="card-hover"
              hover-stay-time="80"
            >
              <text class="pending-label">{{card.label}}</text>
              <text class="pending-badge">{{card.value}}</text>
              <text class="pending-detail">{{card.detail}}</text>
              <view class="pending-footer">
                <view class="pending-metric">
                  <text class="pending-value">{{card.value}}</text>
                  <text class="pending-unit">项</text>
                </view>
                <view class="pending-go">
                  <text class="pending-go-label">去处理</text>
                  <text class="pending-go-arrow">›</text>
                </view>
              </view>
            </view>
          </swiper-item>
        </block>
      </swiper>
      <view class="pending-dots">
        <view class="pending-dot-blob pending-dot-blob-{{currentPending}}" style="{{pendingBlobStyle}}"></view>
        <block wx:for="{{pendingCards}}" wx:key="key" wx:for-index="dotIndex">
          <view class="pending-dot {{currentPending === dotIndex ? 'active' : ''}}"></view>
        </block>
      </view>
    </view>

    <!-- D. 快捷入口：保留本人代办弹窗入口及全部现有路由 -->
    <view class="home-section enter-block {{isEntered ? 'entered' : ''}}" style="transition-delay: 320ms;">
      <view class="section-bar quick-section-bar">
        <text class="section-title">快捷入口</text>
        <view class="refresh-btn" bindtap="refreshMockData" hover-class="icon-hover" hover-stay-time="80">
          <text class="refresh-text">刷新</text>
        </view>
      </view>
      <view class="quick-grid">
        <block wx:for="{{quickActions}}" wx:key="key" wx:for-item="action">
          <view
            class="quick-item quick-{{action.key}}"
            bindtap="handleFeatureTap"
            data-label="{{action.label}}"
            data-page="{{action.page}}"
            data-legacy="{{action.legacy}}"
            hover-class="icon-hover"
            hover-stay-time="80"
          >
            <view class="quick-icon-wrap">
              <view class="quick-icon">
                <image wx:if="{{action.imageSrc}}" class="quick-icon-image" src="{{action.imageSrc}}" mode="aspectFit"></image>
                <text wx:else class="quick-icon-text">{{action.icon}}</text>
              </view>
              <text wx:if="{{action.badge}}" class="quick-badge">{{action.badge}}</text>
            </view>
            <text class="quick-label">{{action.label}}</text>
          </view>
        </block>
      </view>
    </view>

    <!-- E. 业务模块统一为工程工作台的克制白卡 -->
    <view class="module-groups">
      <block wx:for="{{moduleGroups}}" wx:key="title" wx:for-item="group" wx:for-index="gIdx">
        <view id="{{group.anchorId}}" class="home-section enter-block {{isEntered ? 'entered' : ''}}" style="transition-delay: {{440 + gIdx * 80}}ms;">
          <view class="module-group">
            <view class="module-group-head">
              <view class="module-group-heading">
                <view class="module-group-copy">
                  <text class="module-group-title" style="color: {{group.accent}};">{{group.title}}</text>
                  <text class="module-group-note">{{group.note}}</text>
                </view>
              </view>
              <view class="module-group-count" style="color: {{group.accent}}; background: {{group.bodyTint}};">
                <text class="module-group-count-value">{{group.items.length}}</text>
                <text>项</text>
              </view>
            </view>

            <view class="module-grid">
              <block wx:for="{{group.items}}" wx:key="key" wx:for-item="entry">
                <view
                  class="module-item"
                  bindtap="handleFeatureTap"
                  data-label="{{entry.label}}"
                  data-page="{{entry.page}}"
                  data-legacy="{{entry.legacy}}"
                  hover-class="icon-hover"
                  hover-stay-time="80"
                >
                  <view class="module-icon-wrap">
                    <view class="module-icon" style="color: {{group.accent}}; background: {{group.bodyTint}};">
                      <text class="module-icon-text">{{entry.icon}}</text>
                    </view>
                    <text wx:if="{{entry.leftBadge}}" class="module-badge module-badge-left">{{entry.leftBadge}}</text>
                    <text wx:if="{{entry.rightBadge}}" class="module-badge module-badge-right">{{entry.rightBadge}}</text>
                  </view>
                  <text class="module-item-label">{{entry.label}}</text>
                </view>
              </block>
            </view>
          </view>
        </view>
      </block>
    </view>

    <view class="page-footer enter-block {{isEntered ? 'entered' : ''}}" style="transition-delay: 1160ms;">
      <view class="page-footer-line"></view>
      <text>服务工作台 · 企业内部系统</text>
      <text wx:if="{{weatherVisible}}" class="weather-source" bindtap="openWeatherSource">天气服务由和风天气驱动 · qweather.com</text>
    </view>
  </block>

  <!-- 本人待办按需求保持居中弹窗，不采用参考稿的底部抽屉 -->
  <view wx:if="{{pendingDialogVisible}}" class="pending-dialog-mask {{pendingDialogEntered ? 'is-visible' : ''}}" bindtap="closeMyPendingDialog">
    <view class="pending-dialog-panel {{pendingDialogEntered ? 'is-visible' : ''}}" catchtap="noopTap">
      <view class="pending-dialog-signal"></view>
      <view class="pending-dialog-head">
        <view class="pending-dialog-copy">
          <text class="pending-dialog-eyebrow">PERSONAL TASKS</text>
          <text class="pending-dialog-title">本人待办</text>
          <text class="pending-dialog-subtitle">当前共有 {{pendingDialogTotal}} 条待办提醒</text>
        </view>
        <view class="pending-dialog-close" bindtap="closeMyPendingDialog" hover-class="icon-hover" hover-stay-time="80">
          <text class="pending-dialog-close-text">×</text>
        </view>
      </view>

      <view class="pending-dialog-list">
        <block wx:for="{{pendingDialogItems}}" wx:key="key" wx:for-item="item">
          <view
            class="pending-dialog-item {{pendingDialogEntered ? 'is-visible' : ''}}"
            style="transition-delay: {{pendingDialogEntered ? item.motionDelay : 0}}ms;"
            bindtap="handlePendingDialogItemTap"
            data-label="{{item.title}}"
            data-page="{{item.page}}"
            data-legacy="{{item.legacy}}"
            hover-class="card-hover"
            hover-stay-time="80"
          >
            <view class="pending-dialog-item-icon">
              <text class="pending-dialog-item-icon-text">{{item.icon}}</text>
            </view>
            <view class="pending-dialog-item-copy">
              <text class="pending-dialog-item-title">{{item.title}}</text>
              <text class="pending-dialog-item-note">{{item.note}}</text>
            </view>
            <view class="pending-dialog-count-pill">
              <text class="pending-dialog-count-text">{{item.count}}</text>
            </view>
          </view>
        </block>
      </view>

      <view class="pending-dialog-btn" bindtap="closeMyPendingDialog" hover-class="pending-dialog-btn-hover" hover-stay-time="80">
        <text class="pending-dialog-btn-text">我知道了</text>
      </view>
    </view>
  </view>

  <!-- 退出登录确认：深色仪器面板头部延续抽屉风格，朱红信号条标识破坏性操作 -->
  <view
    wx:if="{{logoutDialogVisible}}"
    class="logout-dialog-mask {{logoutDialogEntered ? 'is-visible' : ''}}"
    bindtap="closeLogoutDialog"
  >
    <view class="logout-dialog-panel {{logoutDialogEntered ? 'is-visible' : ''}}" catchtap="noopTap">
      <view class="logout-dialog-signal"></view>
      <view class="logout-dialog-head">
        <view class="logout-dialog-rings">
          <view class="logout-dialog-ring ring-one"></view>
          <view class="logout-dialog-ring ring-two"></view>
          <view class="logout-dialog-ring ring-three"></view>
        </view>
        <view class="logout-dialog-power">
          <view class="logout-dialog-power-glyph"></view>
        </view>
        <view class="logout-dialog-head-copy">
          <text class="logout-dialog-eyebrow">SESSION · SIGN OUT</text>
          <text class="logout-dialog-title">退出当前账号？</text>
        </view>
      </view>
      <view class="logout-dialog-body">
        <text class="logout-dialog-message">退出后将回到员工登录页，需要重新输入账号和密码；本机缓存的页面数据会一并清理。</text>
        <view class="logout-dialog-account">
          <text class="logout-dialog-account-label">当前账号</text>
          <text class="logout-dialog-account-value">{{user.name}} · {{user.area}}</text>
        </view>
        <view class="logout-dialog-actions">
          <view class="logout-dialog-btn logout-dialog-btn-cancel" bindtap="closeLogoutDialog" hover-class="logout-dialog-btn-hover" hover-stay-time="80">
            <text class="logout-dialog-btn-text logout-dialog-btn-text-cancel">取消</text>
          </view>
          <view class="logout-dialog-btn logout-dialog-btn-confirm" bindtap="confirmLogout" hover-class="logout-dialog-btn-hover" hover-stay-time="80">
            <text class="logout-dialog-btn-text">退出登录</text>
          </view>
        </view>
      </view>
    </view>
  </view>

  <view wx:if="{{locationDialogVisible}}" class="location-dialog-mask">
    <view class="location-dialog-panel" catchtap="noopTap">
      <view class="location-dialog-signal"></view>
      <text class="location-dialog-title">{{locationDialogTitle}}</text>
      <text class="location-dialog-message">{{locationDialogMessage}}</text>
      <view class="location-dialog-actions">
        <view class="location-dialog-btn location-dialog-btn-retry" bindtap="handleLocationDialogRetry" hover-class="card-hover" hover-stay-time="80">
          <text class="location-dialog-btn-text">重试</text>
        </view>
        <view class="location-dialog-btn location-dialog-btn-confirm" bindtap="handleLocationDialogClose" hover-class="card-hover" hover-stay-time="80">
          <text class="location-dialog-btn-text location-dialog-btn-text-dark">确定</text>
        </view>
      </view>
    </view>
  </view>
</view>

<!-- 系统侧滑/返回拦截：遮罩打开时先关闭顶层弹窗或抽屉 -->
<page-container
  show="{{backInterceptShow}}"
  overlay="{{false}}"
  duration="{{0}}"
  position="center"
  z-index="1"
  custom-style="position:fixed;left:0;top:0;width:0;height:0;opacity:0;pointer-events:none;overflow:hidden;"
  bind:beforeleave="onOverlayBackBeforeLeave"
  bind:afterleave="onOverlayBackAfterLeave"
/>
```

### D · auth-state结构全文

证据：`Senparc.Weixin.WxOpen.AppDemo/components/auth-state/auth-state.wxml:1–17`；原文件SHA256=`dbe0b417c362695c2e6646dea4415e31f7b23ff36d31a4a1cd7c24b8c410ab01`。

```xml
<view wx:if="{{pageMode && (!mounted || state !== 'authenticated')}}" class="auth-page-shell {{mounted ? 'auth-page-retained' : ''}}" catchtap="noop" catchtouchmove="noop">
  <view wx:if="{{customNavigation}}" class="auth-page-nav" style="padding-top:{{statusBarHeight}}px;">
    <view class="auth-page-nav-row" style="height:{{navHeight}}px;">
      <button class="auth-page-back" bindtap="goBack" aria-label="返回"><view class="auth-page-arrow"></view></button>
      <text wx:if="{{!mounted}}" class="auth-page-title">{{title}}</text>
    </view>
  </view>
  <view wx:if="{{state === 'unavailable'}}" class="auth-page-error" role="status">
    <text class="auth-state-text">{{message || '暂时无法进入，请检查网络后重试'}}</text>
    <button class="auth-state-retry" hover-class="auth-state-hover" bindtap="retry">重试</button>
  </view>
</view>
<view wx:elif="{{!pageMode && (state === 'checking' || state === 'unavailable')}}" class="auth-state" role="status">
  <view wx:if="{{state === 'checking'}}" class="auth-state-spinner"></view>
  <text class="auth-state-text">{{state === 'checking' ? '正在进入...' : (message || '暂时无法进入，请检查网络后重试')}}</text>
  <button wx:if="{{state === 'unavailable'}}" class="auth-state-retry" hover-class="auth-state-hover" bindtap="retry">重试</button>
</view>
```

### D · 活动天气结构全文

证据：`Senparc.Weixin.WxOpen.AppDemo/pages/Home/WeatherSky/weather-sky/weather-sky.wxml:1–67`；原文件SHA256=`6fee67e5e72a4d7b2279fce5a5b100ccbc9f1e7e80a3dae54c695b5bf44ef716`。

```xml
<!-- Ordinary layers keep the weather behind every existing workbench control. -->
<view class="sky-shell {{paused ? 'is-paused' : ''}}" aria-hidden="true">
  <view wx:for="{{layers}}" wx:key="revision" wx:for-item="layer" class="sky-scene scene-{{layer.scene}} {{layer.ready ? 'is-ready' : ''}} {{layer.baseReady ? 'is-base-ready' : ''}} {{layer.daylight > 0.25 ? '' : 'is-night'}} {{layer.motion === 'initial' ? 'is-initial-entering' : (layer.motion === 'enter' ? 'is-entering' : (layer.motion === 'exit' ? 'is-leaving' : ''))}} {{layer.targetFair ? 'towards-fair' : ''}}">
    <view class="sky-motion-group sky-base-group">
    <image wx:if="{{layer.sources[layer.base]}}" class="sky-image" src="{{layer.sources[layer.base]}}" mode="aspectFill" style="{{layer.baseStyle}}" data-asset="{{layer.base}}" data-revision="{{layer.revision}}" bindload="onAssetLoad" binderror="onAssetError" />
    <image wx:for="{{layer.skies}}" wx:if="{{layer.sources[sky.src]}}" wx:key="id" wx:for-item="sky" class="sky-image" src="{{layer.sources[sky.src]}}" mode="aspectFill" style="opacity:{{sky.opacity}};" data-asset="{{sky.src}}" data-revision="{{layer.revision}}" bindload="onAssetLoad" binderror="onAssetError" />
    </view>
    <block wx:if="{{layer.effectsMounted}}">
    <view class="sky-motion-group sky-celestial-group">
    <view class="sky-stars" style="opacity:{{layer.starsOpacity}};">
      <view wx:for="{{layer.stars}}" wx:key="id" wx:for-item="star" class="sky-star" style="{{star.style}}"></view>
    </view>
    <view wx:if="{{layer.sun}}" class="sky-sun" style="left:{{layer.sun.x}}%;top:{{layer.sun.y}}%;opacity:{{layer.sun.opacity}};">
      <image wx:if="{{layer.sources[layer.sun.high]}}" src="{{layer.sources[layer.sun.high]}}" mode="aspectFit" data-asset="{{layer.sun.high}}" data-revision="{{layer.revision}}" bindload="onAssetLoad" binderror="onAssetError" />
      <image wx:if="{{layer.sources[layer.sun.low]}}" src="{{layer.sources[layer.sun.low]}}" mode="aspectFit" style="opacity:{{layer.sun.lowOpacity}};" data-asset="{{layer.sun.low}}" data-revision="{{layer.revision}}" bindload="onAssetLoad" binderror="onAssetError" />
    </view>
    </view>
    <view class="sky-motion-group sky-cloud-group">
    <view wx:for="{{layer.clouds}}" wx:key="id" wx:for-item="cloud" class="sky-cloud" style="{{cloud.style}}">
      <image wx:if="{{layer.sources[cloud.src]}}" src="{{layer.sources[cloud.src]}}" mode="widthFix" data-asset="{{cloud.src}}" data-revision="{{layer.revision}}" bindload="onAssetLoad" binderror="onAssetError" />
    </view>
    </view>
    <view class="sky-motion-group sky-mist-group">
    <view wx:for="{{layer.veils}}" wx:key="id" wx:for-item="veil" class="sky-cloud sky-veil" style="{{veil.style}}">
      <image wx:if="{{layer.sources[veil.src]}}" src="{{layer.sources[veil.src]}}" mode="widthFix" data-asset="{{veil.src}}" data-revision="{{layer.revision}}" bindload="onAssetLoad" binderror="onAssetError" />
    </view>
    <view wx:if="{{layer.atmosphere}}" class="sky-atmosphere" style="background:{{layer.atmosphere.color}};opacity:{{layer.atmosphere.opacity}};"></view>
    <view wx:for="{{layer.mists}}" wx:key="id" wx:for-item="mist" class="sky-mist" style="{{mist.style}}">
      <image wx:if="{{layer.sources[mist.src]}}" src="{{layer.sources[mist.src]}}" mode="aspectFill" style="{{mist.imageStyle}}" data-asset="{{mist.src}}" data-revision="{{layer.revision}}" bindload="onAssetLoad" binderror="onAssetError" />
    </view>
    <view class="sky-time-light sky-morning-light" style="opacity:{{layer.morningOpacity}};"></view>
    <view class="sky-time-light sky-evening-light" style="opacity:{{layer.eveningOpacity}};"></view>
    </view>
    <view class="sky-motion-group sky-discharge-group">
    <view wx:for="{{layer.bolts}}" wx:key="id" wx:for-item="bolt" class="sky-discharge" style="{{bolt.style}}">
      <view class="sky-strike-glow"></view>
      <image wx:if="{{layer.sources[bolt.src]}}" class="sky-bolt" src="{{layer.sources[bolt.src]}}" mode="aspectFit" style="{{bolt.imageStyle}}" data-asset="{{bolt.src}}" data-revision="{{layer.revision}}" bindload="onAssetLoad" binderror="onAssetError" />
    </view>
    </view>
    </block>
    <view class="sky-motion-group sky-scrim-group">
    <view class="sky-scrim" style="opacity:{{layer.scene === 'clear' || layer.scene === 'cloudy' ? 1 - layer.daylight : (layer.scene === 'fog' || layer.scene === 'haze' ? 0 : 1)}};"></view>
    <view wx:if="{{layer.scene === 'clear'}}" class="sky-scrim sky-clear-scrim" style="opacity:{{layer.daylight}};"></view>
    <view wx:if="{{layer.scene === 'cloudy'}}" class="sky-scrim sky-cloudy-scrim" style="opacity:{{layer.daylight}};"></view>
    <view wx:if="{{layer.scene === 'fog' || layer.scene === 'haze'}}" class="sky-scrim sky-{{layer.scene}}-scrim"></view>
    </view>
    <block wx:if="{{layer.effectsMounted}}">
    <view class="sky-motion-group sky-water-group">
    <view class="sky-precipitation">
      <view wx:for="{{layer.particles}}" wx:key="id" wx:for-item="particle" class="sky-particle-cycle" style="{{particle.style}}">
        <view class="sky-particle is-{{particle.kind}}"></view>
        <block wx:if="{{particle.impact}}">
          <view class="sky-impact-dot impact-left"></view>
          <view class="sky-impact-dot impact-right"></view>
          <view wx:if="{{particle.kind === 'rain'}}" class="sky-impact-ring"></view>
        </block>
      </view>
    </view>
    </view>
    <view class="sky-motion-group sky-snow-group">
    <view wx:for="{{layer.snow}}" wx:key="id" wx:for-item="edge" class="sky-snow-edge edge-{{edge.id}}" style="{{edge.style}}filter:brightness({{layer.snowBrightness}});">
      <image wx:if="{{layer.sources[edge.src]}}" src="{{layer.sources[edge.src]}}" mode="scaleToFill" data-asset="{{edge.src}}" data-revision="{{layer.revision}}" bindload="onAssetLoad" binderror="onAssetError" />
    </view>
    </view>
    </block>
  </view>
</view>
```

## E. 动态视觉、字段绑定与动画原始参数

只复制当前视觉/交互相关函数与方法；变量名是结构字段，不是采集到的真实账号/会话/定位值。没有复制任何环境配置、实际请求响应或用户资料。原始代码中的路由和接口路径用于说明联动，不包含真实部署域名或凭据。

### E · 8个快捷路径与完整PH映射

证据：`Senparc.Weixin.WxOpen.AppDemo/pages/Home/Home.js:26–96`；原文件SHA256=`d6afb18fad76d8f2a2ada15f6f03a560e44f5d027ff6a5feb0367e6a65e46895`。

```javascript
const HOME_NAV_TITLE = '\u670d\u52a1\u5de5\u4f5c\u53f0';
const HOME_MY_PENDING_ICON = '/images/Home_Icons/home-my-pending-icon.png';
const HOME_CALENDAR_ICON = '/images/Home_Icons/home-calendar-icon.png';
const HOME_LOCATION_ACTION_ICON = '/images/Home_Icons/home-location-action-icon.png';
const HOME_DIRECTORY_ICON = '/images/Home_Icons/home-directory-icon.png';
const HOME_HELP_ICON = '/images/Home_Icons/home-help-icon.png';
const HOME_BOARD_ICON = '/images/Home_Icons/home-board-icon.png';
const HOME_OFFICE_ICON = '/images/Home_Icons/home-office-icon.png';
const HOME_PROFILE_ICON = '/images/Home_Icons/home-profile-icon.png';
const PH = {
  wrench: '\uE5D4',
  file_plus: '\uE236',
  calendar_plus: '\uE714',
  package: '\uE390',
  headset: '\uE584',
  house: '\uE2C2',
  truck: '\uE4B4',
  seal_check: '\uE606',
  calendar_check: '\uE712',
  check_square: '\uE186',
  scales: '\uE750',
  receipt: '\uE3EC',
  receipt_x: '\uED40',
  shopping_cart: '\uE41E',
  credit_card: '\uE1D2',
  calendar_x: '\uE10C',
  magnifying_glass: '\uE30C',
  folder_open: '\uE256',
  paper_plane_tilt: '\uE398',
  stethoscope: '\uE7EA',
  user_gear: '\uE4CC',
  gear_six: '\uE272',
  chalkboard: '\uE5FC',
  star: '\uE46A',
  users_three: '\uE68E',
  funnel: '\uE266',
  tag: '\uE478',
  file_text: '\uE23A',
  hand_coins: '\uEA8C',
  hand_arrow_down: '\uEA4E',
  monitor: '\uE32E',
  warehouse: '\uECD4',
  clipboard_text: '\uE198',
  list_bullets: '\uE2F2',
  calendar_blank: '\uE10A',
  airplane_takeoff: '\uE504',
  arrows_clockwise: '\uE094',
  book_bookmark: '\uE0E4',
  book_open: '\uE0E6',
  newspaper: '\uE344',
  books: '\uE758',
  key: '\uE2D6',
  warning: '\uE4E0',
  archive: '\uE00C',
  bell: '\uE0CE',
  shield_check: '\uE40C',
  users: '\uE4D6',
  desktop_tower: '\uE562',
  storefront: '\uE470',
  shopping_bag_open: '\uE418',
  megaphone: '\uE324',
  question: '\uE3E8',
  notebook: '\uE34E',
  tray: '\uE4AA',
  bookmarks: '\uE0EC',
  folders: '\uE260',
  list_dashes: '\uE2F4',
  moon: '\uE330',
  sun_horizon: '\uE5B6',
  sun: '\uE472'
};
```

### E · 问候日期钟表和胶囊导航几何

证据：`Senparc.Weixin.WxOpen.AppDemo/pages/Home/Home.js:263–383`；原文件SHA256=`d6afb18fad76d8f2a2ada15f6f03a560e44f5d027ff6a5feb0367e6a65e46895`。

```javascript
function getGreeting(date = new Date()) {
  const hour = date.getHours();
  if (hour < 6) return { text: '\u51cc\u6668\u597d', icon: PH.moon, period: 'night' };
  if (hour < 12) return { text: '\u65e9\u4e0a\u597d', icon: PH.sun_horizon, period: 'morning' };
  if (hour < 18) return { text: '\u4e0b\u5348\u597d', icon: '\uD83C\uDF24\uFE0F', period: 'afternoon' };
  return { text: '\u665a\u4e0a\u597d', icon: PH.moon, period: 'night' };
}

function formatToday(date) {
  const weekdays = ['\u5468\u65e5', '\u5468\u4e00', '\u5468\u4e8c', '\u5468\u4e09', '\u5468\u56db', '\u5468\u4e94', '\u5468\u516d'];
  const month = date.getMonth() + 1;
  const day = date.getDate();
  const weekday = weekdays[date.getDay()];
  return {
    full: `${month}\u6708${day}\u65e5 ${weekday}`,
    dateLabel: `${month}\u6708${day}\u65e5`,
    weekLabel: weekday.replace('\u5468', '\u661f\u671f'),
    month: String(month),
    day: String(day),
    weekday
  };
}

function formatClock(date) {
  const hours = String(date.getHours()).padStart(2, '0');
  const minutes = String(date.getMinutes()).padStart(2, '0');
  return `${hours}:${minutes}`;
}

function formatClockSeconds(date) {
  return String(date.getSeconds()).padStart(2, '0');
}

// 只保留 WXML 实际绑定的字段；原 greetIcon/greetPeriod/todayLabel/timeGlowStyle/timeShadowStyle 页面未使用，
// 却随秒表每秒下发，其中两个样式串每秒都在变化
function buildTimeCardState(date = new Date()) {
  const today = formatToday(date);
  const greet = getGreeting(date);

  return {
    greetText: greet.text,
    todayDateLabel: today.dateLabel,
    todayWeekLabel: today.weekLabel,
    lastUpdatedText: formatClock(date),
    timeSecondsText: formatClockSeconds(date),
    // 天气与时钟共用当前分钟，休眠恢复后由下一次时钟更新同步昼夜。
    weatherTime: Math.floor(date.getTime() / 60000) * 60000
  };
}

function getHomeNavLayout() {
  const fallback = {
    statusBarHeight: 20,
    gap: 6,
    sideInset: 12,
    capsuleWidth: 88,
    capsuleHeight: 32
  };

  try {
    const menuButton = typeof wx.getMenuButtonBoundingClientRect === 'function'
      ? wx.getMenuButtonBoundingClientRect()
      : null;
    const windowInfo = typeof wx.getWindowInfo === 'function'
      ? wx.getWindowInfo()
      : {};
    const appBaseInfo = typeof wx.getAppBaseInfo === 'function'
      ? wx.getAppBaseInfo()
      : {};
    const screenWidth = Number(
      (windowInfo && windowInfo.screenWidth)
      || (windowInfo && windowInfo.windowWidth)
    ) || 375;
    const statusBarHeight = Number(
      (windowInfo && windowInfo.statusBarHeight)
      || (appBaseInfo && appBaseInfo.statusBarHeight)
    ) || fallback.statusBarHeight;
    const capsuleHeight = menuButton && Number(menuButton.height) > 0
      ? Number(menuButton.height)
      : fallback.capsuleHeight;
    const capsuleWidth = menuButton && Number(menuButton.width) > 0
      ? Number(menuButton.width)
      : fallback.capsuleWidth;
    const gap = menuButton && Number(menuButton.top) >= statusBarHeight
      ? Math.max(fallback.gap, Number(menuButton.top) - statusBarHeight)
      : fallback.gap;
    const sideInset = menuButton && Number(menuButton.right) > 0
      ? Math.max(fallback.sideInset, screenWidth - Number(menuButton.right))
      : fallback.sideInset;
    const navBarHeight = statusBarHeight + gap * 2 + capsuleHeight;
    const navRowHeight = gap * 2 + capsuleHeight;

    return {
      navBarHeight,
      weatherPixelRatio: Math.min(2, Math.max(1, Number(windowInfo && windowInfo.pixelRatio) || 1)),
      topNavShellStyle: `padding-top:${statusBarHeight}px;height:${navBarHeight}px;`,
      topNavRowStyle: `height:${navRowHeight}px;padding:${gap}px ${sideInset}px;`,
      topNavSideStyle: `width:${capsuleWidth}px;height:${capsuleHeight}px;`,
      topNavTitleWrapStyle: `height:${capsuleHeight}px;`,
      topNavPlaceholderStyle: `height:${navBarHeight}px;`,
      drawerToggleStyle: `width:${capsuleHeight}px;height:${capsuleHeight}px;`,
      // 抽屉悬浮卡片顶在导航行下方 8px，与胶囊、× 都不重叠
      drawerPanelStyle: `top:${navBarHeight + 8}px;`
    };
  } catch (error) {
    const navBarHeight = fallback.statusBarHeight + fallback.gap * 2 + fallback.capsuleHeight;
    const navRowHeight = fallback.gap * 2 + fallback.capsuleHeight;

    return {
      navBarHeight,
      weatherPixelRatio: 1,
      topNavShellStyle: `padding-top:${fallback.statusBarHeight}px;height:${navBarHeight}px;`,
      topNavRowStyle: `height:${navRowHeight}px;padding:${fallback.gap}px ${fallback.sideInset}px;`,
      topNavSideStyle: `width:${fallback.capsuleWidth}px;height:${fallback.capsuleHeight}px;`,
      topNavTitleWrapStyle: `height:${fallback.capsuleHeight}px;`,
      topNavPlaceholderStyle: `height:${navBarHeight}px;`,
      drawerToggleStyle: `width:${fallback.capsuleHeight}px;height:${fallback.capsuleHeight}px;`,
      drawerPanelStyle: `top:${navBarHeight + 8}px;`
    };
  }
}
```

### E · 全部显示模板色板61项图标徽标目录与初始状态

证据：`Senparc.Weixin.WxOpen.AppDemo/pages/Home/Home.js:385–1020`；原文件SHA256=`d6afb18fad76d8f2a2ada15f6f03a560e44f5d027ff6a5feb0367e6a65e46895`。

```javascript
function sumValues(items) {
  return items.reduce((sum, item) => sum + toSafeNumber(item.value), 0);
}

function padValue(value) {
  return String(value).padStart(2, '0');
}

function toSafeNumber(value) {
  const parsed = Number(value);
  return Number.isFinite(parsed) ? parsed : 0;
}

function formatMetricValue(value) {
  return padValue(toSafeNumber(value));
}

function formatBadgeValue(value) {
  const parsed = toSafeNumber(value);
  return parsed > 0 ? padValue(parsed) : '';
}

function sumPositiveValues() {
  let total = 0;
  for (let i = 0; i < arguments.length; i += 1) {
    total += Math.max(0, toSafeNumber(arguments[i]));
  }
  return total;
}

function parseHexColor(hex) {
  const value = String(hex || '').replace('#', '').trim();
  if (value.length !== 6) return null;

  const r = parseInt(value.slice(0, 2), 16);
  const g = parseInt(value.slice(2, 4), 16);
  const b = parseInt(value.slice(4, 6), 16);

  if ([r, g, b].some(Number.isNaN)) return null;
  return { r, g, b };
}

function hexToRgba(hex, alpha) {
  const color = parseHexColor(hex);
  if (!color) return hex;
  return `rgba(${color.r}, ${color.g}, ${color.b}, ${alpha})`;
}

function mixHexWithWhite(hex, amount, alpha) {
  const color = parseHexColor(hex);
  if (!color) return hex;

  const ratio = Math.max(0, Math.min(1, amount));
  const r = Math.round(color.r + (255 - color.r) * ratio);
  const g = Math.round(color.g + (255 - color.g) * ratio);
  const b = Math.round(color.b + (255 - color.b) * ratio);
  return `rgba(${r}, ${g}, ${b}, ${alpha})`;
}

function buildPendingCards() {
  return [
    { key: 'arrange', label: '\u5f85\u5b89\u6392\u4e8b\u9879', value: '00', detail: '\u5f53\u524d\u5f85\u5206\u914d\u7684\u5de5\u5355\u548c\u5b89\u6392\u4e8b\u9879', page: PENDING_ARRANGEMENT_PAGE + '?areaScope=located', legacy: 'home/BlackBoardBrowse.html', color: '#3B82F6' },
    { key: 'online', label: '\u5f85\u5728\u7ebf\u53d7\u4ed8', value: '00', detail: '\u5f53\u524d\u7b49\u5f85\u5728\u7ebf\u53d7\u4ed8\u7684\u652f\u6301\u8bf7\u6c42', page: ONLINE_SUPPORT_LIST_PAGE, legacy: 'audit/OnlineSupport.html', color: '#8B5CF6' },
    { key: 'arrival', label: '\u672a\u5230\u8fbe\u6d3e\u5de5', value: '00', detail: '\u5f53\u524d\u8d85\u65f6\u672a\u5230\u573a\u7684\u6d3e\u5de5\u4efb\u52a1', page: NO_ARRIVAL_DISPATCH_PAGE, legacy: 'home/RealtimeEngneer.html?strS=noArrive', color: '#F59E0B' },
    { key: 'finish', label: '\u672a\u5b8c\u6210\u6d3e\u5de5', value: '00', detail: '\u5f53\u524d\u5c1a\u672a\u95ed\u73af\u5b8c\u6210\u7684\u6d3e\u5de5\u5de5\u5355', page: NO_FINISH_DISPATCH_PAGE, legacy: 'home/RealtimeEngneer.html?strS=noFinish', color: '#EF4444' }
  ].map((card) => {
    const tintProfile = {
      arrange: { strongMix: 0.88, strongAlpha: 0.82, softMix: 0.96, softAlpha: 0.50 },
      online: { strongMix: 0.89, strongAlpha: 0.82, softMix: 0.965, softAlpha: 0.50 },
      arrival: { strongMix: 0.90, strongAlpha: 0.80, softMix: 0.97, softAlpha: 0.48 },
      finish: { strongMix: 0.91, strongAlpha: 0.78, softMix: 0.975, softAlpha: 0.46 }
    }[card.key] || { strongMix: 0.88, strongAlpha: 0.82, softMix: 0.96, softAlpha: 0.50 };

    return {
      ...card,
      accentColor: {
        arrange: '#1D4ED8',
        online: '#6D28D9',
        arrival: '#B45309',
        finish: '#B91C1C'
      }[card.key] || card.color,
      tintStrong: mixHexWithWhite(card.color, tintProfile.strongMix, tintProfile.strongAlpha),
      tintSoft: mixHexWithWhite(card.color, tintProfile.softMix, tintProfile.softAlpha),
      glowColor: hexToRgba(card.color, 0.12)
    };
  });
}

function getPendingBlobStyle(index) {
  const safeIndex = Number(index) || 0;
  // Keep the active capsule clear of both neighboring dots.
  const step = 24;
  return `transform: translate(${safeIndex * step}rpx, -50%);`;
}

function buildHeroStats(pendingCards) {
  const heroStats = arguments.length > 1 && arguments[1] ? arguments[1] : {};
  const moduleCounts = arguments.length > 2 && arguments[2] ? arguments[2] : {};
  const engineer = toSafeNumber(heroStats.engineer);
  const business = toSafeNumber(heroStats.business);
  const announcementUnread = Object.prototype.hasOwnProperty.call(heroStats, 'announcement')
    ? toSafeNumber(heroStats.announcement)
    : toSafeNumber(moduleCounts.announcementUnread);

  return [
    {
      key: 'engineer',
      label: '\u7ef4\u4fee\u5de5\u7a0b\u5e08',
      value: formatMetricValue(engineer),
      detail: '\u5f53\u524d\u5728\u5916\u6267\u884c\u7684\u5de5\u7a0b\u5e08',
      icon: PH.wrench,
      gradient: 'linear-gradient(135deg, #3B82F6, #60A5FA)',
      page: `${REALTIME_TRAVEL_PAGE}?category=engineer`
    },
    {
      key: 'business',
      label: '\u5de1\u8bbf\u8425\u4e1a',
      value: formatMetricValue(business),
      detail: '\u5f53\u524d\u5916\u51fa\u5de1\u8bbf\u7684\u4e1a\u52a1\u4eba\u5458',
      icon: PH.users_three,
      gradient: 'linear-gradient(135deg, #10B981, #34D399)',
      page: `${REALTIME_TRAVEL_PAGE}?category=business`
    },
    {
      key: 'announcement',
      label: '\u672a\u9605\u516c\u544a',
      value: formatMetricValue(announcementUnread),
      detail: '\u5f53\u524d\u8303\u56f4\u5185\u5c1a\u672a\u9605\u8bfb\u7684\u516c\u544a\u6570\u91cf',
      icon: PH.bell,
      gradient: 'linear-gradient(135deg, #F97316, #FB7185)',
      legacy: 'modal:announcementUnread'
    }
  ];
}

function buildQuickActions() {
  return [
    { key: 'myPending', label: '\u672c\u4eba\u4ee3\u529e', icon: '\u529e', imageSrc: HOME_MY_PENDING_ICON, gradient: 'linear-gradient(135deg, #3B82F6, #6366F1)', legacy: 'modal:myPending' },
    { key: 'calendar', label: '\u5de5\u4f5c\u65e5\u5386', icon: '\u65e5', imageSrc: HOME_CALENDAR_ICON, gradient: 'linear-gradient(135deg, #F59E0B, #F97316)', page: '/pages/Apply/quickapply/Calendar/Calendar', legacy: 'home/calander.html' },
    { key: 'location', label: '\u6211\u7684\u4f4d\u7f6e', icon: '\u4f4d', imageSrc: HOME_LOCATION_ACTION_ICON, gradient: 'linear-gradient(135deg, #EF4444, #F97316)', page: '/pages/Home/MyLocation/MyLocation', legacy: 'home/getlocation.html' },
    { key: 'directory', label: '\u901a\u8baf\u7c3f', icon: '\u7c3f', imageSrc: HOME_DIRECTORY_ICON, gradient: 'linear-gradient(135deg, #8B5CF6, #A78BFA)', page: DIRECTORY_PAGE, legacy: 'home/Directories.html' },
    { key: 'help', label: '\u4f7f\u7528\u5e2e\u52a9', icon: '\u52a9', imageSrc: HOME_HELP_ICON, gradient: 'linear-gradient(135deg, #06B6D4, #22D3EE)', page: HELP_CENTER_PAGE, legacy: 'home/Help.html' },
    { key: 'board', page: '/pages/Other/MessageBoard/MessageBoard', label: '\u7559\u8a00\u677f', icon: '\u677f', imageSrc: HOME_BOARD_ICON, gradient: 'linear-gradient(135deg, #10B981, #34D399)', legacy: 'home/MessageBoard.html' },
    { key: 'office', label: '\u529e\u4e8b\u5904', icon: '\u529e', imageSrc: HOME_OFFICE_ICON, gradient: 'linear-gradient(135deg, #F97316, #FB923C)', page: OFFICE_LOCATIONS_PAGE, legacy: 'home/DiligentiaOfficeAddress.html' },
    { key: 'profile', label: '\u6211\u7684\u4fe1\u606f', icon: '\u6211', imageSrc: HOME_PROFILE_ICON, gradient: 'linear-gradient(135deg, #6366F1, #818CF8)', page: '/pages/Profile/PersonalInfo/PersonalInfo', legacy: 'home/PersonalInfo.html' }
  ];
}

function buildModuleGroups() {
  return [
    {
      drawerKey: 'apply',
      icon: PH.tray,
      anchorId: 'drawer-section-apply',
      title: '\u53d7\u7406\u7533\u8bf7',
      note: '\u7ef4\u4fee\u3001\u975e\u7ef4\u4fee\u3001\u8ba1\u5212\u4e0e\u90e8\u54c1',
      accent: '#0891B2',
      gradientFrom: '#0891B2',
      gradientTo: '#22D3EE',
      bodyTint: 'rgba(8,145,178,0.18)',
      cardTint: 'rgba(8,145,178,0.7)',
      shadowTint: 'rgba(8,145,178,0.4)',
      items: [
        { key: 'dispatchApply', label: '\u7ef4\u4fee\u53d7\u7406', icon: PH.wrench, page: '/pages/Apply/DispatchApply/DispatchApply', legacy: 'apply/DispatchApply.html', badge: '01' },
        { key: 'noServiceApply', label: '\u65b0\u975e\u7ef4\u4fee', icon: PH.file_plus, page: '/pages/Apply/NoServiceApply/NoServiceApply', legacy: 'apply/NoServiceApply.html' },
        { key: 'visitPlanApply', label: '\u65b0\u8ba1\u5212', icon: PH.calendar_plus, page: '/pages/Apply/VisitPlanApply/VisitPlanApply', legacy: 'apply/VisitPlanApply.html' },
        { key: 'partsApply', label: '\u7533\u8bf7\u90e8\u54c1', icon: PH.package, page: '/pages/Apply/PartsApply/PartsApply', legacy: 'apply/PartsApply.html', badge: '03' }
      ]
    },
    {
      drawerKey: 'audit',
      icon: PH.seal_check,
      anchorId: 'drawer-section-audit',
      title: '\u5ba1\u6838\u786e\u8ba4',
      note: '\u5728\u7ebf\u53d7\u7406\u3001\u6d3e\u5de5\u3001\u8d39\u7528\u4e0e\u5408\u540c\u5ba1\u6279',
      accent: '#3B82F6',
      gradientFrom: '#3B82F6',
      gradientTo: '#60A5FA',
      bodyTint: 'rgba(59,130,246,0.18)',
      cardTint: 'rgba(59,130,246,0.7)',
      shadowTint: 'rgba(59,130,246,0.4)',
      items: [
        { key: 'onlineSupport', label: '\u5728\u7ebf\u53d7\u4ed8', icon: PH.stethoscope, page: ONLINE_SUPPORT_LIST_PAGE, legacy: 'audit/OnlineSupport.html', badge: '05' },
        { key: 'managerDispatch', label: '\u7ef4\u4fee\u6d3e\u5de5', icon: PH.user_gear, page: MANAGER_DISPATCH_PAGE, legacy: 'audit/BUManagerDispatch.html', badge: '08' },
        { key: 'noServiceAudit', label: '\u975e\u7ef4\u4fee\u786e\u8ba4', icon: PH.seal_check, page: NO_SERVICE_AUDIT_PAGE, legacy: 'audit/NoServicetobeAudit.html' },
        { key: 'visitPlanAudit', label: '\u8ba1\u5212\u5ba1\u6838', icon: PH.calendar_check, page: VISIT_PLAN_AUDIT_PAGE, legacy: 'audit/VisitPlantobeAudit.html' },
        { key: 'partsAudit', label: '\u90e8\u54c1\u5ba1\u6838', icon: PH.check_square, page: PARTS_AUDIT_PAGE, legacy: 'audit/PartsApplytobeAudit.html', badge: '02' },
        { key: 'contractAudit', label: '\u5408\u540c\u5ba1\u6838', icon: PH.scales, page: CONTRACT_AUDIT_PAGE, legacy: 'audit/ContracttobeAudit.html' },
        { key: 'chargesAudit', label: '\u8d39\u7528\u786e\u8ba4', icon: PH.receipt, page: CHARGES_AUDIT_PAGE, legacy: 'audit/ChargestobeAudit.html', badge: '04' },
        { key: 'noChargesAudit', label: '\u65e0\u6536\u8d39\u786e\u8ba4', icon: PH.receipt_x, page: NO_CHARGE_AUDIT_PAGE, legacy: 'audit/NoChargestobeAudit.html' },
        { key: 'purchaseAudit', label: '\u91c7\u8d2d\u5ba1\u6279', icon: PH.shopping_cart, page: PURCHASE_AUDIT_PAGE, legacy: 'audit/PurchasetobeAudit.html' },
        { key: 'paymentAudit', label: '\u4ed8\u6b3e\u5ba1\u6279', icon: PH.credit_card, page: PAYMENT_AUDIT_PAGE, legacy: 'audit/PaymenttobeAudit.html' },
        { key: 'leaveAudit', label: '\u4f11\u5047\u5ba1\u6279', icon: PH.calendar_x, page: LEAVE_AUDIT_PAGE, legacy: 'audit/LeaveApplytobeAudit.html' }
      ]
    },
    {
      drawerKey: 'dispatch',
      icon: PH.truck,
      anchorId: 'drawer-section-dispatch',
      title: '\u6d3e\u5de5\u7ba1\u7406',
      note: '\u5728\u7ebf\u6848\u4ef6\u3001\u6d3e\u5de5\u67e5\u8be2\u4e0e\u8bc4\u5206',
      accent: '#F59E0B',
      gradientFrom: '#F59E0B',
      gradientTo: '#FBBF24',
      bodyTint: 'rgba(245,158,11,0.18)',
      cardTint: 'rgba(245,158,11,0.7)',
      shadowTint: 'rgba(245,158,11,0.4)',
      items: [
        { key: 'onlineBrowse', label: '\u5728\u7ebf\u6848\u4ef6', icon: PH.folder_open, page: '/pages/Dispatch/OnlineSupportBrowse/OnlineSupportBrowse', legacy: 'dispatch/OnlineSupportBrowse.html' },
        { key: 'shuKunBrowse', label: '数坤派单', icon: PH.truck, page: '/pages/Dispatch/ShuKunSWOBrowse/ShuKunSWOBrowse', legacy: 'dispatch/ShuKunSWOBrowse.html' },
        { key: 'dispatchBrowse', label: '\u6d3e\u5de5\u67e5\u8be2', icon: PH.magnifying_glass, page: '/pages/Dispatch/DispatchBrowse/DispatchBrowse', legacy: 'dispatch/DispatchBrowse.html', badge: '09' },
        { key: 'maintainBrowse', label: '\u70b9\u68c0\u9879\u76ee', icon: PH.gear_six, page: '/pages/Dispatch/MaintainBrowse/MaintainBrowse', legacy: 'dispatch/MaintainBrowse.html' },
        { key: 'boardBrowse', label: '\u5c0f\u9ed1\u677f', icon: PH.chalkboard, page: PENDING_ARRANGEMENT_PAGE + '?areaScope=responsible', legacy: 'dispatch/BlackBoardBrowse.html', badge: '06' },
        { key: 'reimburseBrowse', label: '\u62a5\u9500\u5355', icon: PH.receipt, page: '/pages/Dispatch/ReimburseBrowse/ReimburseBrowse', legacy: 'dispatch/ReimburseBrowse.html' },
        { key: 'scoreBrowse', label: '\u6d3e\u5de5\u8bc4\u5206', icon: PH.star, page: '/pages/Dispatch/DispatchScoreBrowse/DispatchScoreBrowse', legacy: 'dispatch/DispatchScoreBrowse.html' }
      ]
    },
    {
      drawerKey: 'crm',
      icon: PH.users_three,
      anchorId: 'drawer-section-crm',
      title: 'CRM',
      note: '\u5ba2\u6237\u8ddf\u8fdb\u3001\u8ba1\u5212\u4e0e\u4ef7\u683c\u4fe1\u606f',
      accent: '#8B5CF6',
      gradientFrom: '#8B5CF6',
      gradientTo: '#A78BFA',
      bodyTint: 'rgba(139,92,246,0.18)',
      cardTint: 'rgba(139,92,246,0.7)',
      shadowTint: 'rgba(139,92,246,0.4)',
      items: [
        { key: 'crmBrowse', label: 'CRM', icon: PH.users_three, page: CRM_BROWSE_PAGE, legacy: 'crm/CRMBrowse.html' },
        { key: 'visitPlanBrowse', label: '\u8ba1\u5212', icon: PH.calendar_plus, page: VISIT_PLAN_BROWSE_PAGE, legacy: 'crm/VisitPlanBrowse.html', badge: '03' },
        { key: 'funnelBrowse', label: 'F/P', icon: PH.funnel, page: FUNNEL_BROWSE_PAGE, legacy: 'crm/FunnelBrowse.html' },
        { key: 'uiPriceBrowse', label: '\u8054\u5f71\u4ef7\u683c', icon: PH.tag, page: UI_PRICE_BROWSE_PAGE, legacy: 'crm/UIPriceBrowse.html' },
        { key: 'philipsPriceBrowse', label: 'Philips\u4ef7\u683c', icon: PH.tag, page: PHILIPS_PRICE_BROWSE_PAGE, legacy: 'crm/PhilipsPriceBrowse.html' },
        { key: 'simensPriceBrowse', label: 'SIMENS\u4ef7\u683c', icon: PH.tag, page: SIMENS_PRICE_BROWSE_PAGE, legacy: 'crm/SIMENSPriceBrowse.html' },
      ]
    },
    {
      drawerKey: 'finance',
      icon: PH.bookmarks,
      anchorId: 'drawer-section-finance',
      title: '\u53f0\u8d26\u7ba1\u7406',
      note: '\u5408\u540c\u3001\u6536\u8d39\u5355\u3001\u53d1\u7968\u4e0e\u4ed8\u6b3e',
      accent: '#EF4444',
      gradientFrom: '#EF4444',
      gradientTo: '#F87171',
      bodyTint: 'rgba(239,68,68,0.18)',
      cardTint: 'rgba(239,68,68,0.7)',
      shadowTint: 'rgba(239,68,68,0.4)',
      items: [
        { key: 'contractBrowse', label: '\u5408\u540c', icon: PH.file_text, page: '/pages/FinanceManagement/ContractBrowse/ContractBrowse', legacy: 'finance/ContractBrowse.html' },
        { key: 'chargesBrowse', label: '\u6536\u8d39\u5355', icon: PH.receipt, page: '/pages/FinanceManagement/ChargesBrowse/ChargesBrowse', legacy: 'finance/ChargesBrowse.html' },
        { key: 'receiptBrowse', label: '\u53d1\u7968', icon: PH.receipt_x, page: '/pages/FinanceManagement/ReceiptBrowse/ReceiptBrowse', legacy: 'finance/ReceiptBrowse.html' },
        { key: 'incomeBrowse', label: '\u5230\u6b3e', icon: PH.hand_coins, page: '/pages/FinanceManagement/IncomeBrowse/IncomeBrowse', legacy: 'finance/IncomeBrowse.html' },
        { key: 'claimBrowse', label: '\u9886\u7528', icon: PH.hand_arrow_down, page: '/pages/FinanceManagement/ClaimBrowse/ClaimBrowse', legacy: 'finance/ClaimBrowse.html' },
        { key: 'purchaseBrowse', label: '\u91c7\u8d2d', icon: PH.shopping_cart, page: '/pages/FinanceManagement/PurchaseBrowse/PurchaseBrowse', legacy: 'finance/PurchaseBrowse.html' },
        { key: 'paymentBrowse', label: '\u4ed8\u6b3e', icon: PH.credit_card, page: '/pages/FinanceManagement/PaymentBrowse/PaymentBrowse', legacy: 'finance/PaymentBrowse.html' },
        { key: 'invoiceBrowse', label: '\u6570\u7535\u53d1\u7968', icon: PH.monitor, page: '/pages/FinanceManagement/InvoiceBrowse/InvoiceBrowse', legacy: 'finance/InvoiceBrowse.html' },
      ]
    },
    {
      drawerKey: 'parts',
      icon: PH.package,
      anchorId: 'drawer-section-parts',
      title: '\u90e8\u54c1\u7ba1\u7406',
      note: '\u90e8\u54c1\u3001\u5e93\u5b58\u4e0e\u51fa\u5165\u5e93\u660e\u7ec6',
      accent: '#10B981',
      gradientFrom: '#10B981',
      gradientTo: '#34D399',
      bodyTint: 'rgba(16,185,129,0.18)',
      cardTint: 'rgba(16,185,129,0.7)',
      shadowTint: 'rgba(16,185,129,0.4)',
      items: [
        { key: 'partsBrowse', label: '\u90e8\u54c1\u67e5\u8be2', icon: PH.package, page: '/pages/PartManagement/PartsBrowse/PartsBrowse', legacy: 'part/canonPartsBrowse.html' },
        { key: 'partStockBrowse', label: '\u5e93\u5b58\u67e5\u8be2', icon: PH.warehouse, page: '/pages/PartManagement/PartStockBrowse/PartStockBrowse', legacy: 'part/PartStockBrowse.html' },
        { key: 'stockOutDocs', label: '出库部品', icon: PH.clipboard_text, page: '/pages/PartManagement/PartsDeliverBrowse/PartsDeliverBrowse', legacy: 'part/PartsDeliverBrowse.html' },
        { key: 'stockOutParts', label: '维修部品', icon: PH.list_bullets, page: '/pages/PartManagement/PartsRepairBrowse/PartsRepairBrowse', legacy: 'part/PartsRepairBrowse.html' },
        { key: 'partHandle', page: '/pages/PartManagement/PartsDoaBrowse/PartsDoaBrowse', label: 'DOA部品', icon: PH.wrench, legacy: 'part/Partsindex.html' },
      ]
    },
    {
      drawerKey: 'leaveAttendance',
      icon: PH.calendar_check,
      anchorId: 'drawer-section-leave-attendance',
      title: '\u4f11\u5047\u8003\u52e4',
      note: '\u5de5\u4f5c\u65e5\u5386\u3001\u4f11\u5047\u7533\u8bf7\u4e0e\u6362\u4f11\u67e5\u8be2',
      accent: '#F472B6',
      gradientFrom: '#F472B6',
      gradientTo: '#F9A8D4',
      bodyTint: 'rgba(244,114,182,0.18)',
      cardTint: 'rgba(244,114,182,0.7)',
      shadowTint: 'rgba(244,114,182,0.4)',
      items: [
        { key: 'workCalendar', label: '\u5de5\u4f5c\u65e5\u5386', icon: PH.calendar_blank, page: '/pages/Apply/quickapply/Calendar/Calendar', legacy: 'home/calander.html' },
        { key: 'leaveBrowse', label: '\u4f11\u5047\u67e5\u8be2', icon: PH.calendar_x, page: '/pages/HumanResources/LeaveBrowse/LeaveBrowse', legacy: 'hr/LeaveBrowse.html' },
        { key: 'leaveApplyBrowse', label: '\u4f11\u5047\u7533\u8bf7', icon: PH.airplane_takeoff, page: '/pages/HumanResources/LeaveApplyBrowse/LeaveApplyBrowse', legacy: 'hr/LeaveApplyBrowse.html' },
        { key: 'swapLeaveBrowse', label: '\u6362\u4f11\u67e5\u8be2', icon: PH.arrows_clockwise, page: '/pages/HumanResources/SwapLeaveBrowse/SwapLeaveBrowse', legacy: 'hr/SwapLeaveBrowse.html' }
      ]
    },
    {
      drawerKey: 'document',
      icon: PH.folders,
      anchorId: 'drawer-section-document',
      title: '\u8d44\u6599\u6587\u6863',
      note: '\u624b\u518c\u3001\u7ef4\u4fee\u603b\u7ed3\u4e0e\u6587\u732e\u8d44\u6599',
      accent: '#06B6D4',
      gradientFrom: '#06B6D4',
      gradientTo: '#22D3EE',
      bodyTint: 'rgba(6,182,212,0.18)',
      cardTint: 'rgba(6,182,212,0.7)',
      shadowTint: 'rgba(6,182,212,0.4)',
      items: [
        { key: 'canonxc', label: 'CANON XC', icon: PH.book_bookmark, page: '/pages/Document/CANONXCBrowse/CANONXCBrowse', legacy: 'document/CANONXCBrowse.html' },
        { key: 'manual', label: '\u624b\u518c', icon: PH.book_open, page: '/pages/Document/ManualBrowse/ManualBrowse', legacy: 'document/ManualBrowse.html' },
        { key: 'fsm', label: 'FSM', icon: PH.newspaper, page: '/pages/Document/FSMBrowse/FSMBrowse', legacy: 'document/FSMBrowse.html' },
        { key: 'report', label: '\u7ef4\u4fee\u62a5\u544a', icon: PH.file_text, page: '/pages/Document/ReportBrowse/ReportBrowse', legacy: 'document/ReportBrowse.html' },
        { key: 'mx16', label: 'MX-16', icon: PH.books, page: '/pages/Document/Mx16Browse/Mx16Browse', legacy: 'document/Mx16Browse.html' },
        { key: 'accessCode', label: 'AccessCT', icon: PH.key, page: '/pages/Document/AccessCTBrowse/AccessCTBrowse', legacy: 'document/AccessCodeBrowse.html' },
        { key: 'hologic', label: 'HOLOGIC', icon: PH.warning, page: '/pages/Document/HologicErrorBrowse/HologicErrorBrowse', legacy: 'document/HologicErrorBrowse.html' },
        { key: 'companyDocument', label: '\u516c\u53f8\u6587\u732e', icon: PH.archive, page: '/pages/Document/CompanyDocumentBrowse/CompanyDocumentBrowse', legacy: 'document/DocumentBrowse.html' },
      ]
    },
    {
      drawerKey: 'other',
      icon: PH.list_dashes,
      anchorId: 'drawer-section-other',
      title: '\u5176\u4ed6',
      note: '\u7cfb\u7edf\u67e5\u8be2\u3001\u516c\u544a\u901a\u77e5\u4e0e\u8f85\u52a9\u5165\u53e3',
      accent: '#6366F1',
      gradientFrom: '#6366F1',
      gradientTo: '#818CF8',
      bodyTint: 'rgba(99,102,241,0.18)',
      cardTint: 'rgba(99,102,241,0.7)',
      shadowTint: 'rgba(99,102,241,0.4)',
      items: [
        { key: 'wechatVerify', page: '/pages/Other/WechatVerify/WechatVerify', label: '\u5fae\u4fe1\u8ba4\u8bc1', icon: PH.shield_check, legacy: 'other/WechatVerify.html' },
        { key: 'userBrowse', page: '/pages/Other/UserBrowse/UserBrowse', label: '\u7528\u6237\u67e5\u8be2', icon: PH.users, legacy: 'other/UserBrowse.html' },
        { key: 'deviceBrowse', page: '/pages/Other/DeviceBrowse/DeviceBrowse', label: '\u8bbe\u5907\u67e5\u8be2', icon: PH.desktop_tower, legacy: 'other/DeviceBrowse.html' },
        { key: 'supplierBrowse', page: '/pages/Other/CompanyBrowse/CompanyBrowse', label: '\u4f9b\u5e94\u4ee3\u7406\u5546', icon: PH.storefront, legacy: 'other/CompanyBrowse.html' },
        { key: 'productBrowse', page: '/pages/Other/ProductBrowse/ProductBrowse', label: '\u4ea7\u54c1\u67e5\u8be2', icon: PH.shopping_bag_open, legacy: 'other/CompanyBrowse.html' },
        { key: 'announcement', label: '\u516c\u544a\u901a\u77e5', icon: PH.megaphone, page: ANNOUNCEMENT_PAGE, legacy: 'home/Announcement.html' },
        { key: 'helpCenter', label: '\u4f7f\u7528\u5e2e\u52a9', icon: PH.question, page: HELP_CENTER_PAGE, legacy: 'home/Help.html' },
        { key: 'messageBook', page: '/pages/Other/MessageBoard/MessageBoard', label: '\u7559\u8a00\u672c', icon: PH.notebook, legacy: 'home/MessageBoard.html' }
      ]
    }
  ];
}

function readUserProfile() {
  const profileSummary = profileCache.getProfileSummary();
  const globalUserInfo = app && app.globalData ? app.globalData.userInfo || {} : {};
  const name = profileSummary.nickName || '\u8bf7\u8bbe\u7f6e\u6635\u79f0';
  const area = profileSummary.department || profileSummary.myArea || '\u6240\u5c5e\u90e8\u95e8';
  const role = profileSummary.role || '\u7ef4\u4fee\u5de5\u7a0b\u5e08';
  const drawerCountry = normalizeDrawerCountry(profileSummary.country || globalUserInfo.country);
  const drawerScope = normalizeDrawerScope(profileSummary.drawerScope);
  return {
    name,
    area,
    role,
    drawerMetaText: `${drawerCountry}\uFF0C${drawerScope}`,
    avatarUrl: normalizeAvatarUrl(profileSummary.avatarUrl || profileSummary.photoFile) || DEFAULT_AVATAR
  };
}

function applyPendingCardData(cards, pendingData = {}) {
  return cards.map((card) => ({
    ...card,
    value: formatMetricValue(pendingData[card.key])
  }));
}

// 对齐旧 index.html GetdaibanCount 弹窗顺序：部品(4)→合同(5)→休假(10)→采购(7)→付款(8)→未关闭派工(6)→未结束计划(9)
function buildMyPendingDialogItems(moduleCounts = {}) {
  return [
    {
      key: 'partsAuditMine',
      title: '\u90e8\u54c1\u5ba1\u6279',
      note: '\u6709\u90e8\u54c1\u7533\u8bf7\u9700\u8981\u4f60\u5ba1\u6279',
      icon: PH.check_square,
      count: toSafeNumber(moduleCounts.partsAuditMine),
      page: PARTS_AUDIT_PAGE,
      legacy: 'audit/PartsApplytobeAudit.html'
    },
    {
      key: 'contractAuditMine',
      title: '\u5408\u540c\u5ba1\u6279',
      note: '\u6709\u5408\u540c\u9700\u8981\u4f60\u5ba1\u6279',
      icon: PH.scales,
      count: toSafeNumber(moduleCounts.contractAuditMine),
      page: CONTRACT_AUDIT_PAGE
    },
    {
      key: 'leaveAuditMine',
      title: '\u4f11\u5047\u5ba1\u6279',
      note: '\u6709\u4f11\u5047\u9700\u8981\u4f60\u5ba1\u6279',
      icon: PH.calendar_x,
      count: toSafeNumber(moduleCounts.leaveAuditMine),
      page: LEAVE_AUDIT_PAGE,
      legacy: 'audit/LeaveApplytobeAudit.html'
    },
    {
      key: 'purchaseAuditMine',
      title: '\u91c7\u8d2d\u5ba1\u6279',
      note: '\u6709\u91c7\u8d2d\u7533\u8bf7\u9700\u8981\u4f60\u5ba1\u6279',
      icon: PH.shopping_cart,
      count: toSafeNumber(moduleCounts.purchaseAuditMine),
      page: PURCHASE_AUDIT_PAGE
    },
    {
      key: 'paymentAuditMine',
      title: '\u4ed8\u6b3e\u5ba1\u6279',
      note: '\u6709\u4ed8\u6b3e\u7533\u8bf7\u9700\u8981\u4f60\u5ba1\u6279',
      icon: PH.credit_card,
      count: toSafeNumber(moduleCounts.paymentAuditMine),
      page: PAYMENT_AUDIT_PAGE
    },
    {
      key: 'noCloseDispatchMine',
      title: '\u672c\u4eba\u672a\u5173\u95ed\u6d3e\u5de5',
      note: '\u70b9\u51fb\u67e5\u770b\u672c\u4eba\u5f53\u524d\u672a\u5173\u95ed\u7684\u6d3e\u5de5',
      icon: PH.truck,
      count: toSafeNumber(moduleCounts.noCloseDispatchMine),
      page: DISPATCH_BROWSE_PAGE
    },
    {
      key: 'visitPlanUnfinishedMine',
      title: '\u672a\u7ed3\u675f\u8ba1\u5212',
      note: '\u672c\u4eba\u4ecd\u6709\u672a\u7ed3\u675f\u7684\u8ba1\u5212',
      icon: PH.calendar_plus,
      count: toSafeNumber(moduleCounts.visitPlanUnfinishedMine),
      page: VISIT_PLAN_BROWSE_PAGE,
      legacy: 'crm/VisitPlanBrowse.html'
    }
  ]
    .filter((item) => item.count > 0)
    .map((item, index) => ({
      ...item,
      motionDelay: 110 + index * 45
    }));
}

function getMyPendingTotal(moduleCounts = {}) {
  return sumPositiveValues(
    moduleCounts.partsAuditMine,
    moduleCounts.contractAuditMine,
    moduleCounts.leaveAuditMine,
    moduleCounts.purchaseAuditMine,
    moduleCounts.paymentAuditMine,
    moduleCounts.noCloseDispatchMine,
    moduleCounts.visitPlanUnfinishedMine
  );
}

function resolveModuleBadgeValues(entryKey, moduleCounts = {}, pendingData = {}) {
  switch (entryKey) {
    case 'onlineSupport':
      return { rightValue: toSafeNumber(pendingData.online), leftValue: 0 };
    case 'managerDispatch':
      return { rightValue: toSafeNumber(moduleCounts.dispatchPending), leftValue: 0 };
    case 'noServiceAudit':
      return { rightValue: toSafeNumber(moduleCounts.noServicePending), leftValue: 0 };
    case 'visitPlanAudit':
      return { rightValue: toSafeNumber(moduleCounts.visitPlanPending), leftValue: 0 };
    case 'partsAudit':
      return {
        rightValue: toSafeNumber(moduleCounts.partsPending),
        leftValue: toSafeNumber(moduleCounts.partsAuditMine)
      };
    case 'contractAudit':
      return {
        rightValue: toSafeNumber(moduleCounts.contractPending),
        leftValue: toSafeNumber(moduleCounts.contractAuditMine)
      };
    case 'chargesAudit':
      return {
        rightValue: toSafeNumber(moduleCounts.chargesAreaPending),
        leftValue: toSafeNumber(moduleCounts.chargesFinancePending)
      };
    case 'noChargesAudit':
      return { rightValue: toSafeNumber(moduleCounts.noChargesPending), leftValue: 0 };
    case 'purchaseAudit':
      return {
        rightValue: toSafeNumber(moduleCounts.purchasePending),
        leftValue: toSafeNumber(moduleCounts.purchaseAuditMine)
      };
    case 'paymentAudit':
      return {
        rightValue: toSafeNumber(moduleCounts.paymentPending),
        leftValue: toSafeNumber(moduleCounts.paymentAuditMine)
      };
    case 'leaveAudit':
      // 旧 index.html 休假申请磁贴：右上 LeaveCount=GetdaibanCount Array[10]（本人待审，auditor LIKE name），
      // 左上 LeaveCountTotal=GetnoFinishCount Array[13]（范围内待审批总量：GM 全部 / M,AS 本区域 / 其他 本人相关）
      return {
        rightValue: toSafeNumber(moduleCounts.leaveAuditMine),
        leftValue: toSafeNumber(moduleCounts.leavePending)
      };
    case 'dispatchBrowse':
      return {
        rightValue: toSafeNumber(moduleCounts.noCloseDispatch),
        leftValue: toSafeNumber(moduleCounts.noCloseDispatchMine)
      };
    case 'boardBrowse':
      return { rightValue: toSafeNumber(pendingData.arrange), leftValue: 0 };
    case 'visitPlanBrowse':
      return {
        rightValue: toSafeNumber(moduleCounts.visitPlanUnfinished),
        leftValue: toSafeNumber(moduleCounts.visitPlanUnfinishedMine)
      };
    case 'announcement':
      return { rightValue: toSafeNumber(moduleCounts.announcementUnread), leftValue: 0 };
    default:
      return { rightValue: 0, leftValue: 0 };
  }
}

function resolveQuickActionBadgeValue(actionKey, moduleCounts = {}) {
  switch (actionKey) {
    case 'myPending':
      return getMyPendingTotal(moduleCounts);
    default:
      return 0;
  }
}

function applyQuickActionData(actions, moduleCounts = {}) {
  return actions.map((action) => ({
    ...action,
    badge: formatBadgeValue(resolveQuickActionBadgeValue(action.key, moduleCounts))
  }));
}

function applyModuleBadgeData(groups, moduleCounts = {}, pendingData = {}) {
  return groups.map((group) => ({
    ...group,
    items: group.items.map((entry) => {
      const badgeValues = resolveModuleBadgeValues(entry.key, moduleCounts, pendingData);
      return {
        ...entry,
        rightBadge: formatBadgeValue(badgeValues.rightValue),
        leftBadge: formatBadgeValue(badgeValues.leftValue)
      };
    })
  }));
}

const PENDING_CARD_TEMPLATES = buildPendingCards();
const PENDING_CARDS = applyPendingCardData(PENDING_CARD_TEMPLATES);
const QUICK_ACTION_TEMPLATES = buildQuickActions();
const QUICK_ACTIONS = applyQuickActionData(QUICK_ACTION_TEMPLATES);
const MODULE_GROUP_TEMPLATES = buildModuleGroups();
const MODULE_GROUPS = applyModuleBadgeData(MODULE_GROUP_TEMPLATES);
const HERO_STATS = buildHeroStats(PENDING_CARDS);
const DRAWER_MENU_ITEMS = [
  { key: 'home', label: 'Home', symbol: PH.house, anchorId: 'drawer-anchor-home' },
  { key: 'apply', label: '\u53d7\u4ed8\u7533\u8bf7', symbol: PH.tray, anchorId: 'drawer-section-apply' },
  { key: 'audit', label: '\u5ba1\u6838\u786e\u8ba4', symbol: PH.seal_check, anchorId: 'drawer-section-audit' },
  { key: 'dispatch', label: '\u6d3e\u5de5\u7ba1\u7406', symbol: PH.truck, anchorId: 'drawer-section-dispatch' },
  { key: 'crm', label: 'CRM', symbol: PH.users_three, anchorId: 'drawer-section-crm' },
  { key: 'finance', label: '\u53f0\u8d26\u7ba1\u7406', symbol: PH.bookmarks, anchorId: 'drawer-section-finance' },
  { key: 'parts', label: '\u90e8\u54c1\u7ba1\u7406', symbol: PH.package, anchorId: 'drawer-section-parts' },
  { key: 'leaveAttendance', label: '\u4f11\u5047\u8003\u52e4', symbol: PH.calendar_check, anchorId: 'drawer-section-leave-attendance' },
  { key: 'document', label: '\u8d44\u6599\u6587\u6863', symbol: PH.folders, anchorId: 'drawer-section-document' },
  { key: 'other', label: '\u5176\u4ed6', symbol: PH.list_dashes, anchorId: 'drawer-section-other' }
];
const DRAWER_ACTIVE_TOP_OFFSET = 156;
// 与 WXSS 中遮罩淡出、卡片滑出的过渡时长一致：动画走完才卸载，不截断淡出
const DRAWER_CLOSE_DURATION = 320;
// 按需挂载后等渲染落定再切到打开态，保证滑入过渡有起点（同 BlackboardPending）
const DRAWER_ENTER_DELAY_MS = 24;
const DRAWER_SCROLL_DURATION = 320;
// 退出确认弹窗与本人待办弹窗共用同一套“先挂载、再打开”的入场节奏
const LOGOUT_DIALOG_ENTER_DELAY_MS = 24;
const LOGOUT_DIALOG_CLOSE_DURATION = 260;

Page({
  behaviors: [overlayBackIntercept],

  data: {
    navBarTitle: HOME_NAV_TITLE,
    weatherSnapshot: null,
    weatherDisplayed: null,
    weatherPresentation: { holdTime: null, restore: false },
    weatherLoading: true,
    weatherFallbackStyle: buildFallbackStyle(null),
    weatherPixelRatio: 1,
    weatherVisible: false,
    weatherActive: false,
    weatherHeight: 300,
    weatherSurface: null,
    weatherNavOpacity: 0,
    topNavShellStyle: '',
    topNavRowStyle: '',
    topNavSideStyle: '',
    topNavTitleWrapStyle: '',
    topNavPlaceholderStyle: '',
    drawerPanelStyle: '',
    greetText: '',
    todayDateLabel: '',
    todayWeekLabel: '',
    lastUpdatedText: '',
    timeSecondsText: '',
    weatherTime: 0,
    isEntered: false,
    authState: 'checking',
    authMessage: '',
    // 服务器确认身份后只挂载一次；检测期间由稳定底壳承接。
    isContentMounted: false,
    user: { name: '请设置昵称', area: '所属部门', role: '', drawerMetaText: '', avatarUrl: DEFAULT_AVATAR },
    techSupportLabel: '',
    heroStats: HERO_STATS,
    pendingCards: PENDING_CARDS,
    quickActions: QUICK_ACTIONS,
    moduleGroups: MODULE_GROUPS,
    drawerMenuItems: DRAWER_MENU_ITEMS,
    drawerToggleStyle: '',
    drawerToggleActive: false,
    drawerVisible: false,
    drawerEntered: false,
    drawerActiveKey: 'home',
    locationDialogVisible: false,
    locationDialogTitle: '',
    locationDialogMessage: '',
    locationDialogKind: '',
    locationDialogRetrySource: '',
    pendingDialogVisible: false,
    pendingDialogEntered: false,
    pendingDialogItems: [],
    pendingDialogTotal: '00',
    logoutDialogVisible: false,
    logoutDialogEntered: false,
    currentPending: 0,
    pendingBlobStyle: getPendingBlobStyle(0)
  },
```

### E · 首次mount与nextTick入场

证据：`Senparc.Weixin.WxOpen.AppDemo/pages/Home/Home.js:1123–1147`；原文件SHA256=`d6afb18fad76d8f2a2ada15f6f03a560e44f5d027ff6a5feb0367e6a65e46895`。

```javascript
  restartEnterAnimation() {
    if (this._disposed || !this._homeInitialized || this._enteredOnce || this._enterQueued) return;
    this.closeDrawer({ immediate: true });
    const afterMount = () => {
      if (!this._homeReady || !this._homePageVisible || this._disposed) return;
      this._enterQueued = true;
      // 挂载回调后再交给下一次渲染提交，不依赖设备负载相关的 20/40ms 猜测。
      wx.nextTick(() => {
        this._enterQueued = false;
        if (this._disposed || !this._homePageVisible || this._enteredOnce) return;
        this._enteredOnce = true;
        this.setData({ isEntered: true }, () => {
          if (this._homeWeather) this._homeWeather.settle();
        });
        this.queueDrawerSectionMetrics();
      });
    };
    if (!this.data.isContentMounted) {
      this._enterQueued = true;
      this.setData({ isContentMounted: true }, () => {
        this._enterQueued = false;
        afterMount();
      });
    } else afterMount();
  },
```

### E · 滚动resize天气事件与时钟

证据：`Senparc.Weixin.WxOpen.AppDemo/pages/Home/Home.js:1195–1246`；原文件SHA256=`d6afb18fad76d8f2a2ada15f6f03a560e44f5d027ff6a5feb0367e6a65e46895`。

```javascript
  onPageScroll(e) {
    this.syncActiveDrawerMenu(e && typeof e.scrollTop === 'number' ? e.scrollTop : 0);
    if (this._homeWeather) this._homeWeather.scroll(e && e.scrollTop);
  },

  onResize() {
    this.syncHomeNavLayout();
    if (this._homeWeather) this._homeWeather.measure();
  },

  onWeatherAvailability(event) {
    if (this._homeWeather) this._homeWeather.availability(event);
  },

  onWeatherTransition(event) {
    if (this._homeWeather) this._homeWeather.transition(event);
  },

  openWeatherSource() {
    if (this._homeWeather) this._homeWeather.source();
  },

  startClockTicker() {
    this.stopClockTicker();
    this._clockTicker = setInterval(() => {
      this.syncTimeCard();
    }, 1000);
  },

  stopClockTicker() {
    if (this._clockTicker) {
      clearInterval(this._clockTicker);
      this._clockTicker = null;
    }
  },

  syncTimeCard() {
    // 每秒触发，只下发有变化的字段（通常只有秒数），减少常驻 setData
    const next = buildTimeCardState(new Date());
    const changed = {};
    Object.keys(next).forEach((key) => {
      if (next[key] !== this.data[key]) changed[key] = next[key];
    });
    if (Object.keys(changed).length > 0) this.setData(changed);
  },

  syncPageData() {
    this.setData({
      user: readUserProfile(),
      ...buildTimeCardState(new Date())
    });
  },
```

### E · 头像错误与稳定回退

证据：`Senparc.Weixin.WxOpen.AppDemo/pages/Home/Home.js:1248–1295`；原文件SHA256=`d6afb18fad76d8f2a2ada15f6f03a560e44f5d027ff6a5feb0367e6a65e46895`。

```javascript
  onHomeAvatarLoad() {
    const avatarUrl = normalizeAvatarUrl(this.data.user?.avatarUrl) || DEFAULT_AVATAR;
    const avatarKey = normalizeAvatarKey(avatarUrl);
    if (avatarKey) {
      delete this._failedAvatarUrls?.[avatarKey];
    }
    this._lastStableAvatarUrl = avatarUrl;
  },

  onHomeAvatarError() {
    const currentAvatarUrl = normalizeAvatarUrl(this.data.user?.avatarUrl);
    const currentAvatarKey = normalizeAvatarKey(currentAvatarUrl);

    if (!currentAvatarKey) {
      return;
    }

    if (!this._failedAvatarUrls) {
      this._failedAvatarUrls = {};
    }

    if (this._failedAvatarUrls[currentAvatarKey]) {
      return;
    }

    this._failedAvatarUrls[currentAvatarKey] = true;

    const lastStableAvatarUrl = normalizeAvatarUrl(this._lastStableAvatarUrl);
    const fallbackAvatarUrl = lastStableAvatarUrl && normalizeAvatarKey(lastStableAvatarUrl) !== currentAvatarKey
      ? lastStableAvatarUrl
      : DEFAULT_AVATAR;
    const serverUserInfo = profileCache.getServerUserInfo();

    if (normalizeAvatarKey(serverUserInfo.avatarUrl) === currentAvatarKey) {
      updateServerUserInfo({ avatarUrl: fallbackAvatarUrl === DEFAULT_AVATAR ? '' : fallbackAvatarUrl });
    }

    profileCache.markProfileDirty('avatar_load_failed');

    this.setData({
      user: {
        ...this.data.user,
        avatarUrl: fallbackAvatarUrl
      }
    });

    this.syncHomeProfileAvatar();
  },
```

### E · 轮播索引更新

证据：`Senparc.Weixin.WxOpen.AppDemo/pages/Home/Home.js:1347–1353`；原文件SHA256=`d6afb18fad76d8f2a2ada15f6f03a560e44f5d027ff6a5feb0367e6a65e46895`。

```javascript
  onPendingChange(e) {
    const current = e.detail.current || 0;
    this.setData({
      currentPending: current,
      pendingBlobStyle: getPendingBlobStyle(current)
    });
  },
```

### E · 目录量测阈值与侧栏及退出弹窗运动

证据：`Senparc.Weixin.WxOpen.AppDemo/pages/Home/Home.js:1435–1726`；原文件SHA256=`d6afb18fad76d8f2a2ada15f6f03a560e44f5d027ff6a5feb0367e6a65e46895`。

```javascript
  queueDrawerSectionMetrics(delay = 90) {
    if (this._drawerMetricsTimer) {
      clearTimeout(this._drawerMetricsTimer);
      this._drawerMetricsTimer = null;
    }

    this._drawerMetricsTimer = setTimeout(() => {
      this._drawerMetricsTimer = null;
      this.syncDrawerSectionMetrics();
    }, delay);
  },

  syncDrawerSectionMetrics(callback) {
    if (!this.data.isContentMounted) {
      if (typeof callback === 'function') {
        callback(this._drawerSectionTops || { home: 0 });
      }
      return;
    }

    const query = wx.createSelectorQuery();
    DRAWER_MENU_ITEMS.forEach((item) => {
      query.select(`#${item.anchorId}`).boundingClientRect();
    });
    query.selectViewport().scrollOffset();

    query.exec((result) => {
      if (!result || !result.length) {
        if (typeof callback === 'function') {
          callback(this._drawerSectionTops || { home: 0 });
        }
        return;
      }

      const scrollInfo = result[result.length - 1] || {};
      const scrollTop = typeof scrollInfo.scrollTop === 'number' ? scrollInfo.scrollTop : 0;
      const sectionTops = { home: 0 };

      DRAWER_MENU_ITEMS.forEach((item, index) => {
        const rect = result[index];
        if (rect && typeof rect.top === 'number') {
          sectionTops[item.key] = rect.top + scrollTop;
        }
      });

      this._drawerSectionTops = sectionTops;
      this.syncActiveDrawerMenu(scrollTop);

      if (typeof callback === 'function') {
        callback(sectionTops);
      }
    });
  },

  syncActiveDrawerMenu(scrollTop = 0) {
    const sectionTops = this._drawerSectionTops || { home: 0 };
    const navBarHeight = this._homeNavBarHeight || 0;
    const threshold = scrollTop + Math.max(DRAWER_ACTIVE_TOP_OFFSET, navBarHeight + 72);
    let activeKey = 'home';

    DRAWER_MENU_ITEMS.forEach((item) => {
      const top = sectionTops[item.key];
      if (typeof top === 'number' && threshold >= top) {
        activeKey = item.key;
      }
    });

    if (activeKey !== this.data.drawerActiveKey) {
      this.setData({ drawerActiveKey: activeKey });
    }
  },

  syncHomeNavLayout() {
    const navLayout = getHomeNavLayout();
    this._homeNavBarHeight = navLayout.navBarHeight || 0;

    const nextData = {};
    const layoutKeys = [
      'weatherPixelRatio',
      'topNavShellStyle',
      'topNavRowStyle',
      'topNavSideStyle',
      'topNavTitleWrapStyle',
      'topNavPlaceholderStyle',
      'drawerToggleStyle',
      'drawerPanelStyle'
    ];

    layoutKeys.forEach((key) => {
      if (navLayout[key] !== this.data[key]) {
        nextData[key] = navLayout[key];
      }
    });

    if (Object.keys(nextData).length > 0) {
      this.setData(nextData);
    }
  },

  toggleDrawer() {
    if (!this._homeInitialized || this.data.authState !== 'authenticated') return;
    if (this.data.drawerToggleActive) {
      this.closeDrawer();
      return;
    }
    this.openDrawer();
  },

  openDrawer() {
    if (this._drawerCloseTimer) {
      clearTimeout(this._drawerCloseTimer);
      this._drawerCloseTimer = null;
    }
    if (this._drawerEnterTimer) {
      clearTimeout(this._drawerEnterTimer);
      this._drawerEnterTimer = null;
    }

    if (this.data.drawerVisible) {
      if (this.data.drawerEntered) {
        return;
      }
      // 抽屉仍挂载（收起动画中途再次点开）：一次 setData 切回打开态；
      // 首次挂载的渲染回调还没到时只恢复开关状态，入场仍交给挂载回调，保证滑入有起点
      this.setData(this._drawerMountPending
        ? { drawerToggleActive: true }
        : { drawerToggleActive: true, drawerEntered: true });
      return;
    }

    // 按需挂载：先以隐藏态挂载，渲染完成（setData 回调）后再切到打开态，保证过渡有起点
    const openSeq = this._drawerOpenSeq = (this._drawerOpenSeq || 0) + 1;
    this._drawerMountPending = true;
    this.queueDrawerSectionMetrics(30);
    this.setData({
      drawerToggleActive: true,
      drawerVisible: true,
      drawerEntered: false
    }, () => {
      // 更早一次打开的迟到回调不再处理
      if (openSeq !== this._drawerOpenSeq) return;
      this._drawerMountPending = false;
      // 挂载期间已被关闭（关闭计时中或已收起）则不再打开
      if (this._disposed || this._drawerCloseTimer || !this.data.drawerVisible || !this.data.drawerToggleActive) return;
      if (this._drawerEnterTimer) clearTimeout(this._drawerEnterTimer);
      this._drawerEnterTimer = setTimeout(() => {
        this._drawerEnterTimer = null;
        this.setData({ drawerEntered: true });
      }, DRAWER_ENTER_DELAY_MS);
    });
  },

  // onUnlocked：关闭的 setData 渲染完成（页面滚动锁已随 drawerToggleActive 解除）后回调，供需要滚动页面的调用方使用
  closeDrawer(options = {}) {
    const { immediate = false, onUnlocked } = options;
    const afterUnlock = typeof onUnlocked === 'function' ? onUnlocked : undefined;

    // 收起动画已在进行：重复点遮罩/标题或系统返回不再重新计时，避免已看不见的遮罩多拦截一段时间
    if (!immediate && this._drawerCloseTimer && !this.data.drawerToggleActive) {
      if (afterUnlock) afterUnlock();
      return;
    }

    if (this._drawerEnterTimer) {
      clearTimeout(this._drawerEnterTimer);
      this._drawerEnterTimer = null;
    }
    if (this._drawerCloseTimer) {
      clearTimeout(this._drawerCloseTimer);
      this._drawerCloseTimer = null;
    }

    if (!this.data.drawerVisible && !this.data.drawerEntered && !this.data.drawerToggleActive) {
      if (afterUnlock) afterUnlock();
      return;
    }

    if (immediate) {
      this.setData({
        drawerToggleActive: false,
        drawerVisible: false,
        drawerEntered: false
      }, afterUnlock);
      return;
    }

    this.setData({
      drawerToggleActive: false,
      drawerEntered: false
    }, afterUnlock);
    if (!this.data.drawerVisible) {
      return;
    }
    this._drawerCloseTimer = setTimeout(() => {
      this._drawerCloseTimer = null;
      this.setData({ drawerVisible: false });
    }, DRAWER_CLOSE_DURATION);
  },

  handleDrawerMenuTap(e) {
    const { key } = e.currentTarget.dataset;
    if (!key) {
      return;
    }

    this.setData({ drawerActiveKey: key });
    // 等关闭的 setData 渲染完成、滚动锁撤掉后再滚到对应分组，滚动与卡片收起仍同时进行
    this.closeDrawer({ onUnlocked: () => this.scrollToDrawerSection(key) });
  },

  scrollToDrawerSection(sectionKey) {
    const targetTop = this._drawerSectionTops ? this._drawerSectionTops[sectionKey] : null;
    const navBarHeight = this._homeNavBarHeight || 0;

    if (typeof targetTop === 'number') {
      wx.pageScrollTo({
        scrollTop: Math.max(0, targetTop - navBarHeight - 12),
        duration: DRAWER_SCROLL_DURATION
      });
      return;
    }

    this.syncDrawerSectionMetrics((sectionTops) => {
      const nextTop = sectionTops ? sectionTops[sectionKey] : null;
      if (typeof nextTop === 'number') {
        wx.pageScrollTo({
          scrollTop: Math.max(0, nextTop - navBarHeight - 12),
          duration: DRAWER_SCROLL_DURATION
        });
      }
    });
  },

  // 退出登录：抽屉底部入口只负责确认，会话清理与跳转统一由 confirmLogout 执行
  openLogoutDialog() {
    if (!this._homePageVisible || this.data.logoutDialogVisible) {
      return;
    }

    if (this._logoutDialogEnterTimer) {
      clearTimeout(this._logoutDialogEnterTimer);
      this._logoutDialogEnterTimer = null;
    }
    if (this._logoutDialogCloseTimer) {
      clearTimeout(this._logoutDialogCloseTimer);
      this._logoutDialogCloseTimer = null;
    }

    const animationId = (this._logoutDialogAnimationId || 0) + 1;
    this._logoutDialogAnimationId = animationId;
    this.setData({ logoutDialogVisible: true, logoutDialogEntered: false }, () => {
      // wx:if 的隐藏初始态渲染完成后再切打开态，保证缩放淡入有起点（同本人待办弹窗）
      if (animationId !== this._logoutDialogAnimationId || !this._homePageVisible) {
        return;
      }
      this._logoutDialogEnterTimer = setTimeout(() => {
        this._logoutDialogEnterTimer = null;
        if (animationId !== this._logoutDialogAnimationId || !this._homePageVisible) {
          return;
        }
        this.setData({ logoutDialogEntered: true });
      }, LOGOUT_DIALOG_ENTER_DELAY_MS);
    });
  },

  closeLogoutDialog(options = {}) {
    if (!this.data.logoutDialogVisible) {
      return;
    }

    // 关闭后让尚未返回的挂载回调失效，快速重开时不串入上一轮动画
    this._logoutDialogAnimationId = (this._logoutDialogAnimationId || 0) + 1;
    if (this._logoutDialogEnterTimer) {
      clearTimeout(this._logoutDialogEnterTimer);
      this._logoutDialogEnterTimer = null;
    }
    if (this._logoutDialogCloseTimer) {
      clearTimeout(this._logoutDialogCloseTimer);
      this._logoutDialogCloseTimer = null;
    }

    if (options.immediate) {
      this.setData({ logoutDialogVisible: false, logoutDialogEntered: false });
      return;
    }

    this.setData({ logoutDialogEntered: false });
    this._logoutDialogCloseTimer = setTimeout(() => {
      this._logoutDialogCloseTimer = null;
      this.setData({ logoutDialogVisible: false });
    }, LOGOUT_DIALOG_CLOSE_DURATION);
  },
```

### E · 本人待办自动门开关条目入场延迟导航

证据：`Senparc.Weixin.WxOpen.AppDemo/pages/Home/Home.js:1748–1875`；原文件SHA256=`d6afb18fad76d8f2a2ada15f6f03a560e44f5d027ff6a5feb0367e6a65e46895`。

```javascript
  queueInitialPendingDialog() {
    // 数据与页面就绪的先后顺序不固定，两个入口共同检查，且只安排一次。
    if (!this._homePageVisible || !this._pendingDialogReadyAt || !this._dashboardData ||
      this._initialPendingDialogHandled || this._initialPendingDialogTimer) {
      return;
    }

    this._initialPendingDialogTimer = setTimeout(() => {
      this._initialPendingDialogTimer = null;
      if (!this._homePageVisible || this._initialPendingDialogHandled) {
        return;
      }
      this._initialPendingDialogHandled = true;
      this.openMyPendingDialog({ silentEmpty: true });
    }, Math.max(0, this._pendingDialogReadyAt - Date.now()));
  },

  openMyPendingDialog(options = {}) {
    if (!this._homePageVisible || (this.data.pendingDialogVisible && !this._pendingDialogCloseTimer)) {
      return;
    }
    const { silentEmpty = false } = options;
    const dashboardData = this._dashboardData || {};
    const moduleCounts = dashboardData.moduleCounts || {};
    const items = buildMyPendingDialogItems(moduleCounts);

    if (!items.length) {
      if (!silentEmpty) {
        wx.showToast({ title: '\u5f53\u524d\u6ca1\u6709\u672c\u4eba\u5f85\u529e', icon: 'none' });
      }
      return;
    }

    // 手动打开也消费首次提示，避免自动回调再次重置正在播放的动画。
    this._initialPendingDialogHandled = true;
    if (this._initialPendingDialogTimer) {
      clearTimeout(this._initialPendingDialogTimer);
      this._initialPendingDialogTimer = null;
    }
    if (this._pendingDialogCloseTimer) {
      clearTimeout(this._pendingDialogCloseTimer);
      this._pendingDialogCloseTimer = null;
    }
    if (this._pendingDialogEnterTimer) {
      clearTimeout(this._pendingDialogEnterTimer);
      this._pendingDialogEnterTimer = null;
    }

    const animationId = (this._pendingDialogAnimationId || 0) + 1;
    this._pendingDialogAnimationId = animationId;
    this.setData({
      pendingDialogVisible: true,
      pendingDialogEntered: false,
      pendingDialogItems: items,
      pendingDialogTotal: formatMetricValue(items.reduce((sum, item) => sum + item.count, 0))
    }, () => {
      // wx:if 的隐藏初始态渲染完成后才计时，避免首屏繁忙时两次更新合并。
      if (animationId !== this._pendingDialogAnimationId || !this._homePageVisible) {
        return;
      }
      this._pendingDialogEnterTimer = setTimeout(() => {
        this._pendingDialogEnterTimer = null;
        if (animationId !== this._pendingDialogAnimationId || !this._homePageVisible) {
          return;
        }
        this.setData({ pendingDialogEntered: true });
      }, PENDING_DIALOG_ENTER_DELAY_MS);
    });
  },

  closeMyPendingDialog(options = {}) {
    if (!this.data.pendingDialogVisible) {
      return;
    }

    // 关闭后使尚未返回的挂载回调失效，快速重开时也不能串入上一轮动画。
    this._pendingDialogAnimationId = (this._pendingDialogAnimationId || 0) + 1;
    if (this._pendingDialogEnterTimer) {
      clearTimeout(this._pendingDialogEnterTimer);
      this._pendingDialogEnterTimer = null;
    }
    if (this._pendingDialogCloseTimer) {
      clearTimeout(this._pendingDialogCloseTimer);
      this._pendingDialogCloseTimer = null;
    }

    if (options.immediate) {
      this.setData({ pendingDialogVisible: false, pendingDialogEntered: false });
      return;
    }

    this.setData({
      pendingDialogEntered: false
    });

    this._pendingDialogCloseTimer = setTimeout(() => {
      this._pendingDialogCloseTimer = null;
      this.setData({
        pendingDialogVisible: false
      });
    }, 260);
  },

  handlePendingDialogItemTap(e) {
    const { label, page, legacy } = e.currentTarget.dataset;
    const targetPage = page && page !== 'undefined' && page !== 'null' ? page : '';

    if (this._pendingDialogNavigateTimer) {
      clearTimeout(this._pendingDialogNavigateTimer);
      this._pendingDialogNavigateTimer = null;
    }

    this.closeMyPendingDialog();

    this._pendingDialogNavigateTimer = setTimeout(() => {
      this._pendingDialogNavigateTimer = null;

      if (targetPage) {
        wx.navigateTo({ url: targetPage });
        return;
      }

      wx.showToast({ title: `${label} \u529f\u80fd\u9884\u7559`, icon: 'none' });
      if (legacy) {
        console.log(`Pending dialog feature reserved: ${legacy}`);
      }
    }, 180);
  },
```

### E · 定位实际wx.showModal而非自绘声明

证据：`Senparc.Weixin.WxOpen.AppDemo/pages/Home/Home.js:1881–1944`；原文件SHA256=`d6afb18fad76d8f2a2ada15f6f03a560e44f5d027ff6a5feb0367e6a65e46895`。

```javascript
  openLocationDialog(options = {}) {
    const {
      kind = '',
      title = '',
      message = '',
      retrySource = 'retry'
    } = options;

    logHomeDebug('openLocationDialog', { kind, retrySource, title, message });
    if (this._locationDialogVisible) {
      logHomeDebug('openLocationDialog:skip already visible');
      return;
    }

    this._locationDialogVisible = true;

    wx.showModal({
      title: title || LOCATION_NOTICE_TITLE,
      content: message || '\u8bf7\u7a0d\u540e\u91cd\u8bd5',
      confirmText: '\u91cd\u8bd5',
      cancelText: '\u786e\u5b9a',
      success: async (res) => {
        logHomeDebug('openLocationDialog:result', res);
        if (!res || !res.confirm) {
          return;
        }

        if (kind === 'location') {
          await this.requestLocationWithPermissionContext({
            silentSuccess: false,
            source: retrySource || 'retry',
            allowOpenSetting: true
          });
          return;
        }

        if (kind === 'upload') {
          await this.retryLocationUpload(retrySource || 'retryUpload');
        }
      },
      complete: () => {
        this._locationDialogVisible = false;
        this.setData({
          locationDialogVisible: false,
          locationDialogTitle: '',
          locationDialogMessage: '',
          locationDialogKind: '',
          locationDialogRetrySource: ''
        });
      }
    });
  },

  closeLocationDialog() {
    logHomeDebug('closeLocationDialog');
    this._locationDialogVisible = false;
    this.setData({
      locationDialogVisible: false,
      locationDialogTitle: '',
      locationDialogMessage: '',
      locationDialogKind: '',
      locationDialogRetrySource: ''
    });
  },
```

### E · 系统返回关闭优先级

证据：`Senparc.Weixin.WxOpen.AppDemo/pages/Home/Home.js:2363–2380`；原文件SHA256=`d6afb18fad76d8f2a2ada15f6f03a560e44f5d027ff6a5feb0367e6a65e46895`。

```javascript
  // 系统返回/侧滑：顶层遮罩优先关闭
  getOpenOverlayClosers: function () {
    var list = [];
    var self = this;
    if (self.data.logoutDialogVisible && typeof self.closeLogoutDialog === 'function') {
      list.push(function () { self.closeLogoutDialog(); });
    }
    if (self.data.locationDialogVisible && typeof self.closeLocationDialog === 'function') {
      list.push(function () { self.closeLocationDialog(); });
    }
    if (self.data.pendingDialogVisible && typeof self.closeMyPendingDialog === 'function') {
      list.push(function () { self.closeMyPendingDialog(); });
    }
    if (self.data.drawerVisible && typeof self.closeDrawer === 'function') {
      list.push(function () { self.closeDrawer(); });
    }
    return list;
  },
```

### E · auth-state当前默认模式与完整布局计算

证据：`Senparc.Weixin.WxOpen.AppDemo/components/auth-state/auth-state.js:1–47`；原文件SHA256=`b7274851db236e1cecd8ed3af6d907e95b64691d07f7444c4e082c28a8bc1656`。

```javascript
// 鉴权只保留返回与错误重试，加载骨架由业务页面自己展示，避免两套加载态接力。
Component({
  properties: {
    state: { type: String, value: 'checking' },
    message: { type: String, value: '' },
    pageMode: { type: Boolean, value: false },
    mounted: { type: Boolean, value: false },
    title: { type: String, value: '' },
    customNavigation: { type: Boolean, value: true }
  },
  data: { statusBarHeight: 20, navHeight: 44 },
  observers: {
    'pageMode, state, mounted'() {
      if (this._attached) this.syncNavLayout();
    }
  },
  lifetimes: {
    attached() {
      this._attached = true;
      this.syncNavLayout();
    },
    detached() { this._attached = false; }
  },
  methods: {
    syncNavLayout() {
      // 成功缓存直接进入时组件不可见，不为隐藏的鉴权导航另做测量/渲染提交。
      if (this._navLayoutReady || !this.data.pageMode || !this.data.customNavigation
        || (this.data.mounted && this.data.state === 'authenticated')) return;
      try {
        const windowInfo = typeof wx.getWindowInfo === 'function' ? wx.getWindowInfo() : wx.getSystemInfoSync();
        const menu = wx.getMenuButtonBoundingClientRect();
        const statusBarHeight = Number(windowInfo.statusBarHeight) || 20;
        const navHeight = Math.max(44, ((Number(menu.top) || statusBarHeight + 6) - statusBarHeight) * 2 + (Number(menu.height) || 32));
        this._navLayoutReady = true;
        this.setData({ statusBarHeight, navHeight });
      } catch (error) { /* 宿主测量不可用时仍显示可操作的静态底壳。 */ }
    },
    retry() {
      if (this.data.state === 'unavailable') this.triggerEvent('retry');
    },
    noop() {},
    goBack() {
      if (getCurrentPages().length > 1) wx.navigateBack();
      else wx.reLaunch({ url: '/pages/index/index' });
    }
  }
});
```

### E · 透明page-container返回拦截完整行为

证据：`Senparc.Weixin.WxOpen.AppDemo/behaviors/overlay-back-intercept.js:1–137`；原文件SHA256=`a23e87fb4c2d3a4dfac6b57ff0a3d84431500af435e39b0c8c4ffdb5a2a0b17e`。

```javascript
/**
 * 抽屉 / sheet / popup 打开时拦截系统侧滑返回与安卓物理返回：
 * 先关闭最顶层遮罩，全部关闭后再允许离开页面。
 *
 * 页面接入：
 * 1. behaviors: [require('.../behaviors/overlay-back-intercept')]
 * 2. 实现 getOpenOverlayClosers()，按「顶层优先」返回 close 函数数组
 * 3. WXML 增加透明 page-container（见 docs/drawer-sheet-guidelines.md）
 *
 * 注意：禁止在 setData 上强制挂 callback（会破坏批量渲染，导致骨架屏/进场动画白屏）。
 * 仅在 payload 含遮罩相关字段时，于下一 macrotask 同步 backInterceptShow。
 */
'use strict';

// 遮罩显隐字段：searchVisible / isPopupVisible / showEntryModal 等
var OVERLAY_KEY_RE = /(Visible|Modal|Sheet|Popup|Drawer)$|showEntryModal|showStatsModal|locationDialog|pendingDialog/i;

function safeClosers(page) {
  if (!page || typeof page.getOpenOverlayClosers !== 'function') {
    return [];
  }
  try {
    var list = page.getOpenOverlayClosers();
    return Array.isArray(list) ? list : [];
  } catch (err) {
    return [];
  }
}

function payloadNeedsOverlaySync(data) {
  if (!data || typeof data !== 'object') {
    return false;
  }
  var keys = Object.keys(data);
  for (var i = 0; i < keys.length; i++) {
    var key = keys[i];
    // 支持 'searchForm.x' 式路径：只看最后一段
    var leaf = key.indexOf('.') >= 0 ? key.slice(key.lastIndexOf('.') + 1) : key;
    if (OVERLAY_KEY_RE.test(leaf) || OVERLAY_KEY_RE.test(key)) {
      return true;
    }
  }
  return false;
}

module.exports = Behavior({
  data: {
    // 透明 page-container 是否处于可拦截返回状态
    backInterceptShow: false
  },

  methods: {
    onLoad: function () {
      this._installOverlayBackSetDataHook();
      // 首屏不要立刻二次 setData，避免干扰骨架/进场；仅装钩子
    },

    onShow: function () {
      this._installOverlayBackSetDataHook();
      // 从其他页返回时对齐一次（异步，不插入当前同步渲染）
      this._scheduleOverlayBackSync();
    },

    /**
     * 轻量钩住 setData：
     * - 不改写原 setData 的 callback 语义（不强制加 callback）
     * - 仅当 payload 含遮罩字段时，延后同步 backInterceptShow
     */
    _installOverlayBackSetDataHook: function () {
      if (this.__overlayBackHooked) {
        return;
      }
      this.__overlayBackHooked = true;
      var raw = this.setData.bind(this);
      this.__overlayBackRawSetData = raw;
      var self = this;
      this.setData = function (data, callback) {
        // 原样转发，保留微信批量更新与无 callback 快路径
        var ret = raw(data, callback);
        if (payloadNeedsOverlaySync(data)) {
          self._scheduleOverlayBackSync();
        }
        return ret;
      };
    },

    _scheduleOverlayBackSync: function () {
      var self = this;
      if (this.__overlayBackSyncTimer) {
        clearTimeout(this.__overlayBackSyncTimer);
      }
      // 等本轮业务 setData 落盘后再读 this.data，且不嵌进 setData callback
      this.__overlayBackSyncTimer = setTimeout(function () {
        self.__overlayBackSyncTimer = null;
        self._syncOverlayBackInterceptFromData();
      }, 0);
    },

    _syncOverlayBackInterceptFromData: function () {
      var closers = safeClosers(this);
      var show = closers.length > 0;
      if (this.data.backInterceptShow === show) {
        return;
      }
      var raw = this.__overlayBackRawSetData || this.setData.bind(this);
      // 只用 raw，避免再进业务 setData 包装逻辑
      raw.call(this, { backInterceptShow: show });
    },

    /** 供页面在 open/close 后显式调用（钩子已覆盖多数路径） */
    syncOverlayBackIntercept: function () {
      this._installOverlayBackSetDataHook();
      this._scheduleOverlayBackSync();
    },

    /** page-container bind:beforeleave —— 系统返回时只关最顶层遮罩 */
    onOverlayBackBeforeLeave: function () {
      this._installOverlayBackSetDataHook();
      var closers = safeClosers(this);
      if (closers.length && typeof closers[0] === 'function') {
        try {
          closers[0]();
        } catch (err) {
          // ignore；afterleave 会再同步
        }
      }
    },

    /** page-container bind:afterleave —— 若仍有遮罩则重新挂上拦截 */
    onOverlayBackAfterLeave: function () {
      var self = this;
      setTimeout(function () {
        self.syncOverlayBackIntercept();
      }, 0);
    }
  }
});
```

### E · 当前全部动态天气样式生成全文

证据：`Senparc.Weixin.WxOpen.AppDemo/components/weather-sky/sky-view-state.js:1–178`；原文件SHA256=`9c7deac819903d67af2e785686e95a0269fb081876e040f188be38802b8c8801`。

```javascript
(function(root) {
  const core = typeof module !== 'undefined' && module.exports ? require('./sky-renderer') : root.WeatherSky;
  const clamp = (v, min, max) => Math.min(max, Math.max(min, v));
  const MINUTE = 60000, HOUR = 60 * MINUTE;
  function smooth(start, end, value) {
    const t = clamp((value-start)/(end-start),0,1);
    return t*t*(3-2*t);
  }
  function timeOfDay(weather, now) {
    // Use the location's solar day; stale/missing astronomy falls back to local 06:00/18:00.
    const offset = Number.isFinite(weather.utcOffsetMinutes) ? weather.utcOffsetMinutes : 480;
    const midnight = Math.floor((now+offset*MINUTE)/(24*HOUR))*24*HOUR-offset*MINUTE;
    let sunrise = Date.parse(weather.sunrise), sunset = Date.parse(weather.sunset);
    const span = sunset-sunrise;
    const astronomical = Number.isFinite(span) && span >= 2*HOUR && span <= 23*HOUR
      && sunrise >= midnight && sunrise < midnight+24*HOUR;
    if (!astronomical) { sunrise = midnight+6*HOUR; sunset = midnight+18*HOUR; }
    const dayLength = sunset-sunrise;
    const dawnStart = sunrise-35*MINUTE, duskEnd = sunset+45*MINUTE;
    const morningEnd = sunrise+dayLength*0.375;
    const eveningStart = sunset-Math.min(2*HOUR,dayLength*0.25);
    const daylight = smooth(dawnStart,sunrise+25*MINUTE,now)*(1-smooth(sunset-10*MINUTE,duskEnd,now));
    // Independent continuous weights avoid color jumps at the four named period boundaries.
    const morning = daylight*(1-smooth(sunrise+Math.min(90*MINUTE,dayLength*0.15),morningEnd,now));
    const evening = smooth(eveningStart,sunset-5*MINUTE,now)*(1-smooth(sunset+10*MINUTE,duskEnd,now));
    const period = now < dawnStart || now >= duskEnd ? 'night'
      : now < morningEnd ? 'morning' : now < eveningStart ? 'noon' : 'evening';
    const solarProgress = clamp((now-sunrise)/dayLength,0,1);
    const sunVisibility = smooth(sunrise,sunrise+8*MINUTE,now)*(1-smooth(sunset-8*MINUTE,sunset,now));
    return {period,daylight,morning,evening,astronomical,solarProgress,sunVisibility};
  }
  const CLOUDS = [
    ['cloud-far-01',58,-8,180,0.32], ['cloud-lit-far-02',64,8,165,0.76],
    ['cloud-lit-mid-01',82,-12,126,0.58], ['cloud-lit-mid-02',78,18,114,0.24],
    ['cloud-lit-near-01',104,34,88,0.43], ['cloud-lit-near-02',92,24,78,0.8]
  ];
  const STORM = [
    ['cloud-storm-01',122,-28,124,0.42], ['cloud-storm-02',116,-14,102,0.8],
    ['cloud-storm-01',98,34,78,0.24]
  ];
  function cloudLayers(scene, light, wind, cover, url) {
    if (['fog','haze','dust'].includes(scene)) return [];
    const fair = scene === 'clear' || scene === 'cloudy';
    const lowStratus = [['cloud-far-02',160,-8,150,0.43],['cloud-far-02',174,28,128,0.76]];
    const templates = scene === 'clear' ? CLOUDS.slice(0,2) : fair ? CLOUDS : scene==='thunder' ? STORM
      : ['rain','sleet'].includes(scene) ? [STORM[0],STORM[2]] : lowStratus;
    const brightness = fair ? 0.32+0.68*light.daylight : 0.4+0.5*light.daylight;
    const warmth = fair ? light.evening*0.55+light.morning*0.12 : light.evening*0.08;
    return templates.map(([name,width,top,seconds,phase],i)=>{
      const duration = seconds/(0.8+wind*0.065);
      const opacity = scene === 'clear' ? 0.3 : fair ? (i<2?0.7:0.98)
        : ['overcast','snow','ice'].includes(scene) ? 0.32 : 0.78;
      const size = width*(scene==='cloudy' ? 0.68+cover*0.3 : 1);
      // Each full-width lane crosses the viewport independently; wrapping happens fully offscreen.
      return {id:i,src:url+name+'.png',style:'--cloud-width:'+size.toFixed(2)+'%;top:'+top+'%;'
        +'animation-duration:'+duration.toFixed(2)+'s;animation-delay:-'+(duration*phase).toFixed(2)+'s;'
        +'opacity:'+opacity+';filter:brightness('+brightness.toFixed(3)+') sepia('+warmth.toFixed(3)+');'};
    });
  }
  function landingAt(x, surface) {
    const card = surface.card;
    if (!card || x<card.left || x>card.right) return {x,y:surface.height-1,surface:'bottom'};
    const radius = card.radius, edge = Math.min(x-card.left,card.right-x);
    // The circle equation matches the card's rounded upper corners.
    const curve = edge<radius ? radius-Math.sqrt(Math.max(0,radius*radius-(radius-edge)*(radius-edge))) : 0;
    return {x,y:card.top+curve,surface:'card'};
  }
  function surfaceLayout(layout) {
    const width = clamp(Number(layout.width)||375,160,2400), height = clamp(Number(layout.height)||300,100,1600);
    const card = Number.isFinite(layout.cardTop) && Number.isFinite(layout.cardLeft) && Number.isFinite(layout.cardRight)
      && layout.cardRight>layout.cardLeft && layout.cardTop>0 && layout.cardTop<height ? {
        left:clamp(layout.cardLeft,0,width),right:clamp(layout.cardRight,0,width),top:layout.cardTop,
        radius:clamp(Number(layout.cardRadius)||0,0,(layout.cardRight-layout.cardLeft)/2)
      } : null;
    return {width,height,card};
  }
  function particlesFor(scene, wind, intensity, daylight, surface) {
    if (!['rain','thunder','snow','sleet','ice'].includes(scene)) return [];
    const snow = scene==='snow', count = snow ? 24 : scene==='thunder' ? 44 : 28+Math.round(intensity*12);
    return Array.from({length:count},(_,i)=>{
      const kind = snow || (scene==='sleet' && i%2===0) ? 'snow' : scene==='ice' ? 'ice' : 'rain';
      const depth = (i%4)/3, flake = kind==='snow';
      const duration = flake ? 6.8-depth*2.7 : kind==='ice' ? 1.8-depth*0.4 : 1.8-depth*0.5-intensity*0.15;
      const opacity = (0.42+depth*0.4)*(0.8+daylight*0.2);
      let x = ((i*37+7)%100)/100*surface.width;
      if (surface.card && i%8===0) x=surface.card.left*(0.25+(i%3)*0.25);
      if (surface.card && i%8===4) x=surface.card.right+(surface.width-surface.card.right)*(0.25+(i%3)*0.25);
      const landing = landingAt(x,surface), drift = 8+wind*3+depth*14;
      const width = flake?3+depth*3.5:kind==='ice'?2.4:1.3+depth*1.1;
      const height = flake?width:kind==='ice'?6+depth*5:20+depth*23;
      return {id:i,kind,landing,duration,impact:!flake,
        style:'left:'+x.toFixed(2)+'px;top:'+landing.y.toFixed(2)+'px;'
          +'--cycle-duration:'+duration.toFixed(2)+'s;--cycle-delay:-'+(i*0.47).toFixed(2)+'s;'
          +'--particle-opacity:'+opacity.toFixed(3)+';--particle-width:'+width.toFixed(1)+'px;'
          +'--particle-height:'+height.toFixed(1)+'px;--fall-start-y:-'+(landing.y+height+8).toFixed(2)+'px;'
          +'--fall-start-x:-'+drift.toFixed(1)+'px;--rain-angle:'+(-2-wind*0.65).toFixed(1)+'deg;'
          +'--splash-height:'+(kind==='ice'?7+depth*5:10+depth*9).toFixed(1)+'px;'
          +'--splash-spread:'+(5+depth*8).toFixed(1)+'px;--splash-size:'+(1.7+depth*1.2).toFixed(1)+'px;'};
    });
  }
  function snowEdges(scene,surface,url) {
    if (!['snow','sleet'].includes(scene)) return [];
    const card=surface.card, edges=[];
    if(card)edges.push({id:'card',left:card.left+card.radius*0.6,width:card.right-card.left-card.radius*1.2,top:card.top});
    const margin=card?Math.max(1,card.left):surface.width;
    edges.push({id:'bottom-left',left:0,width:margin,top:surface.height});
    if(card)edges.push({id:'bottom-right',left:card.right,width:surface.width-card.right,top:surface.height});
    return edges.filter(e=>e.width>0).map(e=>({id:e.id,src:url+'snow-ledge.png',
      style:'left:'+e.left+'px;width:'+e.width+'px;top:'+e.top+'px;height:'+(scene==='sleet'?15:22)+'px;'}));
  }
  function buildViewState(weather, now, baseUrl, layout = {}, allowStale = false) {
    // A retained background can be old, while its solar lighting still follows the current time.
    if (!core.isUsable(weather, allowStale ? Date.parse(weather && weather.fetchedAt) : now)) return null;
    const scene = weather.scene, light = timeOfDay(weather, now), day = light.daylight;
    const url = baseUrl.replace(/\/+$/, '')+'/', fair = scene==='clear' || scene==='cloudy';
    const wind = clamp(Number(weather.windSpeed)||0,0,20);
    const cover = clamp(Number.isFinite(weather.cloudCover)?weather.cloudCover:0.65,0.2,1);
    const intensity = clamp((Number(weather.precipitationIntensity)||0)/8,0,1);
    const surface = surfaceLayout(layout);
    const nightExposure = {overcast:0.4,rain:0.45,thunder:0.55,snow:0.36,sleet:0.45,ice:0.4,fog:0.4,haze:0.42,dust:0.45}[scene]||0.4;
    // 微信上传白名单没有 webp：不透明底图用 JPG，其余透明图层用 PNG。
    const base = url+(fair?'sky-noon':'weather-'+scene)+'.jpg';
    const skies = fair ? [
      {id:'morning',src:url+'sky-morning.jpg',opacity:light.morning},
      {id:'evening',src:url+'sky-evening.jpg',opacity:light.evening},
      {id:'night',src:url+'sky-night.jpg',opacity:1-day}
    ] : [];
    const clouds = cloudLayers(scene,light,wind,cover,url);
    const veils = ['dust','snow','sleet'].includes(scene) ? [0,1].map(i=>({
      id:i,src:url+(scene==='dust'?'dust-veil':'fog-veil')+'.png',
      style:'top:'+(i===0?2:44)+'%;--cloud-width:'+(i===0?140:170)+'%;'
        +'animation-duration:'+(i===0?95:65)+'s;animation-delay:-'+(i===0?48:14)+'s;'
        +'opacity:'+(scene==='dust'?0.7:0.3)+';filter:brightness('+(0.35+0.65*day).toFixed(3)+');'
    })) : [];
    const fog = scene==='fog', haze = scene==='haze';
    // Broad overlapping volumes never move completely offscreen like isolated clouds do.
    const mists = fog || haze ? [0,1,2].slice(0,fog?3:2).map(i=>({
      id:i,src:url+(fog?'fog-volume':'haze-volume')+'.png',
      style:'left:'+(-28+i*7)+'%;top:'+(-30+i*12)+'%;width:'+(150+i*12)+'%;height:'+(145+i*8)+'%;'
        +'opacity:'+((fog?0.68:0.4)-i*0.12).toFixed(2)+';filter:brightness('+((fog?0.5:0.45)+(fog?0.5:0.55)*day).toFixed(3)+');'
        +'animation-duration:'+((fog?36:92)+i*19)+'s;animation-delay:-'+(11+i*17)+'s;'
        +'--mist-travel:'+(i%2===0?7:-6)+'%;',
      imageStyle:i%2 ? 'transform:scaleX(-1);' : ''
    })) : [];
    const atmosphere = fog || haze ? {color:fog?'#bacbd4':'#b9ad96',opacity:(fog?0.12:0.08)+(fog?0.15:0.1)*day} : null;
    const bolts = scene==='thunder' ? [
      {id:0,src:url+'lightning-01.png',style:'--strike-delay:-12.4s;',imageStyle:'left:49%;top:-8%;width:45%;height:91%;'},
      {id:1,src:url+'lightning-02.png',style:'--strike-delay:-4.4s;',imageStyle:'left:21%;top:-12%;width:42%;height:86%;'}
    ] : [];
    // Keep the arc below navigation while traversing the full sky from left to right.
    const solarTop = Math.min(surface.height*0.6,Math.max(40,(Number(layout.navHeight)||88)+7));
    const solarBottom = Math.max(solarTop+24,(surface.card?surface.card.top:surface.height)-8);
    const sun = fair ? {
      high:url+'sun-high.png',low:url+'sun-low.png',opacity:light.sunVisibility,
      lowOpacity:1-smooth(0.12,0.5,Math.sin(Math.PI*light.solarProgress)),
      x:8+84*light.solarProgress,
      y:100*(solarBottom-(solarBottom-solarTop)*Math.sin(Math.PI*light.solarProgress))/surface.height
    } : null;
    const stars = fair ? Array.from({length:38},(_,i)=>({id:i,style:
      'left:'+(3+(i*37.31)%94).toFixed(2)+'%;top:'+(4+(i*i*17.67)%84).toFixed(2)+'%;'
      +'width:'+(1.4+(i%4)*0.5)+'px;height:'+(1.4+(i%4)*0.5)+'px;opacity:'+(0.55+(i%3)*0.18)+';'})) : [];
    const snow = snowEdges(scene,surface,url);
    const state = {
      signature:scene+'|'+url,validUntil:Date.parse(weather.fetchedAt)+HOUR,
      scene,period:light.period,daylight:day,base,skies,sun,clouds,veils,mists,atmosphere,bolts,stars,starsOpacity:1-day,snow,surface,
      snowBrightness:0.72+day*0.28,
      baseStyle:fair?'':'filter:brightness('+(nightExposure+(1-nightExposure)*day).toFixed(3)+');',
      morningOpacity:fair?0:light.morning*0.045,
      eveningOpacity:fair?0:light.evening*0.075,
      lightning:scene==='thunder',particles:particlesFor(scene,wind,intensity,day,surface)
    };
    state.assets = [...new Set([base,...skies.map(x=>x.src),...clouds.map(x=>x.src),...veils.map(x=>x.src),
      ...mists.map(x=>x.src),...bolts.map(x=>x.src),...snow.map(x=>x.src),...(sun?[sun.high,sun.low]:[])])];
    return state;
  }
  const api={buildViewState,timeOfDay,landingAt};
  if(typeof module !== 'undefined' && module.exports) module.exports=api; else root.WeatherSkyView=api;
})(typeof globalThis !== 'undefined' ? globalThis : this);
```

### E · 本地天气资源组与完整fallback渐变全文

证据：`Senparc.Weixin.WxOpen.AppDemo/components/weather-sky/weather-assets.js:1–35`；原文件SHA256=`4acad25f6f4bee1417dee43deddd529d7a6188c41a88ffdb784bfd9de026abcd`。

```javascript
const { timeOfDay } = require('./sky-view-state');

// 天气图随 WeatherSky 分包发布（上传白名单不含 webp，高清 PNG/JPG 放不进主包），不走服务器下载。
// 只有同分包的 weather-sky 组件引用这些路径；主包页面不能直接使用分包资源。
const WEATHER_ASSET_ROOT = '/pages/Home/WeatherSky/images';

function buildFallbackStyle(weather, now = Date.now()) {
  const light = timeOfDay(weather || {}, now + (Number(weather && weather.clientClockOffset) || 0));
  const palettes = {
    morning: ['#466f94', '#a5bbc7'], noon: ['#3879b1', '#8eafc4'],
    evening: ['#595d85', '#b78e82'], night: ['#172d49', '#39506b']
  };
  let colors = palettes[light.period];
  if (light.daylight > 0 && weather && !['clear', 'cloudy'].includes(weather.scene)) {
    colors = weather.scene === 'dust' || weather.scene === 'haze'
      ? ['#696657', '#b4a78e'] : ['#526b7d', '#9cabb4'];
  }
  // A static, local paint survives slow requests and image decoding without a black frame.
  return 'background:linear-gradient(180deg,' + colors[0] + ',' + colors[1] + ');';
}

function getAssetGroups(state) {
  const skies = state.skies.filter(sky => sky.opacity > 0);
  const opaque = skies.findIndex(sky => sky.opacity === 1);
  const primary = opaque < 0 ? [state.base, ...skies.map(sky => sky.src)]
    : skies.slice(opaque).map(sky => sky.src);
  const sun = state.sun && state.sun.opacity > 0 ? [
    state.sun.lowOpacity < 1 ? state.sun.high : '',
    state.sun.lowOpacity > 0 ? state.sun.low : ''
  ].filter(Boolean) : [];
  const effects = [...state.clouds, ...state.veils, ...state.mists, ...state.bolts, ...state.snow].map(item => item.src);
  return { primary: [...new Set(primary)], all: [...new Set([...primary, ...sun, ...effects])] };
}

module.exports = { buildFallbackStyle, getAssetGroups, WEATHER_ASSET_ROOT };
```

### E · 只复用isUsable；非活动Canvas类不采

证据：`Senparc.Weixin.WxOpen.AppDemo/components/weather-sky/sky-renderer.js:23–27`；原文件SHA256=`2e1ba07bbbb608839a0d1c8733274f7dc80eefc3d446d4748c31dc94c73d410f`。

```javascript
  function isUsable(weather, now) {
    const age = now - Date.parse(weather && weather.fetchedAt);
    return !!weather && weather.enabled === true && SCENES.includes(weather.scene)
      && Number.isFinite(age) && age >= -MINUTE && age < 60 * MINUTE;
  }
```

### E · 天气量测滚动缓存可见性完整控制

证据：`Senparc.Weixin.WxOpen.AppDemo/utils/home-weather.js:1–306`；原文件SHA256=`26c2af615fe32b52d2207d260dc8ade196b423551349b293b0ab281a25a38e82`。

```javascript
const auth = require('./auth');
const cache = require('./cache/index');
const storage = require('./cache/storage');
const policies = require('./cache/policies');
const locationStore = require('./location');
const { isUsable } = require('../components/weather-sky/sky-renderer');
const { buildFallbackStyle } = require('../components/weather-sky/weather-assets');
const REFRESH_MS = policies.get('weather.query').freshMs;
const LAST_WEATHER_KEY = 'homeLastWeather:v1';
// Home's entrance (content mount plus 500ms block transitions) is the busiest render window; the sky
// activates only after it. The fallback covers a page that never reports its entrance.
const SETTLE_DELAY_MS = 600;
const SETTLE_FALLBACK_MS = 1500;
const MEASURE_RETRY_LIMIT = 5;
const STARTUP_LIMIT_MS = 30000;

function displaySnapshot(weather) {
  if (!isUsable(weather, Date.parse(weather && weather.fetchedAt))) return null;
  // Persist only background inputs, without account identifiers or location coordinates.
  const snapshot = {};
  for (const key of ['enabled','scene','fetchedAt','sunrise','sunset','utcOffsetMinutes',
    'clientClockOffset','windSpeed','cloudCover','precipitationIntensity','displayedAt']) {
    if (weather[key] !== undefined) snapshot[key] = weather[key];
  }
  return snapshot;
}

function readVisualSnapshot() {
  const cached = cache.peek('weather.visual', {});
  if (cached.status === 'fresh') return displaySnapshot(cached.value);
  const legacy = displaySnapshot(storage.readValue(LAST_WEATHER_KEY, null));
  if (legacy) {
    const saved = cache.set('weather.visual', {}, legacy);
    if (saved.persisted) storage.remove(LAST_WEATHER_KEY);
  }
  return legacy;
}

// Coordinates and network lifecycle stay outside Home's business/dashboard flow.
function createHomeWeather(page, request) {
  let shown = false, sequence = 0, pendingKey = '', lastKey = '', lastFetched = 0;
  let timer = null, measureTimer = null, scrollTop = 0, height = 300, session = auth.getSessionId();
  let latestLocation = null, lastLocationAttempt = 0, weatherEnabled = true;
  let diagnosticText = '';
  let settled = false, settleTimer = null, measureRetries = 0;
  let startup = true, startupTimer = null, candidate = null, cycle = 1;
  let transitioning = false, resumedTransition = false;
  const locating = new Set();
  function heldPresentation(snapshot) {
    const displayed = Date.parse(snapshot && snapshot.displayedAt);
    const time = Number.isFinite(displayed) ? displayed : Date.parse(snapshot && snapshot.fetchedAt);
    // 冷启动只有缓存数据，没有已经绘制的旧天空；先预解码，等本轮最终目标再入场。
    return {holdTime:Number.isFinite(time) ? time : null, restore:!!snapshot, pending:!page.data.weatherVisible};
  }
  function restoreWeather() {
    if (page.data.weatherSnapshot || !auth.getSessionId()) return;
    try {
      const snapshot = readVisualSnapshot();
      if (snapshot) {
        page.setData({ weatherSnapshot: snapshot, weatherLoading: true,
          weatherDisplayed: snapshot, weatherPresentation: heldPresentation(snapshot),
          weatherFallbackStyle: buildFallbackStyle(snapshot, heldPresentation(snapshot).holdTime - (snapshot.clientClockOffset || 0)) });
        weatherEnabled = true;
        lastFetched = Date.now() - REFRESH_MS;
      }
    } catch (error) { /* Unavailable storage must not block the current weather request. */ }
  }
  // The local paint is ready before location, API requests, or image components can finish.
  page.setData({ weatherLoading: true, weatherFallbackStyle: buildFallbackStyle(page.data.weatherSnapshot) });
  restoreWeather();
  function report(state, details = {}) {
    if (!shown) return;
    // Diagnostic output is deliberately limited to state flags; never log request data.
    const diagnostic = Object.assign({ state }, details);
    const text = JSON.stringify(diagnostic);
    page._weatherDiagnostics = diagnostic;
    if (text !== diagnosticText) console.info('[HomeWeather]', text);
    diagnosticText = text;
  }
  function safeStatus(value) {
    return ['disabled', 'fresh', 'cached', 'stale', 'quota_exhausted', 'weather_unavailable',
      'invalid_response', 'not_configured', 'session_invalid', 'location_invalid', 'credential_invalid',
      'quota_table_missing', 'quota_permission_denied', 'quota_storage_unavailable',
      'provider_timeout', 'provider_network_unavailable', 'provider_invalid_json'].includes(value)
      || /^provider_[0-9]{3}$/.test(value || '') ? value : 'unknown';
  }
  // Objects such as the measured surface are rebuilt on every query; compare by value so an unchanged
  // layout never reaches the component and triggers another layer rebuild.
  const same = (a, b) => a === b
    || (!!a && !!b && typeof a === 'object' && typeof b === 'object' && JSON.stringify(a) === JSON.stringify(b));
  const apply = patch => {
    if (!shown) return;
    const changed = {};
    Object.keys(patch).forEach(key => { if (!same(page.data[key], patch[key])) changed[key] = patch[key]; });
    if (Object.keys(changed).length) page.setData(changed);
  };
  const sync = () => apply({ weatherActive: shown && settled && scrollTop < height, weatherNavOpacity: Math.min(1, Math.round(scrollTop / 80 * 20) / 20) });
  function completeStartup(timeout = false) {
    if (!shown || !startup || (!timeout && (!settled || locating.size || pendingKey))) return;
    startup = false;
    if (!lastFetched) lastFetched = Date.now();
    clearTimeout(startupTimer); startupTimer = null;
    // 进入周期只提交一个最终目标；超时后旧定位和请求均失去提交资格。
    if (timeout) { sequence++; pendingKey = ''; locating.clear(); lastFetched = Date.now(); }
    const target = candidate || page.data.weatherSnapshot;
    candidate = null;
    // 返回时若还在续播上次动画，本轮只续播这一段，不再接播第二个进入目标。
    if (target && !resumedTransition) apply({weatherSnapshot:target, weatherPresentation:{holdTime:null,restore:false}});
  }
  function settle(delay = SETTLE_DELAY_MS) {
    if (settled) return;
    clearTimeout(settleTimer);
    settleTimer = setTimeout(() => { settleTimer = null; settled = true; sync(); completeStartup(); }, delay);
  }
  function expire() {
    const data = page.data.weatherSnapshot;
    if (data && !isUsable(data, Date.now() + (data.clientClockOffset || 0))) {
      // An old snapshot remains a visual fallback; its timestamp still forces a refresh.
      report('expired');
    }
  }
  function measure(retry = false) {
    if (!retry) measureRetries = 0;
    clearTimeout(measureTimer);
    measureTimer = setTimeout(() => {
      if (!shown) return;
      wx.createSelectorQuery().in(page)
        .select('.header-card').boundingClientRect()
        .select('.stats-enter').fields({computedStyle:['margin-top']})
        .select('.stats-row').fields({rect:true,computedStyle:['border-top-left-radius']})
        .select('.home-page').boundingClientRect()
        .exec(results => {
          const [rect,statsEnter,stats,home] = results || [];
          if (!shown) return;
          // Home mounts its content a few frames after entry; retry briefly until the header exists.
          if (!rect) { if (measureRetries < MEASURE_RETRY_LIMIT) { measureRetries++; measure(true); } return; }
          measureRetries = 0;
          // Intrinsic height and margin exclude the header/card entry transforms.
          height = Math.ceil(rect.height + (page._homeNavBarHeight || 0));
          const surface = home && stats && statsEnter ? {
            width:home.width,height,navHeight:page._homeNavBarHeight||0,
            cardLeft:stats.left-home.left,cardRight:stats.right-home.left,
            cardTop:height+(Number.parseFloat(statsEnter['margin-top'])||0),
            cardRadius:Number.parseFloat(stats['border-top-left-radius'])||0
          } : null;
          apply({ weatherHeight: height, weatherSurface: surface });
          sync();
        });
    }, 80);
  }
  async function location(record, force = false, token = null) {
    if (!shown) return;
    if (token && (token.cycle !== cycle || (token.startup && !startup))) return;
    if (!locationStore.hasFreshLocation(record)) {
      report(record ? 'location_stale' : 'location_missing');
      return;
    }
    if (typeof record.latitude !== 'number' || typeof record.longitude !== 'number'
        || !Number.isFinite(record.latitude) || !Number.isFinite(record.longitude)) { report('location_invalid'); return; }
    latestLocation = record;
    const owner = auth.getSessionId();
    const key = owner + ':' + record.coordinateType + ':' + record.latitude.toFixed(2) + ',' + record.longitude.toFixed(2);
    const cached = page.data.weatherSnapshot;
    const hasUsableWeather = isUsable(cached, Date.now() + (cached && cached.clientClockOffset || 0));
    // Disabled/failed responses must not suppress a retry after backend configuration changes.
    if (!owner) { report('session_missing'); return; }
    if (key === pendingKey) { report('requesting'); return; }
    if (!force && hasUsableWeather && key === lastKey && Date.now() - lastFetched < REFRESH_MS) { report('cached'); return; }
    const id = ++sequence, start = Date.now();
    if (startup) candidate = null;
    pendingKey = key;
    report('requesting');
    try {
      const params = { coordinateType: record.coordinateType || 'gcj02', latitude: record.latitude.toFixed(2), longitude: record.longitude.toFixed(2) };
      const loaded = await cache.getOrLoad('weather.query', params, async () => {
        const response = await request('/api/HomeWeather/GetCurrent', {
        sessionId: owner, latitude: record.latitude, longitude: record.longitude,
        coordinateType: record.coordinateType || 'gcj02', locatedAt: record.updatedAt
        }, 'POST');
        if (!response || !response.success || !response.data) {
          const error = new Error('天气请求失败');
          error.result = response;
          throw error;
        }
        return response;
      }, { force: force || !hasUsableWeather });
      if (loaded.status !== 'fresh' || !cache.isCurrent(loaded.token)) return;
      const result = loaded.value;
      if (!shown || id !== sequence || owner !== auth.getSessionId()) return;
      const data = result && result.success && result.data;
      lastFetched = Date.now();
      if (data) weatherEnabled = !!data.enabled;
      if (!data || !data.enabled) {
        if (data && !data.enabled) {
          weatherEnabled = false;
          transitioning = false;
          candidate = null;
          apply({ weatherSnapshot: null, weatherDisplayed:null, weatherVisible: false, weatherLoading: false,
            weatherPresentation:{holdTime:null,restore:false} });
          cache.invalidate('weather.visual', {});
          cache.invalidate('weather.query', params);
          storage.remove(LAST_WEATHER_KEY);
        }
        report(data ? 'disabled' : 'api_rejected', { backendStatus: safeStatus(data ? data.status : result && result.resultType) });
        return;
      }
      const serverTime = Date.parse(data.serverTime);
      data.clientClockOffset = Number.isFinite(serverTime) ? serverTime - (start + Date.now()) / 2 : 0;
      if (isUsable(data, Date.now() + data.clientClockOffset)) {
        lastKey = key; weatherEnabled = true;
        if (startup) candidate = data;
        else apply({ weatherSnapshot: data, weatherLoading: !page.data.weatherVisible,
          weatherPresentation:{holdTime:null,restore:false} });
        report('ready', { backendStatus: safeStatus(data.status) });
      } else {
        cache.invalidate('weather.query', params);
        report('unusable_weather', { backendStatus: safeStatus(data.status), timestampValid: Number.isFinite(Date.parse(data.fetchedAt)) });
      }
    } catch (error) {
      if (!shown || id !== sequence || owner !== auth.getSessionId()) return;
      lastFetched = Date.now();
      expire();
      const reason = /timeout/i.test(error && error.errMsg || '') ? 'timeout' : 'network_error';
      report(reason);
    }
    finally { if (id === sequence) { pendingKey = ''; completeStartup(); } }
  }
  function stop(updateView) {
    shown = false; sequence++; pendingKey = '';
    clearInterval(timer); clearTimeout(measureTimer);
    clearTimeout(settleTimer); settleTimer = null;
    clearTimeout(startupTimer); startupTimer = null;
    cycle++; locating.clear(); candidate = null; startup = true;
    // onUnload must only clean up; its webview may already have been removed.
    if (updateView) page.setData({ weatherActive: false });
  }
  return {
    show() {
      if (shown) return;
      shown = true;
      const owner = auth.getSessionId();
      if (owner !== session) {
        session = owner; lastKey = ''; latestLocation = null; weatherEnabled = true; transitioning = false;
        apply({ weatherSnapshot: null, weatherDisplayed:null, weatherVisible: false, weatherLoading: true,
          weatherFallbackStyle: buildFallbackStyle(null) });
      }
      restoreWeather();
      resumedTransition = transitioning;
      // 返回首页时先冻结已经显示的天光，不先把昨天的天气重绘成今天再切换。
      const displayed = page.data.weatherDisplayed;
      if (displayed && !resumedTransition) apply({weatherSnapshot:displayed, weatherPresentation:heldPresentation(displayed)});
      startupTimer = setTimeout(() => completeStartup(true), STARTUP_LIMIT_MS);
      clearInterval(timer);
      timer = setInterval(() => {
        expire();
        if (!startup && weatherEnabled && lastFetched && Date.now() - lastFetched >= REFRESH_MS && Date.now() - lastLocationAttempt >= REFRESH_MS && scrollTop < height) {
          // Reuse Home's permission/cooldown flow; never register a location watcher.
          lastLocationAttempt = Date.now();
          wx.getSetting({ success: setting => {
            if (shown && setting.authSetting && setting.authSetting['scope.userLocation'] === true)
              page.ensureHomeLocation({ source: 'weather-refresh' });
          } });
          location(locationStore.readCachedLocation());
        }
      }, 60000);
      if (!settled && !settleTimer) settle(SETTLE_FALLBACK_MS);
      expire(); sync(); measure(); location(locationStore.readCachedLocation() || latestLocation);
      completeStartup();
    },
    hide() { stop(true); },
    dispose() { stop(false); },
    // Home calls this once its entrance has rendered; the sky activates after the block transitions.
    settle,
    location,
    locationPending() {
      const token = {cycle, startup};
      locating.add(token);
      return token;
    },
    locationSettled(token) {
      if (!token || token.cycle !== cycle) return;
      locating.delete(token);
      completeStartup();
    },
    measure,
    transition(event) { transitioning = !!(event.detail && event.detail.running); },
    scroll(top) { scrollTop = Math.max(0, Number(top) || 0); sync(); },
    availability(event) {
      if (!shown) return;
      const detail = event.detail || {};
      apply({ weatherVisible: !!detail.visible, weatherLoading: !detail.visible && !!page.data.weatherSnapshot });
      // 组件在图片缺失或解码超时后报告 visible:false；留下状态标志，真机排查时不再只剩渐变而没有线索。
      if (!detail.visible) report('scene_unavailable');
      // Cache a background that actually painted, not a pending replacement scene.
      const snapshot = detail.visible && displaySnapshot(Object.assign({}, detail.weather, {displayedAt:detail.displayedAt}));
      if (snapshot) {
        const time = Date.parse(snapshot.displayedAt);
        apply({weatherDisplayed:snapshot, weatherFallbackStyle:buildFallbackStyle(snapshot,
          Number.isFinite(time) ? time - (snapshot.clientClockOffset || 0) : Date.now())});
        cache.set('weather.visual', {}, snapshot);
      }
    },
    source() { wx.setClipboardData({ data: 'https://www.qweather.com' }); }
  };
}
module.exports = { createHomeWeather, buildFallbackStyle };
```

### E · 活动天气组件解码挂载与完整过渡控制

证据：`Senparc.Weixin.WxOpen.AppDemo/pages/Home/WeatherSky/weather-sky/weather-sky.js:1–267`；原文件SHA256=`72cddbd1144e9e740416cb15ae91a2cb78e87ddea27dbc3d4f7f2059ff71a770`。

```javascript
// 组件与天气图同在 WeatherSky 分包，首页经分包异步化（componentPlaceholder）加载；
// 纯计算模块留在主包，与首页天气管理器共用（分包可以引用主包 JS）。
const { buildViewState } = require('../../../../components/weather-sky/sky-view-state');
const { getAssetGroups, WEATHER_ASSET_ROOT } = require('../../../../components/weather-sky/weather-assets');
const TRANSITION_MS = 3000;

Component({
  properties: {
    weather: { type: Object, value: null },
    presentation: { type: Object, value: null },
    currentTime: { type: Number, value: 0 },
    active: { type: Boolean, value: false },
    pixelRatio: { type: Number, value: 1 },
    height: { type: Number, value: 300 },
    surface: { type: Object, value: null }
  },
  data: { layers: [], paused: true },
  observers: {
    active() { this.syncAnimation(); },
    currentTime() { this.updateWeather(); },
    // One page setData can change weather, height and landing surface together; rebuild once, not per field.
    'weather, height, surface, presentation'() { this.updateWeather(); }
  },
  lifetimes: {
    attached() {
      this._mounted = true;
      this.syncAnimation();
    },
    ready() { this._viewReady = true; this.syncAnimation(); },
    detached() { this._mounted = false; this.stopTimers(); }
  },
  pageLifetimes: {
    hide() { this._hidden = true; this.syncAnimation(); },
    show() { this._hidden = false; this.syncAnimation(); }
  },
  methods: {
    stopTimers() {
      // CSS 与清理计时器使用同一段可见时间，后台停留不消耗过渡进度。
      if (this._transitionTimer) {
        this._transitionRemaining = Math.max(0, this._transitionRemaining - (Date.now() - this._transitionStarted));
      }
      clearInterval(this._phaseTimer); this._phaseTimer = null;
      clearTimeout(this._transitionTimer); this._transitionTimer = null;
      clearTimeout(this._loadTimer); this._loadTimer = null;
      clearTimeout(this._effectsTimer); this._effectsTimer = null;
    },
    syncAnimation() {
      if (!this._mounted) return;
      const paused = this._hidden || !this.properties.active;
      if (this.data.paused !== !!paused) this.setData({ paused: !!paused });
      if (paused) this.stopTimers(); else this.updateWeather();
    },
    updateWeather() {
      if (!this._mounted || this._hidden || !this.properties.active) return;
      const weather = this.properties.weather;
      const presentation = this.properties.presentation || {};
      // 正在播放的目标不被测量、分钟回调或新数据打断；结束后再检查最新属性。
      if (weather && this._transitionRevision) { this.resumeTransition(); return; }
      // Lighting already refreshes once a minute; whole-minute time keeps repeated layout/asset
      // callbacks within a minute byte-identical, so commitState can skip them entirely.
      const heldTime = Number.isFinite(presentation.holdTime) ? presentation.holdTime : null;
      // 首页传入与时钟一致的时间，避免旧天气的校准偏移让天空停在其它时段。
      const currentTime = Number.isFinite(this.properties.currentTime) && this.properties.currentTime > 0
        ? this.properties.currentTime : Date.now() + (Number(weather && weather.clientClockOffset) || 0);
      const now = Math.floor((heldTime === null ? currentTime : heldTime) / 60000) * 60000;
      const state = buildViewState(weather, now, WEATHER_ASSET_ROOT,
        Object.assign({height:this.properties.height},this.properties.surface||{}), true);
      if (!state) {
        this.stopTimers(); this.setData({ layers: [] }); this._signature = '';
        this._desiredState = null;
        this._transitionRevision = null;
        this.triggerEvent('transition', {running:false});
        this.triggerEvent('availability', { visible: false }); return;
      }
      state.weather = weather;
      state.renderedAt = now;
      state.held = heldTime !== null;
      const groups = getAssetGroups(state);
      state.primaryAssets = groups.primary; state.assets = groups.all;
      if (!this._phaseTimer) this._phaseTimer = setInterval(()=>this.updateWeather(),60000);
      // Failed decoration can retry later without turning layout observers into a retry loop.
      if (this._failedRevision === this._revision && this._signature === state.signature
          && Date.now() < this._retryAfter) return;
      const current = this.data.layers[this.data.layers.length-1];
      this._desiredState = state;
      // 跨日释放缓存光照也走一次完整过渡；普通每分钟光照仍复用现有节点。
      const releaseLighting = current && current.ready && current.held && !state.held
        && ['period','daylight','morningOpacity','eveningOpacity','skies'].some(key => JSON.stringify(current[key]) !== JSON.stringify(state[key]));
      if (!current || this._signature !== state.signature || releaseLighting || this._failedRevision === this._revision) {
        clearTimeout(this._transitionTimer);
        clearTimeout(this._loadTimer); this._loadTimer = null;
        clearTimeout(this._effectsTimer); this._effectsTimer = null;
        this._signature = state.signature;
        const previous = this.data.layers.filter(layer=>layer.ready).slice(-1);
        const next = Object.assign({}, state, {
          revision:(this._revision || 0)+1, ready:false, baseReady:false, effectsMounted:false, sources:{},
          // 入场类先随隐藏节点挂载，图片完成时只解除暂停，避免先露出完整天气再起播。
          motion:previous.length ? 'enter' : 'initial', targetFair:state.scene === 'clear' || state.scene === 'cloudy'
        });
        this._revision = next.revision;
        this._assetLoads = { [next.revision]: new Set() };
        this._effectsStarted = false;
        this.setData({ layers:previous.concat(next) });
      }
      this.loadAssets(this._revision, state.primaryAssets);
      this.commitState(this._revision);
      this.watchLoad(this._revision);
    },
    assetsLoaded(revision, assets) {
      const loaded = this._assetLoads && this._assetLoads[revision];
      return !!loaded && assets.every(src=>loaded.has(src));
    },
    loadAssets(revision, urls) {
      const index = this.data.layers.findIndex(layer=>layer.revision===revision);
      if (index < 0 || revision !== this._revision) return;
      const layer = this.data.layers[index], sources = Object.assign({}, layer.sources);
      let changed = false;
      urls.forEach(url => {
        if (sources[url]) return;
        // Binding the package path starts local decoding, never an HTTP/cache download.
        sources[url] = url; changed = true;
      });
      if (changed) this.setData({ ['layers['+index+'].sources']:sources });
    },
    startEffects(revision) {
      if (!this._viewReady || !this._mounted || this._hidden || !this.properties.active) return;
      if (this._effectsStarted) { this.loadAssets(revision, this._desiredState.assets); return; }
      if (this._effectsTimer) return;
      // Give the first background and Home's content a paint before decoding large sprites.
      this._effectsTimer = setTimeout(() => {
        this._effectsTimer = null;
        if (!this._mounted || this._hidden || !this.properties.active || revision !== this._revision) return;
        this._effectsStarted = true;
        const index = this.data.layers.findIndex(layer=>layer.revision===revision);
        if (index < 0) return;
        this.setData({ ['layers['+index+'].effectsMounted']:true });
        this.loadAssets(revision, this._desiredState.assets);
      }, 80);
    },
    commitState(revision) {
      const index = this.data.layers.findIndex(layer=>layer.revision===revision);
      if (index < 0 || !this._desiredState || this._hidden || !this.properties.active || this._transitionRevision) return;
      const current = this.data.layers[index], state = this._desiredState;
      const primaryReady = this.assetsLoaded(revision, state.primaryAssets);
      const complete = this.assetsLoaded(revision, state.assets);
      // Preload a newly needed time-of-day plate under the existing zero-opacity node.
      // Keep the prior lighting until it decodes, preserving both the sky and cloud nodes.
      const next = Object.assign({}, complete || !current.ready ? state : current, {
        revision, sources:current.sources, baseReady:current.baseReady || primaryReady,
        ready:current.ready, effectsMounted:current.effectsMounted, motion:current.motion
      });
      const committed = () => {
        if (!this._mounted || this._hidden || !this.properties.active || revision !== this._revision) return;
        // setData 回调晚于新的属性观察器时，旧缓存的解码回调不能启动过时的入场。
        if (state !== this._desiredState) { this.commitState(revision); return; }
        if (primaryReady) {
          if (!current.baseReady) { clearTimeout(this._loadTimer); this._loadTimer = null; }
          this.startEffects(revision);
        }
        if (complete) this.finishTransition(revision);
        else this.watchLoad(revision);
      };
      // Layout observers and decode callbacks usually leave most of the layer untouched. Send only the
      // fields that differ, so a base-plate decode costs one flag instead of every particle/star style.
      const patch = {};
      Object.keys(next).forEach(key => {
        if (JSON.stringify(next[key]) !== JSON.stringify(current[key])) patch['layers['+index+'].'+key] = next[key];
      });
      if (!Object.keys(patch).length) { committed(); return; }
      this.setData(patch, committed);
    },
    watchLoad(revision) {
      if (this._loadTimer || !this._desiredState || this.assetsLoaded(revision, this._desiredState.assets)) return;
      this._loadTimer = setTimeout(()=>{
        this._loadTimer = null;
        if (this._mounted && !this._hidden && this.properties.active) this.failScene(revision);
      },20000);
    },
    onAssetLoad(event) {
      if (!this._mounted) return;
      const revision = Number(event.currentTarget.dataset.revision), layers = this.data.layers.slice();
      const index = layers.findIndex(layer=>layer.revision===revision);
      if (index < 0 || index !== layers.length-1) return;
      const loaded = this._assetLoads && this._assetLoads[revision];
      if (!loaded) return;
      const { asset } = event.currentTarget.dataset;
      if (!layers[index].sources[asset]) return;
      if (loaded.has(asset)) return;
      loaded.add(asset);
      if (this._hidden || !this.properties.active || this._failedRevision === revision || this._transitionRevision) return;
      const state = this._desiredState;
      // 夜间缓存改为白天目标时，主图完成后还需继续加载新需要的太阳等装饰。
      if (this.assetsLoaded(revision, state.primaryAssets)) this.commitState(revision);
    },
    notifyVisible(layer) {
      if (!this._mounted || this._hidden || !this.properties.active || !this.data.layers.some(current=>current.revision===layer.revision && current.ready)) return;
      if (this._visibleRevision === layer.revision && this._visibleWeather === layer.weather && this._visibleTime === layer.renderedAt) return;
      this._visibleRevision = layer.revision; this._visibleWeather = layer.weather;
      this._visibleTime = layer.renderedAt;
      this.triggerEvent('availability', { visible:true, weather:layer.weather, displayedAt:new Date(layer.renderedAt).toISOString() });
    },
    finishTransition(revision) {
      clearTimeout(this._loadTimer); this._loadTimer = null;
      const current = this.data.layers.find(layer=>layer.revision===revision);
      if (!current || this._transitionRevision) return;
      if (current.ready) { this.notifyVisible(current); return; }
      // 缓存只做冷启动预加载，不能在定位/API 尚未结束时先露出一次旧天气。
      if ((this.properties.presentation || {}).pending) return;
      const targetFair = current.scene === 'clear' || current.scene === 'cloudy';
      const patch = {};
      this.data.layers.forEach((layer,index) => {
        patch['layers['+index+'].ready'] = true;
        patch['layers['+index+'].targetFair'] = targetFair;
        if (layer.revision !== revision) patch['layers['+index+'].motion'] = 'exit';
      });
      this._transitionRevision = revision;
      this._transitionRemaining = TRANSITION_MS;
      this.triggerEvent('transition', {running:true});
      // 同一次提交挂上各组关键帧，延迟由 CSS 编排，图片逐张完成不会重新起播。
      this.setData(patch, () => this.resumeTransition());
    },
    resumeTransition() {
      if (!this._mounted || this._hidden || !this.properties.active || !this._transitionRevision || this._transitionTimer) return;
      if (!this._phaseTimer) this._phaseTimer = setInterval(()=>this.updateWeather(),60000);
      const revision = this._transitionRevision;
      this._transitionStarted = Date.now();
      this._transitionTimer = setTimeout(() => {
        this._transitionTimer = null;
        if (!this._mounted || this._hidden || !this.properties.active || this._transitionRevision !== revision) return;
        const current = this.data.layers.find(layer=>layer.revision===revision);
        if (!current) return;
        const stable = Object.assign({}, current, {motion:''});
        // 单层首进只清理状态字段，不整棵回写 layers，保持云节点及其慢速漂移时钟。
        const patch = this.data.layers.length === 1 ? {'layers[0].motion':''} : {layers:[stable]};
        this.setData(patch, () => {
          if (!this._mounted || this._transitionRevision !== revision) return;
          this._transitionRevision = null;
          if (this._hidden || !this.properties.active) return;
          this.notifyVisible(stable);
          this.triggerEvent('transition', {running:false});
          this.updateWeather();
        });
      }, this._transitionRemaining);
    },
    onAssetError(event) {
      if (!this._mounted) return;
      const revision = Number(event.currentTarget.dataset.revision);
      if (revision !== this._revision) return;
      const index = this.data.layers.findIndex(layer=>layer.revision===revision);
      if (index < 0) return;
      this.failScene(revision);
    },
    failScene(revision) {
      if (revision !== this._revision) return;
      this._failedRevision = revision;
      this._retryAfter = Date.now()+60000;
      clearTimeout(this._loadTimer); this._loadTimer = null;
      clearTimeout(this._effectsTimer); this._effectsTimer = null;
      if (this._hidden || !this.properties.active) return;
      const previous = this.data.layers.filter(layer=>layer.revision!==revision && layer.ready);
      if (previous.length) this.setData({ layers:previous });
      const visible = previous[0] || this.data.layers.find(layer=>layer.ready);
      if (visible) this.notifyVisible(visible);
      else this.triggerEvent('availability', {visible:false});
    }
  }
});
```

### E · 仅天气查询刷新与背景缓存策略

证据：`Senparc.Weixin.WxOpen.AppDemo/utils/cache/policies.js:117–136`；原文件SHA256=`252fe0978aedf216f247d57008d830997bfccadc9b0bd5bc5098cd096cf0f897`。

```javascript
  'weather.query': {
    version: 1,
    scope: 'account',
    storage: 'memory',
    freshMs: 10 * MINUTE,
    retainMs: 10 * MINUTE,
    allowStale: false,
    maxEntries: 1,
    tags: []
  },
  'weather.visual': {
    state: true,
    version: 1,
    scope: 'device',
    storage: 'persistent',
    freshMs: 0,
    retainMs: 0,
    allowStale: true,
    maxEntries: 1,
    tags: []
```

### E · 匿名默认头像与缩略图尺寸常量

证据：`Senparc.Weixin.WxOpen.AppDemo/utils/avatar.js:1–8`；原文件SHA256=`4b49ad7f1340535ea4c9f6cdebb477b006375d3b3d23cbccab4d53ff96e66ab1`。

```javascript
const DEFAULT_AVATAR = '/images/default-avatar.png';
const localIconCache = require('./cache/files');
const env = require('./env');

// 受管头像统一走后端缩略图接口，控制下载体积并便于本地缓存
const AVATAR_THUMBNAIL_API = '/api/UserInfo/GetAvatarThumbnail';
const AVATAR_THUMBNAIL_SIZE = 256;
const AVATAR_THUMBNAIL_VERSION = 1;
```

### E · 补充：定位与上传失败的所有可见文案分支

证据：`Senparc.Weixin.WxOpen.AppDemo/pages/Home/Home.js:216–260`；原文件SHA256=`d6afb18fad76d8f2a2ada15f6f03a560e44f5d027ff6a5feb0367e6a65e46895`。

```javascript
function getLocationFailureMessage(error) {
  const errMsg = error && error.errMsg ? String(error.errMsg) : '';

  if (isLocationAuthorizationDenied(error)) {
    return '\u5fae\u4fe1\u5b9a\u4f4d\u6743\u9650\u672a\u5f00\u542f\uff0c\u8bf7\u5728\u624b\u673a\u6216\u5fae\u4fe1\u8bbe\u7f6e\u4e2d\u5141\u8bb8\u5b9a\u4f4d\uff0c\u5426\u5219\u4f1a\u5f71\u54cd\u4f60\u540e\u7eed\u5de5\u4f5c\u3002';
  }

  if (includesAny(errMsg, ['timeout'])) {
    return '\u5b9a\u4f4d\u8d85\u65f6\uff0c\u8bf7\u786e\u8ba4\u624b\u673a\u7f51\u7edc\u548c\u7cfb\u7edf\u5b9a\u4f4d\u670d\u52a1\u5df2\u5f00\u542f\uff0c\u7136\u540e\u91cd\u8bd5\uff0c\u5426\u5219\u4f1a\u5f71\u54cd\u4f60\u540e\u7eed\u5de5\u4f5c\u3002';
  }

  if (includesAny(errMsg, ['system permission', 'location service', 'system deny'])) {
    return '\u624b\u673a\u7cfb\u7edf\u5b9a\u4f4d\u670d\u52a1\u672a\u5f00\u542f\uff0c\u8bf7\u5148\u5728\u7cfb\u7edf\u8bbe\u7f6e\u4e2d\u6253\u5f00\u5b9a\u4f4d\uff0c\u5426\u5219\u4f1a\u5f71\u54cd\u4f60\u540e\u7eed\u5de5\u4f5c\u3002';
  }

  return '\u6682\u65f6\u65e0\u6cd5\u83b7\u53d6\u4f4d\u7f6e\uff0c\u8bf7\u68c0\u67e5\u624b\u673a\u5b9a\u4f4d\u8bbe\u7f6e\u540e\u91cd\u8bd5\uff0c\u5426\u5219\u4f1a\u5f71\u54cd\u4f60\u540e\u7eed\u5de5\u4f5c\u3002';
}

function getUploadFailureMessage(error) {
  const sessionId = auth.getSessionId();
  const statusCode = error && error.statusCode ? Number(error.statusCode) : 0;
  const errMsg = error && error.errMsg ? String(error.errMsg) : '';
  const apiBaseUrl = getApiBaseUrl();

  if (!sessionId) {
    return '\u5f53\u524d\u767b\u5f55\u72b6\u6001\u5df2\u5931\u6548\uff0c\u8bf7\u91cd\u65b0\u767b\u5f55\u540e\u518d\u8bd5\uff0c\u5426\u5219\u4f1a\u5f71\u54cd\u4f60\u540e\u7eed\u5de5\u4f5c\u3002';
  }

  if (statusCode === 400) {
    return '\u5f53\u524d\u4f4d\u7f6e\u4fe1\u606f\u4e0d\u5b8c\u6574\uff0c\u8bf7\u91cd\u8bd5\u4e00\u6b21\uff1b\u5982\u4ecd\u5931\u8d25\uff0c\u8bf7\u91cd\u65b0\u8fdb\u5165\u9875\u9762\u540e\u518d\u64cd\u4f5c\uff0c\u5426\u5219\u4f1a\u5f71\u54cd\u4f60\u540e\u7eed\u5de5\u4f5c\u3002';
  }

  if (statusCode >= 500) {
    return '\u670d\u52a1\u5668\u6682\u65f6\u5f02\u5e38\uff0c\u5f53\u524d\u4f4d\u7f6e\u65e0\u6cd5\u4e0a\u4f20\uff0c\u8bf7\u7a0d\u540e\u91cd\u8bd5\uff0c\u5426\u5219\u4f1a\u5f71\u54cd\u4f60\u540e\u7eed\u5de5\u4f5c\u3002';
  }

  if (includesAny(errMsg, ['timeout', 'request:fail', 'fail url not in domain list', 'ssl', 'certificate'])) {
    return '\u7f51\u7edc\u8fde\u63a5\u5f02\u5e38\uff0c\u5f53\u524d\u4f4d\u7f6e\u6682\u65f6\u65e0\u6cd5\u4e0a\u4f20\uff0c\u8bf7\u68c0\u67e5\u7f51\u7edc\u540e\u91cd\u8bd5\uff0c\u5426\u5219\u4f1a\u5f71\u54cd\u4f60\u540e\u7eed\u5de5\u4f5c\u3002';
  }

  if (apiBaseUrl && apiBaseUrl.indexOf('http://') === 0) {
    return '\u5f53\u524d\u670d\u52a1\u8fde\u63a5\u914d\u7f6e\u5f02\u5e38\uff0c\u6682\u65f6\u65e0\u6cd5\u4e0a\u4f20\u4f4d\u7f6e\uff0c\u8bf7\u8054\u7cfb\u7ba1\u7406\u5458\u68c0\u67e5\u670d\u52a1\u914d\u7f6e\uff0c\u5426\u5219\u4f1a\u5f71\u54cd\u4f60\u540e\u7eed\u5de5\u4f5c\u3002';
  }

  return '\u5f53\u524d\u4f4d\u7f6e\u4e0a\u4f20\u5931\u8d25\uff0c\u8bf7\u7a0d\u540e\u91cd\u8bd5\uff1b\u5982\u591a\u6b21\u5931\u8d25\uff0c\u8bf7\u5237\u65b0\u9875\u9762\u540e\u91cd\u65b0\u64cd\u4f5c\uff0c\u5426\u5219\u4f1a\u5f71\u54cd\u4f60\u540e\u7eed\u5de5\u4f5c\u3002';
```

### E · 补充：鉴权进入与onReady/onHide挂载时序

证据：`Senparc.Weixin.WxOpen.AppDemo/pages/Home/Home.js:1022–1121`；原文件SHA256=`d6afb18fad76d8f2a2ada15f6f03a560e44f5d027ff6a5feb0367e6a65e46895`。

```javascript
  onLoad(options = {}) {
    logHomeDebug('onLoad:start');
    this._authQuery = options;
    this._homePageVisible = true;
    this.syncHomeNavLayout();
    return this.ensureHomeReady();
  },

  onShow() {
    logHomeDebug('onShow:start');
    this._homePageVisible = true;
    const refresh = !!this._hasShown;
    this._hasShown = true;
    return this.ensureHomeReady({ refresh });
  },

  ensureHomeReady(options = {}) {
    const foreground = auth.getForegroundVersion();
    if (this._homeEntryTask && this._homeEntryForeground === foreground) return this._homeEntryTask;
    this._homeEntryForeground = foreground;
    const attempt = this._homeEntryAttempt = (this._homeEntryAttempt || 0) + 1;
    const isCurrent = () => !this._disposed && this._homePageVisible && attempt === this._homeEntryAttempt;
    const task = (async () => {
      const allowed = await auth.ensureAuthorizedPage({
        route: auth.HOME_PAGE,
        query: this._authQuery,
        force: !!options.force,
        isCurrent,
        onStateChange: state => {
          if (isCurrent() && (state.status !== 'checking' || !this._homeInitialized)) {
            this.setData({ authState: state.status, authMessage: state.msg || '' });
          }
        }
      });
      if (!allowed || !isCurrent()) return false;
      // 真正换号后重建页面，避免继续显示旧账号的视图数据。
      if (this._homeInitialized && !auth.isCurrentSession(this._homeSessionContext)) {
        return auth.resumeAfterLogin(auth.buildReturnUrl(auth.HOME_PAGE, this._authQuery), { isCurrent });
      }
      const firstEntry = !this._homeInitialized;
      if (firstEntry) {
        this._homeInitialized = true;
        this._homeSessionContext = auth.captureSessionContext();
        this._initialPendingDialogHandled = false;
        this._homeWeather = createHomeWeather(this, requestApi);
        this._drawerSectionTops = { home: 0 };
        this._failedAvatarUrls = {};
        this._lastStableAvatarUrl = normalizeAvatarUrl(this.data.user?.avatarUrl) || DEFAULT_AVATAR;
      }
      this.syncHomeNavLayout();
      this.syncPageData();
      this.startClockTicker();
      this.restartEnterAnimation();
      if (firstEntry || options.refresh) {
        this.loadHomeDashboard({ silentFailure: !firstEntry, allowAutoPendingDialog: true });
        this.syncHomeProfileAvatar();
        this.ensureHomeLocation({ source: firstEntry ? 'enter' : 'show' });
      }
      if (this._pendingDialogReadyAt) this._pendingDialogReadyAt = Date.now() + INITIAL_PENDING_DIALOG_DELAY_MS;
      this.queueInitialPendingDialog();
      if (this._homeWeather) {
        this._homeWeather.show();
        if (this._homeReady) this._homeWeather.measure();
      }
      this.queueDrawerSectionMetrics();
      return true;
    })().finally(() => { if (this._homeEntryTask === task) this._homeEntryTask = null; });
    this._homeEntryTask = task;
    return task;
  },

  retryAuth() {
    return this.ensureHomeReady({ force: true, refresh: true });
  },

  onReady() {
    this._homeReady = true;
    if (this._homeInitialized) this.restartEnterAnimation();
    // 与自动搜索抽屉一致，先等首屏渲染和导航转场，再尝试自动提示。
    this._pendingDialogReadyAt = Date.now() + INITIAL_PENDING_DIALOG_DELAY_MS;
    this.queueInitialPendingDialog();
    this.queueDrawerSectionMetrics(120);
    if (this._homeWeather) {
      this._homeWeather.measure();
    }
  },

  onHide() {
    logHomeDebug('onHide');
    this._homePageVisible = false;
    if (this._initialPendingDialogTimer) {
      clearTimeout(this._initialPendingDialogTimer);
      this._initialPendingDialogTimer = null;
    }
    this.closeMyPendingDialog({ immediate: true });
    this.closeLogoutDialog({ immediate: true });
    this.stopClockTicker();
    if (this._homeWeather) this._homeWeather.hide();
    this.closeDrawer({ immediate: true });
  },
```

### E · 补充：卸载取消时钟与动画timer

证据：`Senparc.Weixin.WxOpen.AppDemo/pages/Home/Home.js:1149–1193`；原文件SHA256=`d6afb18fad76d8f2a2ada15f6f03a560e44f5d027ff6a5feb0367e6a65e46895`。

```javascript
  onUnload() {
    this._disposed = true;
    logHomeDebug('onUnload');
    this._homePageVisible = false;
    this._pendingDialogAnimationId = (this._pendingDialogAnimationId || 0) + 1;
    if (this._initialPendingDialogTimer) {
      clearTimeout(this._initialPendingDialogTimer);
      this._initialPendingDialogTimer = null;
    }
    this.stopClockTicker();
    if (this._homeWeather) this._homeWeather.dispose();
    if (this._pendingDialogEnterTimer) {
      clearTimeout(this._pendingDialogEnterTimer);
      this._pendingDialogEnterTimer = null;
    }
    if (this._pendingDialogCloseTimer) {
      clearTimeout(this._pendingDialogCloseTimer);
      this._pendingDialogCloseTimer = null;
    }
    if (this._pendingDialogNavigateTimer) {
      clearTimeout(this._pendingDialogNavigateTimer);
      this._pendingDialogNavigateTimer = null;
    }
    this._logoutDialogAnimationId = (this._logoutDialogAnimationId || 0) + 1;
    if (this._logoutDialogEnterTimer) {
      clearTimeout(this._logoutDialogEnterTimer);
      this._logoutDialogEnterTimer = null;
    }
    if (this._logoutDialogCloseTimer) {
      clearTimeout(this._logoutDialogCloseTimer);
      this._logoutDialogCloseTimer = null;
    }
    if (this._drawerEnterTimer) {
      clearTimeout(this._drawerEnterTimer);
      this._drawerEnterTimer = null;
    }
    if (this._drawerCloseTimer) {
      clearTimeout(this._drawerCloseTimer);
      this._drawerCloseTimer = null;
    }
    if (this._drawerMetricsTimer) {
      clearTimeout(this._drawerMetricsTimer);
      this._drawerMetricsTimer = null;
    }
  },
```

### E · 补充：刷新失败反馈与接口字段如何写回显示数据

证据：`Senparc.Weixin.WxOpen.AppDemo/pages/Home/Home.js:1355–1433`；原文件SHA256=`d6afb18fad76d8f2a2ada15f6f03a560e44f5d027ff6a5feb0367e6a65e46895`。

```javascript
  openProfile() {
    wx.navigateTo({ url: '/pages/Profile/PersonalInfo/PersonalInfo' });
  },

  openWorkCalendar() {
    wx.navigateTo({ url: '/pages/Apply/quickapply/Calendar/Calendar' });
  },

  refreshMockData() {
    this.restartEnterAnimation();
    this.syncPageData();
    this.loadHomeDashboard({
      force: true,
      showSuccessToast: true
    });
  },

  async loadHomeDashboard(options = {}) {
    const { force = false, showSuccessToast = false, silentFailure = false, allowAutoPendingDialog = false } = options;
    const sessionId = auth.getSessionId();
    if (!sessionId) return null;
    const selection = this._dashboardSelection = (this._dashboardSelection || 0) + 1;
    const viewToken = cache.captureContext();
    try {
      const result = await cache.getOrLoad('dashboard', {}, async () => {
        const response = await requestApi(DASHBOARD_ENDPOINT, { sessionId }, 'POST');
        if (!response || !response.success || !response.data) {
          const error = new Error((response && response.msg) || '获取首页数据失败');
          error.result = response || {};
          throw error;
        }
        return response.data;
      }, { force });
      if (this._disposed || selection !== this._dashboardSelection || result.status !== 'fresh' || !cache.isCurrent(result.token)) return null;
      this.applyHomeDashboard(result.value, result.fetchedAt);
      if (allowAutoPendingDialog && !this._initialPendingDialogHandled) this.queueInitialPendingDialog();
      if (showSuccessToast) wx.showToast({ title: '已刷新', icon: 'none' });
      return result.value;
    } catch (error) {
      if (this._disposed || selection !== this._dashboardSelection || !cache.isCurrent(viewToken)) return null;
      const result = error.result || {};
      if (result.resultType === 'session_invalid' || result.resultType === 'bind_required') {
        auth.handleUnauthorized({ route: '/pages/Home/Home', message: result.msg || '请重新登录' });
      } else if (!silentFailure) wx.showToast({ title: error.message || '网络异常，请稍后重试', icon: 'none' });
      return null;
    }
  },

  applyHomeDashboard(payload = {}, fetchedAt) {
    const context = payload.context || {};
    const pendingData = payload.pendingCards || {};
    const heroStats = payload.heroStats || {};
    const moduleCounts = payload.moduleCounts || {};
    const pendingCards = applyPendingCardData(PENDING_CARD_TEMPLATES, pendingData);
    const nextHeroStats = buildHeroStats(pendingCards, heroStats, moduleCounts);
    const quickActions = applyQuickActionData(QUICK_ACTION_TEMPLATES, moduleCounts);
    const moduleGroups = applyModuleBadgeData(MODULE_GROUP_TEMPLATES, moduleCounts, pendingData);

    syncDashboardStorage(context, fetchedAt);
    this._dashboardData = {
      context,
      pendingData,
      heroStats,
      moduleCounts
    };

    this.setData({
      user: readUserProfile(),
      pendingCards,
      heroStats: nextHeroStats,
      quickActions,
      moduleGroups,
      // 旧页顶栏提供值班姓名和电话；集中在首页导航抽屉，值只取正常接口上下文。
      techSupportLabel: [context.techSupportName, context.techSupportPhone].filter(Boolean).join(' ') || '暂无值班信息'
    });

    this.syncPageData();
    this.queueDrawerSectionMetrics();
  },
```

### E · 补充：退出确认后的状态与防重入

证据：`Senparc.Weixin.WxOpen.AppDemo/pages/Home/Home.js:1728–1746`；原文件SHA256=`d6afb18fad76d8f2a2ada15f6f03a560e44f5d027ff6a5feb0367e6a65e46895`。

```javascript
  confirmLogout() {
    // 双击保护：清理与跳转只执行一次
    if (this._logoutBusy) {
      return;
    }
    this._logoutBusy = true;
    this.closeLogoutDialog({ immediate: true });
    this.closeDrawer({ immediate: true });

    // 复用缓存/身份清理与登录页跳转，保证与登录过期链路一致
    auth.clearLoginState();
    auth.redirectToLogin({ route: auth.HOME_PAGE, returnTo: auth.HOME_PAGE }).then((opened) => {
      if (!opened && !this._disposed) {
        this.setData({ authState: 'unauthenticated', authMessage: '已退出登录，请重新登录' });
      }
    }).finally(() => {
      this._logoutBusy = false;
    });
  },
```

### E · 补充：Home实际调用的鉴权状态与登录跳转分支

证据：`Senparc.Weixin.WxOpen.AppDemo/utils/auth.js:344–363`；原文件SHA256=`e511cc1be2960e8b780c90690bae637b81e2c50ca0c363b27601c2af87d83a04`。

```javascript
async function ensureAuthorizedPage(options = {}) {
  const isCurrent = () => !options.isCurrent || options.isCurrent();
  if (!isCurrent()) return false;
  // 命中本次运行的成功结果时不先切到 checking，避免 wx:if 拆掉已挂载内容。
  if (options.onStateChange && (options.force || !getReusableSessionResult())) {
    options.onStateChange({ status: 'checking', msg: '正在检测登录状态...' });
  }
  const result = await checkSession({ force: !!options.force });
  if (!isCurrent() || result.status === 'discarded' || !isCurrentSession(result.context)) return false;
  if (options.onStateChange) options.onStateChange(result);
  if (result.status === 'authenticated') return true;
  if (result.status === 'unauthenticated') {
    if (!isPublicPage(options.route || getCurrentRoute()) || options.returnTo) {
      const opened = await redirectToLogin({ ...options, message: result.msg, context: result.context });
      if (!opened && isCurrent() && isCurrentSession(result.context) && getCurrentRoute() !== LOGIN_PAGE && options.onStateChange) {
        options.onStateChange({ status: 'unavailable', msg: '登录页打开失败，请重试' });
      }
    }
  } else if (!options.onStateChange) notifyUnavailable(result.msg);
  return false;
```

### E · 补充：缩略图256px版本1的URL公式；不含真实域名

证据：`Senparc.Weixin.WxOpen.AppDemo/utils/avatar.js:127–138`；原文件SHA256=`4b49ad7f1340535ea4c9f6cdebb477b006375d3b3d23cbccab4d53ff96e66ab1`。

```javascript
function buildAvatarThumbnailUrl(managedPath, baseUrl = getApiBaseUrl()) {
  const pathParam = String(managedPath || '').replace(/^\/+/, '');
  if (!pathParam) {
    return '';
  }

  const query =
    `path=${encodeURIComponent(pathParam)}` +
    `&size=${AVATAR_THUMBNAIL_SIZE}` +
    `&v=${AVATAR_THUMBNAIL_VERSION}`;

  return joinApiUrl(`${AVATAR_THUMBNAIL_API}?${query}`, baseUrl);
```

### E · 补充：真实头像的缓存优先和失败保留外部源

证据：`Senparc.Weixin.WxOpen.AppDemo/utils/avatar.js:224–250`；原文件SHA256=`4b49ad7f1340535ea4c9f6cdebb477b006375d3b3d23cbccab4d53ff96e66ab1`。

```javascript
function normalizeAvatarUrl(value, baseUrl = getApiBaseUrl()) {
  const normalizedUrl = normalizeAvatarSourceUrl(value, baseUrl);
  if (!normalizedUrl || normalizedUrl === DEFAULT_AVATAR) {
    return normalizedUrl || DEFAULT_AVATAR;
  }

  if (!localIconCache.isRemoteIcon(normalizedUrl)) {
    return normalizedUrl;
  }

  return localIconCache.getCachedIconPath(normalizedUrl) || normalizedUrl;
}

function resolveAvatarUrl(value, baseUrl = getApiBaseUrl()) {
  const normalizedUrl = normalizeAvatarSourceUrl(value, baseUrl);
  if (!normalizedUrl) {
    return Promise.resolve(DEFAULT_AVATAR);
  }

  if (normalizedUrl === DEFAULT_AVATAR || !localIconCache.isRemoteIcon(normalizedUrl)) {
    return Promise.resolve(normalizedUrl);
  }

  // 头像缩略图使用 256KB 上限（缓存层也会按 URL 自动识别）
  return localIconCache.resolveLocalIcon(normalizedUrl, {
    isAvatar: true,
    maxBytes: localIconCache.MAX_FILE_BYTES_AVATAR
```

## F. 覆盖与自检结果

### F.1 提取数量与原文一致性

- 原样全文保留 **5份WXSS、2292行**；去注释后花括号计 **417个样式/媒体/关键帧块**；递归为 **399个叶规则、1593条声明**。叶规则包括font-face与关键帧step，不能误称为“399个唯一有效选择器”。
- 完整保留 **16个@keyframes**：pending-dot-morph-0/1/2/3、auth-state-spin、sky-reveal、sky-conceal、sky-cloud-arrive、sky-cloud-depart、sky-cloud-flight、sky-rain-fall、sky-snow-fall、sky-splash、sky-ripple、sky-mist-drift、sky-lightning-strike。全部原始frame百分比、transform/opacity、动画时长/曲线/delay/fill见B与E，不省略成摘要。
- C节覆盖 **250条含颜色声明**，包括多层渐变与阴影原串；JS动态颜色/尺寸/滤镜/透明度的所有计算仍以E原文及01主文级联状态表为准。
- 当前完整WXML **3份**：Home 13个wx:if+1个wx:else；天气18个wx:if；auth-state6个wx:if+1个wx:elif（其中pageMode分支不是当前Home状态）。
- 显示结构覆盖 **9分组、61模块磁贴、8快捷、3统计、4待办、10侧栏项、7种本人待办候选**；活动自定义组件 **2个**，Home WXS **0个**，底部TabBar/custom-tab-bar **0个**。
- 原始出处A表按完整源文件SHA256登记；每段代码均已按所示行范围逐字比对当前文件，不以“摘录大致等同”通过。这里不包含其他业务页面样式。

### F.2 资源闭包与副本

- **41份资源 / 1,765,240字节（1.683 MiB）**：31天气图（PNG/JPG）、8快捷PNG、1匿名默认头像PNG、1原内嵌WOFF2无损解码副本。完整原路径/复制路径/用途/尺寸/格式/字节/64位SHA256清单在01主文第12.2节。
- 40张图片全部可解码；每个直接副本与源逐字节一致、SHA256一致；字库副本与HomeIcons.wxss当前base64解码结果一致。PNG/JPG/WOFF2均未转码、改画或删减变体。
- 使用当前纯函数对 **11场景×4命名时段=44组合** 验证：180次素材引用组成31张唯一天气资源，源与复制路径均存在，getAssetGroups返回集未超出buildViewState资产集；四命名时段分别验证morning/noon/evening/night。该计算不启动UI、不使用真实业务数据，不是真机播放证明。
- 图像附加元数据检查未发现用户/定位/凭据字段；原匿名默认头像只有色彩元数据，JPG仅通用渐进编码信息。
- 未复制真实用户头像或字体栈中的系统字体；没有把外链资源宣称为本地齐全。

### F.3 编码与工作区边界

- 两份Markdown为UTF-8无BOM、有尾换行、无U+FFFD；源码块保持原始声明（已有JS Unicode/正则转义只原样引用），未新增转义选择器或损坏WXML结构。
- 原始WXML/JSON/WXSS/JS只读取/摘录，不编辑、不格式化；Home及其当前依赖的git diff为空，既有用户业务改动保留。
- 最终只读验证通过：42个原文块/23个源文件的哈希与行内容一致；11份相关JS的node --check通过，4份完整JSON解析通过，3份完整WXML标签闭合通过；两份Markdown围栏成对，41份资产源/副本SHA256与字节一致，44种天气组合闭包通过。这些检查不等于小程序真机编译或像素验收。
- 起始目标目录与两目标文件均不存在，因此新建无旧文件可备份；只写本代理文档和assets/home，无项目规则或其他代理文档改动；未git add/commit/branch。
- 根.gitignore第4行通配规则忽略本交付目录；本次仅文件交付、不纳入版本，遵照总控要求未修改.gitignore或暂存索引。

### F.4 仍未验证的宿主渲染边界

- 未连接微信开发者工具、未启动server、未生成HTML/UI稿或新预览、未访问旧design-previews、未连接数据库/真实接口或收集真实账号标识。
- 未实测状态栏/胶囊实际几何、OS字体回退/中文baseline、rpx每值舍入及DPR对齐、组件字体隔离、aspectFill裁剪、PNG/JPG色彩管理与解码、blur/Backdrop Root合成性能、真实设备帧时序、reduced-motion媒体查询支持、系统wx.showModal/定位权限框外观、微信/HarmonyOS返回拦截、分包上传/线上可达性。
- 不能静态确认真实角色/区域计数、长姓名/电话/部门文本、真实头像、日出日落/天气返回、网络或配额条件、用户系统主题/辅助功能设置。主文没有用虚构数据或新视觉填平这些未知。
- 当前reduced-motion的fair入场base高特异性仍保留1800ms+400ms延迟；本人待办/退出面板声明300ms但260ms卸载。这些均按级联/JS实际值记录，不做修复。

