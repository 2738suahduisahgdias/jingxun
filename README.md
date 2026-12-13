# 镜寻 2.0 · macOS 本机版

面向个人剪辑素材库。监听 127.0.0.1:17864。工作台包括目录、搜索、标签、图谱、音乐、视频清理、播放器和访达定位。保留原有的演练入口，部分创作与设备操作仍是演示。

## 开发检查

使用 Python 3.12 和 Node.js，执行 `python3.12 -B verify.py`。它会编译检查源码，生成离线页面并检查组合后的脚本。可直接打开 镜寻Demo工程/preview.html 检查界面。预览只有占位数据，不会连接个人素材库。

## 已有库部署

这是已部署工作台的脱敏代码快照。仓库不含原片、封面、歌单、个人路径、模型、数据库、原始需求快照和登录项。示例目录及项目名称经过替换。不要用仓库副本直接覆盖现有工作目录。

1. 在 macOS 安装 Xcode 命令行工具、Python 3.12、FFmpeg 和 pkg-config。用 python3.12 -m pip install -r 镜寻/requirements.txt --target 镜寻/.packages 安装依赖。部分工具使用 /usr/local/bin。
2. 运行 make native 编译探测、目录监听和废纸篓辅助程序。按本机配置还原音乐目录、硬盘别名以及镜寻/models 和镜寻Demo工程/D06/models 下的 ONNX 模型与校验文件。
3. 在本机私有工作副本还原 paths.json、sample.sqlite、audio.json、D04/waveforms.json、D05 和 D06 目录中的索引及代理映射、D07 比对数据。将原库页面的 DATA 对象保存在镜寻Demo工程/private.json，或保留原 D03 基线。仅使用相互匹配的备份。
4. 在镜寻Demo工程下执行 python3.12 -B bundle.py --publish，确认没有第二个服务，再执行 python3.12 -E -B -s demo_server.py。检查 /health。启动后会自动索引可访问的本地视频，请勿将服务转发到公网。

当前代码依赖初始样本和本机模型。没有私有运行数据时只提供离线预览和源码检查，暂不支持新 Mac 从零安装完整库。GitHub 也不备份浏览器本地的草稿、收藏或项目。
