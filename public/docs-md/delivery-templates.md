# 项目交付模板目录

状态：基础指南

规划问题定义、架构决策、评测、上线和复盘模板。

## 框架位置

[![项目交付模板目录局部知识框架](/diagrams/articles/delivery-templates.svg)](/diagrams/articles/delivery-templates.svg)


## 模板如何使用

模板用于推动决定并保存证据，不是为了把空格填满。每份材料有版本、责任人、审核状态、日期和证据链接；尚未验证的项写“待验证”，禁止提前填“通过”。下面的模板可直接下载，填写合成示例或在授权环境内替换。

## 模板目录与使用时机

| 模板 | 使用时机 | 最少应回答的问题 |
| --- | --- | --- |
| [一页问题定义](/templates/problem-brief.xlsx) | 启动前 | 为谁解决什么、证据是什么、排除什么 |
| [架构决策 ADR](/templates/architecture-decision.xlsx) | 关键设计 | 选项、证据、代价与重审条件 |
| [原型实验记录](/templates/experiment-record.xlsx) | 技术验证 | 假设、对照、停止条件与结论 |
| [指标与评测计划](/templates/evaluation-plan.xlsx) | 试点前 | 分母、样本、阈值、评分与版本 |
| [上线检查清单](/templates/release-checklist.xlsx) | 发布前 | 权限、降级、回退和责任是否验证 |
| [验收移交记录](/templates/handover.xlsx) | 交接时 | 谁接手、能否恢复、遗留如何关闭 |
| [故障复盘](/templates/incident-review.xlsx) | 恢复后 | 影响、时间线、根因、改进与复测 |

## 示例：评测证据如何填写

```text
对象：售后回复草稿 v0.1（合成示例）
样本：evaluation-seed.json，20 条教学种子
当前验证：离线关键词检索与版本/租户过滤
尚未验证：模型生成、引用忠实度、真实身份与缓存撤权
结论：可用于课堂演示，不构成生产验收通过
下一步：扩充样本并接入真实权限与模型回归
```

## 证据组织

建议按 problem、design、implementation、evaluation、release、handover、retrospective 组织项目目录。文件名包含对象和版本，证据使用相对稳定的地址；截图之外保留输入、输出、配置和测试方法。

公开仓库只保存合成或批准脱敏材料。真实验收签名、客户日志和账号信息留在授权系统，公开模板仅保留结构与示例。

## 评审与维护

审查模板是否帮助做决定：缺少负责人意味着无人承接；没有失败门槛意味着不能阻断；没有证据意味着无法复核。项目结束后删除无用字段、增加实际遗漏的判断，但保留历史版本以解释当时的决定。

下一步阅读[知识治理](/docs/knowledge-governance/)与[端到端实战](/docs/capstone-project/)。

## 行业练习与进阶工作簿

工作簿保存为可编辑的 Excel 文件。蓝色区域用于填写记录或调整合成参数。练习中的组织、数据和阈值均为教学示例，按自己的项目证据和批准条件填写。

| 工作簿 | 用途 |
| --- | --- |
| [行业实战](/templates/industry-labs.xlsx) | 制造、金融、医疗文书和政务材料预检的合成样本、评审与交接 |
| [评测共创](/templates/eval-co-design.xlsx) | 从访谈证据到样本、评分与回归 |
| [试点经济性](/templates/pilot-economics.xlsx) | 输入采用率、复核时间、成本与评估窗口，比较三种情形 |
| [阶段与依赖](/templates/delivery-gates.xlsx) | 六阶段关口、并行依赖与批准证据 |
| [产品发现与路线图](/templates/product-discovery.xlsx) | 合并跨客户证据、记录方案取舍和上线后复访 |
| [交付能力评分](/templates/competency-rubric.xlsx) | 结构化项目练习、证据锚点和成长计划 |
| [逐份资料来源对照](/templates/source-crosswalk.xlsx) | 查看 29 份 Markdown、配对 PDF 和站内采用去向 |

## 参考阅读与使用边界

- [GitHub Actions 官方说明](https://docs.github.com/en/actions/get-started/understand-github-actions)：相关概念与方法的延伸阅读，访问核验日期 2026-10-14。本站练习、流程与指标为自主编排，不属于来源机构认证。
- [学习路线](/docs/knowledge-map/) · [项目实战](/docs/capstone-project/) · [可下载模板](/docs/delivery-templates/)

本页为基础指南；生产操作需结合实际版本、授权环境与审核证据验证。
