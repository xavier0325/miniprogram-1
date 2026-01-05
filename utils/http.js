class Http {
  constructor() {
    this.baseUrl = "http://127.0.0.1:8081/study";
    this.timeout = 15000;
  }
  setBaseUrl(baseUrl) {
    this.baseUrl = baseUrl;
  }
  setTimeout(timeout) {
    this.timeout = timeout;
  }
  request(method, url, data, header) {
    const defaultHeader = { "content-type": "application/json" };
    const finalHeader = { ...defaultHeader, header };
    const fullUrl = this.baseUrl + url;
    return new Promise((resolve, reject) => {
      wx.request({
        url: fullUrl,
        method,
        data,
        header: finalHeader,
        timeout: this.timeout,
        success: (res) => {
          if (res.data.code === 200) {
            resolve(res.data);
          } else {
            reject({
              statusCode: res.data.code,
              data: res.data,
              message: `请求失败，状态码${res.data.code}`,
            });
          }
        },
        fail: (err) => {
          reject({
            message: "请求失败",
            error: err,
          });
        },
      });
    });
  }

  get(url, data = {}, header = {}) {
    return this.request("GET", url, data, header);
  }
  post(url, data = {}, header = {}) {
    return this.request("POST", url, data, header);
  }
  put(url, data = {}, header = {}) {
    return this.request("PUT", url, data, header);
  }
  delete(url, data = {}, header = {}) {
    return this.request("DELETE", url, data, header);
  }
}

export default new Http();
