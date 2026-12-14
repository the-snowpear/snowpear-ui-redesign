# 降采样说明

为控制交接包体积，对以下图片在**交接包副本内**做了等比降采样（最长边不超过 1920px，JPG 质量 85）。
原始文件仍在原项目中，未做任何修改。列出的文件均为主页/首页大图，视觉信息保留完整。

路径 | 原始尺寸 | 原始大小 | 打包后大小
---|---|---|---
TQM/assets/img/hero8.jpg | 1500x2248 → 1281x1920 | 104.1 MB | 0.19 MB
TQM/assets/img/traning1.png | 3999x2617 → 1920x1256 | 20.6 MB | 5.42 MB
TQM/assets/img/traning2.png | 3985x2573 → 1920x1240 | 14.8 MB | 3.82 MB
TQM/assets/img/traning3.png | 3985x2617 → 1920x1261 | 15.4 MB | 3.96 MB
TQM/assets/img/traning4.png | 2991x3509 → 1637x1920 | 18.8 MB | 6.15 MB
TQM/assets/img/traning5.png | 3981x2617 → 1920x1262 | 15.1 MB | 3.90 MB

## 仅重压缩（尺寸不变，体积过大）

路径 | 尺寸 | 原始大小 | 打包后大小
---|---|---|---
TQM/assets/img/banner2.png | 900x997 | 104.1 MB | 1.26 MB
TQM/assets/img/traning1.png | 1920x1256 | 5.4 MB | 5.42 MB
TQM/assets/img/traning2.png | 1920x1240 | 3.8 MB | 3.82 MB
TQM/assets/img/traning3.png | 1920x1261 | 4.0 MB | 3.96 MB
TQM/assets/img/traning4.png | 1637x1920 | 6.1 MB | 6.15 MB
TQM/assets/img/traning5.png | 1920x1262 | 3.9 MB | 3.90 MB
