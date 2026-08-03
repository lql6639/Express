// 导入 express
const express = require('express')
// 创建 web 服务器
const app = express()

// 必须在配置 cors 中间件之前，配置 JSONP 的接口
app.get('/api/jsonp', (req, res) => {
  // 得到发送到服务器的回调函数的名称
  const funName = req.query.callback
  // 拼接一个合法的 JS 脚本代码，调用客户端的回调函数，并把数据作为实参传递给客户端的回调函数
  const scriptStr = `${funName}(${JSON.stringify({
    status: 0,
    success: true,
    data: {
      name: '刘六',
      age: 24
    },
    message: `Get ${req.url} success. 请求到达服务器的时间是：${req.startTime}`
  })})`
  // 把拼接好的 JS 脚本代码响应给客户端浏览器执行
  res.send(scriptStr)
})

// 在路由之前，配置 cors 跨域资源共享的中间件，解决接口跨域的问题

// 导入 cors
const cors = require('cors')
// 调用 cors 配置中间件
app.use(cors())

// 配置解析表单数据的中间件

// 解析JSON格式的请求体 使用 req.body 获取客户端发送过来的JSON格式的数据
app.use(express.json())
// 解析URL编码的请求体 使用 req.body 获取客户端发送过来的URL编码格式的数据
app.use(express.urlencoded({ extended: true }))

// 全局生效的中间件
app.use((req, res, next) => {
  // 获取请求到达服务器的时间
  req.startTime = Date.now()
  console.log(`收到 ${req.method} 请求，路径是 ${req.url}，请求到达服务器的时间是：${req.startTime}`)
  // 继续向后匹配路由
  next()
})

// 导入路由模块
const router = require('./router')
// 注册路由模块
app.use('/api', router)

// 全局生效的错误处理中间件
app.use((err, req, res, next) => {
  console.log('发生了错误：' + err.message)
  res.send('Error：' + err.message)
})

// 启动服务器
app.listen(80, () => {
  console.log('Server is running on http://127.0.0.1')
})
