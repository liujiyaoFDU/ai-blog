# 无监督学习

无监督学习从无标签的数据中发现隐藏的模式和结构，是机器学习中非常重要的一类方法。

## 核心思想

与监督学习不同，无监督学习没有明确的目标输出，而是试图发现数据的内在结构。

## 主要方法

### 1. 聚类（Clustering）

将相似的数据点分组在一起。

#### K-Means 聚类

**算法步骤**：
1. 随机初始化 K 个聚类中心
2. 将每个数据点分配到最近的聚类中心
3. 更新聚类中心为该类所有点的均值
4. 重复步骤 2-3 直到收敛

**应用场景**：
- 客户分群
- 图像分割
- 文档聚类

```python
from sklearn.cluster import KMeans

# 创建 K-Means 模型
kmeans = KMeans(n_clusters=3)
kmeans.fit(X)

# 获取聚类标签
labels = kmeans.labels_
centers = kmeans.cluster_centers_
```

#### 层次聚类（Hierarchical Clustering）

**特点**：
- 构建聚类的树状结构
- 可以选择不同层次的聚类数量
- 不需要预先指定聚类数量

#### DBSCAN

**优点**：
- 可以发现任意形状的聚类
- 能够识别噪声点
- 不需要预先指定聚类数量

### 2. 降维（Dimensionality Reduction）

减少数据的特征数量，同时保留重要信息。

#### 主成分分析（PCA）

**核心思想**：
找到数据方差最大的方向，将数据投影到这些方向上。

**应用**：
- 数据可视化
- 特征提取
- 噪声过滤

```python
from sklearn.decomposition import PCA

# 将数据降到 2 维
pca = PCA(n_components=2)
X_reduced = pca.fit_transform(X)

# 查看解释的方差比例
print(f"解释方差比: {pca.explained_variance_ratio_}")
```

#### t-SNE

**特点**：
- 非线性降维方法
- 特别适合可视化
- 能够保留局部结构

**使用场景**：
- 高维数据可视化
- 探索性数据分析

### 3. 异常检测（Anomaly Detection）

识别与正常数据显著不同的样本。

**方法**：
- Isolation Forest
- One-Class SVM
- Local Outlier Factor (LOF)

**应用场景**：
- 欺诈检测
- 网络入侵检测
- 设备故障检测

## 聚类评估

由于没有真实标签，评估聚类质量更具挑战性。

### 内部评估指标

- **轮廓系数（Silhouette Score）**：衡量聚类的紧密度和分离度
- **Davies-Bouldin 指数**：簇内距离与簇间距离的比值
- **Calinski-Harabasz 指数**：簇间方差与簇内方差的比值

### 外部评估指标（当有参考标签时）

- **调整兰德指数（Adjusted Rand Index）**
- **归一化互信息（Normalized Mutual Information）**

## 实践建议

```{warning}
无监督学习的结果需要仔细解释和验证：
- 不同的初始化可能导致不同的结果
- 需要尝试不同的参数设置
- 结果应该结合领域知识进行验证
- 可视化是理解结果的重要工具
```

## 应用案例

### 1. 客户细分

使用聚类算法将客户分为不同群体：
- 高价值客户
- 潜力客户
- 流失风险客户

### 2. 推荐系统

通过发现相似用户或物品来提供推荐：
- 协同过滤
- 基于内容的推荐

### 3. 数据压缩

使用降维技术减少存储空间：
- 图像压缩
- 特征选择

## 完整示例

```python
import numpy as np
from sklearn.cluster import KMeans
from sklearn.preprocessing import StandardScaler
import matplotlib.pyplot as plt

# 标准化数据
scaler = StandardScaler()
X_scaled = scaler.fit_transform(X)

# 使用肘部法则选择最佳 K 值
inertias = []
K_range = range(1, 11)
for k in K_range:
    kmeans = KMeans(n_clusters=k, random_state=42)
    kmeans.fit(X_scaled)
    inertias.append(kmeans.inertia_)

# 绘制肘部曲线
plt.plot(K_range, inertias, 'bo-')
plt.xlabel('聚类数量 K')
plt.ylabel('簇内平方和')
plt.title('肘部法则')
plt.show()
```
