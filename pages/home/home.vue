<template>
	<view>
		<!--搜索组件-->
		<MySearch></MySearch>
		
		<!--轮播图-->
		<swiper autoplay="true" interval="3000" class="swiper" indicator-dots="true" circular="true" indicator-color="#f3f3f3">
			<swiper-item v-for="item in swiperList" :key="item.goods_id">
				<navigator :url="'/subpkg/goods_detail/goods_detail?goods_id='+item.goods_id">
					<image :src="item.image_src"/>
				</navigator>
			</swiper-item>
		</swiper>
		
		<!--分类导航-->
		<view class="nav-list">
			<view @click="jump(item)" class="item" v-for="(item,index) in navList" :key="index">
					<image :src="item.image_src"></image>
			</view>
		</view>
		
		<!--楼层-->
		<view class="floor-list">
			<view class="floor-item" v-for="(item,index) in floorList" :key="index">
				<!--楼层标题-->
				<image :src="item.floor_title.image_src" class="floor-title"></image>
				<!--楼层图片-->
				<view class="imgs">
					<navigator class="box-left" :url="item.product_list[0].url">
						<image class="left-img" :src="item.product_list[0].image_src"></image>
					</navigator>
					<view class="box-right">
						<navigator v-show="index!==0" v-for="(item2,index) in item.product_list" :key="index" :url="item2.url">
							<image  class="right-img" :src="item2.image_src"></image>
						</navigator>
					</view>
				</view>
			</view>
		</view>
	
	
	</view>
	
</template>

<script>
	import MySearch from '../../components/my-search/my-search.vue'
	import {mapGetters} from 'vuex'
	export default {
		data() {
			return {
				//存放轮播图的数组
				swiperList:[],
				//分类导航数组
				navList:[],
				//楼层数据的数组
				floorList:[],
			};
		},
		
		onLoad() {
			this.getSwiper()
			this.getNavList()
			this.getFloorList()
			
		},
		onShow() {
			if(this.total!==0){
				this.setBadge()
			}else{
				this.hideBadge()
			}
		},
		methods:{
			setBadge(){
				uni.setTabBarBadge({
					index:2,
					text:this.total+''
				})
			},
			hideBadge(){
				uni.hideTabBarRedDot({
					index:2
				})
			},
			//获取轮播图数据
			async getSwiper(){
				//获取请求返回的对象，存在response中
				const {data:response}=await uni.$http.get('/api/public/v1/home/swiperdata');
				//请求失败
				if(response.meta.status!==200){
					return uni.$showMsg('轮播图数据丢失！');
				}
				
				//请求成功
				this.swiperList=response.message
			},
			
			//获取分类导航数据
			async getNavList(){
				const {data:response}=await uni.$http.get('/api/public/v1/home/catitems')
				if(response.meta.status!==200) return uni.$showMsg('分类导航数据丢失！')
				this.navList=response.message
			},
			
			//获取楼层数据
			async getFloorList(){
				const {data:response}=await uni.$http.get('/api/public/v1/home/floordata')
				if(response.meta.status!=200) return uni.$showMsg('楼层数据丢失！')
				
				//楼层数据请求成功后，处理url地址
				response.message.forEach(floor=>{
					floor.product_list.forEach(prod=>{
						prod.url='/subpkg/goods_list/goods_list?'+prod.navigator_url.split('?')[1]
					})
				})
				
				this.floorList=response.message
				
			},
			
			//用于分类导航的点击页面跳转
			jump(item){
				if(item.name==='分类'){
					uni.switchTab({
						url:'/pages/cate/cate'
					})
				}
			},
		},
		components:{
			MySearch
		},
		computed:{
			...mapGetters('m_cart',['total'])
		}
		
	}
</script>

<style lang="scss" scoped>
	
	/*注意要给navigator宽高，不然默认是没有的*/
	.swiper swiper-item navigator{
		width: 100%;
		height: 100%;
	}
	
	.swiper swiper-item navigator image{
		width: 100%;
		height: 100%;
	}
	
	.nav-list{
		display: flex;
		justify-content: space-evenly;
		margin-top: 10rpx;
	}
	
	.item image{
		width: 140rpx;
		height: 140rpx;
	}
	
	.floor-item{
		margin-top: 20rpx;
	}
	
	.floor-title{
		height:80rpx ;
		width: 100%;
	}
	
	.imgs{
		display: flex;
		justify-content: space-between;
	}
	
	.left-img{
		width: 200rpx;
		height: 410rpx;
	}
	
	.right-img{
		width: 250rpx;
		height: 200rpx;
		margin-left: 10rpx;
	}
	
	.box-left{
		margin-left: 10rpx;
	}
	
	.box-right{
		display: flex;
		flex-wrap: wrap;
		padding-left: 10rpx;
	}
	
	
</style>
