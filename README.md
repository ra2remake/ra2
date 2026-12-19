# 原版国家与单位 MOD

`index.ts` 导出 `roster` 与 `mapSource`，标识 `ww:ra2`。需要 `ww:mechanics`。`simulation.json` 是规范化的国家、产品、单位、武器和玩法定义，独立于美术。`maps/index.json` 索引冰天雪地、北极圈、湖泊之战、城市突击战。每张地图正文位于 `maps/<hash>.json.gz`，按本地数据单独复制。对应图像和地形预览在 `assets/ra2`。

在父目录运行 `npm run simulate -- ra2 xmp08t2 600`。只需要原版时，取本包和基础玩法的 simulation 数据，叠加选中地图，由 `buildWorld` 构建。扩展单位不应直接写回原版。

## 构建与迁移

包名 `@ra2remake/ra2`。声明的运行和类型依赖包括 `@ra2remake/engine`、`@ra2remake/mechanics`。使用 Node.js 22 以上版本和 npm。多库工作区先在根目录执行 `npm ci` 和 `npm run build`。单独迁移时保留源码层级，将内部依赖按包名放入目标 npm workspace，先构建依赖，再在本库运行 `npm run build`。`dist` 提供 ESM，导入路径使用 `.js`。

本库有独立的 Git 历史，允许通过 npm 发布代码和规则，官方地图正文与媒体不进入发布包。迁移时核对依赖版本和本地资源，发布前检查授权及 `npm pack --dry-run` 清单。
