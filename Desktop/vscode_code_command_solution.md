# VS Code `code` 命令安装与权限问题解决方案（Mac）

在 Mac 上安装 VS Code 的 `code` 命令时，可能会遇到以下报错：

```
EACCES: permission denied, unlink '/usr/local/bin/code'
```

这说明你没有权限在 `/usr/local/bin` 下写入。解决方法如下：

---

## 方法 1：在 `/usr/local/bin` 下创建符号链接（Intel Mac 常用）

```bash
sudo ln -s "/Applications/Visual Studio Code.app/Contents/Resources/app/bin/code" /usr/local/bin/code
```

👉 执行时需要输入 Mac 登录密码。执行完后，你就能在终端使用 `code` 命令。

---

## 方法 2：在 `/opt/homebrew/bin/` 下创建符号链接（Apple Silicon M 系列推荐）

```bash
sudo ln -s "/Applications/Visual Studio Code.app/Contents/Resources/app/bin/code" /opt/homebrew/bin/code
```

---

## 验证安装是否成功

运行：

```bash
which code
```

如果输出 `/usr/local/bin/code` 或 `/opt/homebrew/bin/code`，说明安装成功。

---

## 使用示例

进入任意项目文件夹后，运行：

```bash
code .
```

这会在 VS Code 中打开当前目录。

---

✅ 这样，你就可以在终端里方便地用 `code` 命令打开文件夹或文件了！
