// 导入 express
const express = require('express')
// 创建路由对象
const router = express.Router()

// 挂载具体的路由
router.get('/get', (req, res) => {
  // 获取客户端通过查询字符串，发送到服务器的数据
  const query = req.query
  res.send({
    status: 0,
    success: true,
    data: query,
    message: `Get ${req.url} success. 请求到达服务器的时间是：${req.startTime}`
  })
})
router.post('/post', (req, res) => {
  // 获取客户端通过请求体，发送到服务器的 URL-encoded 数据
  const body = req.body
  res.send({
    status: 0,
    success: true,
    data: body,
    message: `POST ${req.url} success. 请求到达服务器的时间是：${req.startTime}`
  })
})
router.delete('/delete', (req, res) => {
  // 获取客户端通过查询字符串，发送到服务器的数据
  const query = req.query
  res.send({
    status: 0,
    success: true,
    data: query,
    message: `DELETE ${req.url} success. 请求到达服务器的时间是：${req.startTime}`
  })
})

// 挂载错误的路由
router.get('/password', (req, res) => {
  throw new Error('服务器内部发生了错误，获取用户密码失败！')
  res.send({
    status: 1,
    success: false,
    data: null,
    message: `Get ${req.url} failed. 请求到达服务器的时间是：${req.startTime}`
  })
})

// 向外共享路由对象
module.exports = router
