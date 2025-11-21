
//引入Vue和Vuex
import Vue from 'vue'
import Vuex from 'vuex'
//导入购物车的vuex模块
import moduleCart from './cart.js'
//导入用户信息模块
import moduleUser from './user.js'

//将Vuex注册为插件
Vue.use(Vuex)

// 创建Store实例化对象
export default new Vuex.Store({
	modules:{
		//挂载购物车的vuex模块，并给其命名
		m_cart:moduleCart,
		//挂载购物车的vuex模块，并给其命名
		m_user:moduleUser
	}
})