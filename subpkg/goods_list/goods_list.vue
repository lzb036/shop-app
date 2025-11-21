<template>
	<view class="box">
		<view @click="gotoGoodsDetail(item)" v-for="(item,index) in goodsList" :key="index" >
			<my-goods :goods="item"></my-goods>
		</view>
	</view>
</template>

<script>
	export default {
		data() {
			return {
				//请求参数对象
				queryObj:{
					//查询关键词
					query:'',
					//商品分类id
					cid:'',
					//页码值
					pagenum:1,
					//显示条数
					pagesize:10
				},
				//商品列表数组
				goodsList:[],
				//总的列表条目数量
				total:0,
				//节流阀参数
				isLoading:false
			};
		},
		methods:{
			//获取页面数据
			async getGoodsList(cb){
				//关闭节流阀
				this.isLoading=true
				
				const {data:response} =await uni.$http.get('/api/public/v1/goods/search',this.queryObj)
				if(response.meta.status!==200) return uni.$showMsg(' 商品列表数据丢失！')
				
				//数据请求完毕，结束下拉刷新
				cb && cb()		//cb为undefinde时相当于是false，就不会执行cb()，反之执行
				
				//为数据赋值
				this.goodsList=[...this.goodsList,...response.message.goods]
				this.total=response.message.total
				
				//开启节流阀
				this.isLoading=false
			},
			//跳转商品详情页面
			async gotoGoodsDetail(item){
				uni.navigateTo({
					url:'/subpkg/goods_detail/goods_detail?goods_id='+item.goods_id
				})
			}
		},
		onLoad(options) {
			//接收请求的页面参数
			this.queryObj.query=options.query || ''
			this.queryObj.cid=options.cid || ''
			this.getGoodsList()
		},
		//上拉触底事件监听
		onReachBottom() {
			//判断数据是否全部加载完毕
			if(this.queryObj.pagenum*this.queryObj.pagesize>=this.total) return uni.$showMsg('已经到底啦！')
			
			//等待节流阀开启后才课再次请求获取新页面数据
			if(!this.isLoading){
				//页码值自增+1
				this.queryObj.pagenum+=1
				//获取新页面数据
				this.getGoodsList()
			}
		},
		//监听下拉刷新
		onPullDownRefresh() {
			//设置请求要传递的参数
			this.queryObj.pagenum=1
			this.goodsList=[]
			this.total=0
			this.isLoading=false
			//请求下拉刷新后的页面数据
			this.getGoodsList(()=>{
				uni.stopPullDownRefresh()
			})
		}
	}
</script>

<style lang="scss" scoped>
	.box view{
		border-bottom: 1px solid gray;
	}
</style>
