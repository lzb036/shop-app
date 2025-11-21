
export default{
	namespaced:true,
	
	state:()=>({
		address:JSON.stringify(uni.getStorageSync('address')||'{}')
	}),
	
	mutations:{
		updatedAddress(state,address) {
			state.address=address
			this.commit('m_user/saveAddressToStorage')
		},
		
		//将address持久化到本地
		saveAddressToStorage(state){
			uni.setStorageSync('address',JSON.stringify(state.address))
		},
		
	},
	
	getters:{
		addstr(state){
			if(!state.address.provinceName) return ''
			//拼接省、市、区、详细地址 的字符串并返回给用户
			return state.address.provinceName+state.address.cityName+state.address.countyName+state.address.detailInfo
		},
	},
}