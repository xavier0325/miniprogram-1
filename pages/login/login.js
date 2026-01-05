import Http from "../../utils/http.js";

Page({

  /**
   * 页面的初始数据
   */
  data: {
    username: '',
    password: ''
  },
  async handleSubmit() {
    const { username, password } = this.data;
    if (!username) {
      wx.showToast({
        title: "请输入账号",
        icon: "none",
      });
      return;
    }
    if (!password) {
      wx.showToast({
        title: "请输入密码",
        icon: "none",
      });
      return;
    }
    try {
      const res = await Http.post('/user/login', {
        username,
        password
      });
      if (res.code === 200) {
        wx.relaunch({
          url: '/pages/index/index',
        })
      }
    } catch (error) {
      wx.showToast({
        title: '登录失败',
        icon: "none",
      });
    }
  },

  /**
   * 生命周期函数--监听页面加载
   */
  onLoad(options) {

  },

  /**
   * 生命周期函数--监听页面初次渲染完成
   */
  onReady() {

  },

  /**
   * 生命周期函数--监听页面显示
   */
  onShow() {

  },

  /**
   * 生命周期函数--监听页面隐藏
   */
  onHide() {

  },

  /**
   * 生命周期函数--监听页面卸载
   */
  onUnload() {

  },

  /**
   * 页面相关事件处理函数--监听用户下拉动作
   */
  onPullDownRefresh() {

  },

  /**
   * 页面上拉触底事件的处理函数
   */
  onReachBottom() {

  },

  /**
   * 用户点击右上角分享
   */
  onShareAppMessage() {

  }
})