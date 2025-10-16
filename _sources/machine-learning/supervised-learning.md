# 监督学习

监督学习是机器学习中最常见的类型，它使用带标签的数据来训练模型。

## 核心思想

监督学习的目标是学习一个函数 $f: X \rightarrow Y$，将输入 $X$ 映射到输出 $Y$。

$$
\hat{y} = f(x; \theta)
$$

其中 $\theta$ 是模型参数，通过最小化损失函数来学习。

## 主要算法

### 1. 线性回归（Linear Regression）

最简单的回归算法，假设输入和输出之间存在线性关系。

**模型方程**：
$$
y = w_1x_1 + w_2x_2 + ... + w_nx_n + b
$$

**应用场景**：
- 房价预测
- 销售预测
- 趋势分析

### 2. 逻辑回归（Logistic Regression）

用于二分类问题的算法。

**模型方程**：
$$
P(y=1|x) = \frac{1}{1 + e^{-(wx + b)}}
$$

**应用场景**：
- 疾病诊断
- 垃圾邮件检测
- 信用评分

### 3. 决策树（Decision Tree）

基于树结构的分类和回归方法。

**优点**：
- 易于理解和解释
- 可以处理非线性关系
- 不需要特征归一化

**缺点**：
- 容易过拟合
- 对噪声敏感

### 4. 支持向量机（SVM）

寻找最优超平面来分离不同类别的数据。

**核心思想**：
- 最大化分类间隔
- 使用核技巧处理非线性问题

### 5. 随机森林（Random Forest）

集成多个决策树的方法。

**优点**：
- 减少过拟合
- 提高预测准确性
- 可以评估特征重要性

## 模型评估

### 分类问题指标

- **准确率（Accuracy）**：正确预测的比例
- **精确率（Precision）**：预测为正的样本中真正为正的比例
- **召回率（Recall）**：真实为正的样本中被正确预测的比例
- **F1 分数**：精确率和召回率的调和平均

### 回归问题指标

- **均方误差（MSE）**：预测值与真实值差的平方的平均
- **平均绝对误差（MAE）**：预测值与真实值差的绝对值的平均
- **R² 分数**：模型解释方差的比例

## 实践建议

```{tip}
1. 始终将数据分为训练集、验证集和测试集
2. 使用交叉验证评估模型性能
3. 注意过拟合和欠拟合问题
4. 选择合适的评估指标
5. 进行特征工程以提高模型性能
```

## 代码示例

```python
from sklearn.linear_model import LogisticRegression
from sklearn.model_selection import train_test_split
from sklearn.metrics import accuracy_score

# 分割数据
X_train, X_test, y_train, y_test = train_test_split(X, y, test_size=0.2)

# 训练模型
model = LogisticRegression()
model.fit(X_train, y_train)

# 预测和评估
y_pred = model.predict(X_test)
accuracy = accuracy_score(y_test, y_pred)
print(f"准确率: {accuracy:.2f}")
```
