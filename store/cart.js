
export default{
	//为当前模块开启命名空间
	namespaced:true,
	//模块的state数据
	state:()=>({
		//存储每个商品的对象，取出
		cart:JSON.parse(uni.getStorageSync('cart') || '[]'),
	}),
	
	//模块的mutations方法
	mutations:{
		addToCart(state,goods){
			const findResult=state.cart.find((x)=>
					//找到符合这个要求的商品赋值给findResult
					x.goods_id===goods.goods_id
			)
			if(!findResult){
				//没找到就加入
				state.cart.push(goods)
			}else{
				//找到的话数量+1即可
				findResult.goods_count++
			}
			//每次加入商品就持久化到本地
			this.commit('m_cart/saveToStorage')
		},
		//将购物车数据持久化存储到本地
		saveToStorage(state){
			uni.setStorageSync('cart',JSON.stringify(state.cart))
		},
		//将勾选状态持久化存储到本地
		changeCheck(state,goods){
			state.cart.forEach(item=>{
				if(item.goods_id===goods.goods_id){
					item.goods_state=goods.goods_state
				}
			})
			this.commit('m_cart/saveToStorage')
		},
		//将数量修改并持久化到本地
		changeNumplus(state,goods){
			state.cart.forEach(item=>{
				if(item.goods_id===goods.goods_id){
					item.goods_count=goods.goods_count
				}
			})
			this.commit('m_cart/saveToStorage')
		},
		//删除购物车中的商品
		removeGoodsById(state,goods_id){
			state.cart=state.cart.filter(x=>x.goods_id!==goods_id)
			//持久化到本地
			this.commit('m_cart/saveToStorage')
		}
	},
	
	//模块的getters属性
	getters:{
		//统计购物车中商品的总数量
		total(state){
			let c=0
			state.cart.forEach((goods)=>{
				c+=goods.goods_count
			})
			return c
		}
	},
}