
// #ifndef VUE3
import Vue from 'vue'
import App from './App'
//导入store实例化对象
import store from 'store/store.js'

//引入二次封装request相关包
import {$http} from '@escook/request-miniprogram'

Vue.config.productionTip = false

App.mpType = 'app'

//uni就相当于wx，配置$http然后设置请求路径
uni.$http=$http
$http.baseUrl='https://api-hmugo-web.itheima.net'

//请求前干什么
$http.beforeRequest=function(options){
	uni.showLoading({
		title:'正在加载数据...'
	})
}

//请求后干什么
$http.afterRequest=function(){
	uni.hideLoading()
}

//全局封装uni.showToast()函数
uni.$showMsg=function(title='请求失败！',duration=1500){
	uni.showToast({
		title,
		duration,
		icon:'none'
	})
}

const app = new Vue({
    ...App,
	//将store挂载到Vue实例上
	store,
})
app.$mount()
// #endif

// #ifdef VUE3
import { createSSRApp } from 'vue'
import App from './App.vue'
import { func } from 'prop-types'
export function createApp() {
  const app = createSSRApp(App)
  return {
    app
  }
}
// #endif