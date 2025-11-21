<template>
	<view>
		<MySearch></MySearch>
		<view class="scroll-view-container">
			<!--左侧滚动区域-->
			<scroll-view class="left" scroll-y="true" :style="{height:height+'px'}">
				<view @click="activeChange(index)" v-for="(item,index) in cateList" :key="item.cat_id" :class="['left-item',active==index ? 'active' : '']">{{item.cat_name}}</view>
			</scroll-view>  
			<!--右侧滚动区域-->
			<scroll-view class="right" scroll-y="true" :style="{height:height+'px'}" :scroll-top="scrollTop">
				<view v-for="item in cateLevel2" :key="item.cat_id" class="right-item">
					<view class="title">/ {{item.cat_name}} /</view>
					<view class="content">
						<view @click="gotoGoodsList(item2)"  v-for="item2 in item.children" :key="item2.cat_id">
							<image :src="item2.cat_icon"></image>
							<text>{{item2.cat_name}}</text>
						</view>
					</view>
				</view>
			</scroll-view>
		</view>
	</view>
</template>

<script>
	import MySearch from '../../components/my-search/my-search.vue'
	import {mapGetters} from 'vuex'
	export default {
		data() {
			return {
				height:0,
				cateList:[],
				active:0,
				cateLevel2:[],
				scrollTop:0,
			};
		},
		onLoad() {
			const info=uni.getSystemInfoSync()
			this.height=info.windowHeight-50
			this.getCateList()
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
			//获取分类列表数据
			async getCateList(){
				const {data:response} =await uni.$http.get('/api/public/v1/categories')
				if(response.meta.status!=200) return uni.$showMsg('分类数据丢失！');
				this.cateList=response.message
				//获取二级分类数据
				this.cateLevel2=response.message[0].children
			},
			//每次激活都要为二级分类赋值
			activeChange(index){
				this.active=index
				this.cateLevel2=this.cateList[index].children
				
				this.scrollTop=this.scrollTop===1 ? 0 : 1
			},
			
			//点击三级商品列表跳转到商品列页面
			gotoGoodsList(item){
				uni.navigateTo({
					url:'/subpkg/goods_list/goods_list?cid='+item.cat_id
				})
			},
			
		},
		//声明要使用的自定义组件
		components:{
			MySearch
		},
		computed:{
			...mapGetters('m_cart',['total'])
		}
	}
</script>

<style lang="scss" scoped>
	.scroll-view-container{
		display: flex;
	}
	
	.left{
		width: 250rpx;
	}
	
	.left-item{
		height: 80rpx;
		background-color: #fffcf3;
		line-height: 80rpx;
		text-align: center;
		position: relative;
		font-weight: bolder;
	}
	
	/*渲染前面的所有子元素，不渲染最后一个元素*/
	.left .left-item:not(:last-child){
		border-bottom: 1px solid darkgrey;
	}
	
	.active{
			background-color: #bdbcba;
			display: flex;
			justify-content: center;
			align-items: center;
			&::before{
				content: ' ';
				display: block;
				width: 5rpx;
				height: 60rpx;
				background-color: red;
				position: absolute;
				left: 0;
			}
	}
	
	image{
		height: 200rpx;
		width: 250rpx;
		border-bottom: 1px solid gray;
	}
	
	.content view{
		display: flex;
		flex-direction: column;
		justify-content: center;
		align-items: center;
		box-shadow: 1px 1px 1px 1px gray;
		margin-bottom: 20rpx;
		font-weight: bolder;
	}
	
	.content{
		display: flex;
		flex-wrap: wrap;
		justify-content: space-evenly;
	}
	
	.title{
		text-align: center;
		margin-bottom: 10px;
		font-weight: bolder;
	}
	
	.right-item{
		margin-bottom: 20px;
	}
	
	
	
</style>
