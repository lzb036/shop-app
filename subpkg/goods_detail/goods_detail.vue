<template>
	<!--只要goods_info中的goods_name只要存在就为true，然后就渲染页面，解决了商品价格闪烁一瞬间为undefined的问题-->
	<view class="detail-box" v-if="goods_info.goods_name">
		<!--轮播图区域-->
		<swiper indicator-dots="true" autoplay="true" interval="2000" circular="true" indicator-active-color="#f9f9f9" indicator-color="#787878">
			<swiper-item v-for="(item,index) in goods_info.pics" :key="index">
				<image @click="preview(index)" :src="item.pics_big"></image>
			</swiper-item>
		</swiper>
		<!--商品信息区域-->
		<view class="info_box">
			<!--价格-->
			<view class="price">¥{{goods_info.goods_price}}</view>
			<!--信息主体区域-->
			<view class="body">
				<!--名称-->
				<view class="name">{{goods_info.goods_name}}</view>
				<!--收藏-->
				<view class="favi">
					<uni-icons type="star" size="25   " color="gray"></uni-icons>
					<text>收藏</text>
				</view>
			</view>
		</view>
		<!--运费-->
		<view class="yf">快递，免运费</view>
		
		<!--商品详情信息-->
		<rich-text :nodes="goods_info.goods_introduce"></rich-text>
		<!--商品导航组件-->
		<uni-goods-nav class="nav" :fill="true"  :options="options" :buttonGroup="buttonGroup"  @click="onClick" @buttonClick="buttonClick" />
	</view>
</template>

<script>
	//从vuex中导出mapState
	import {mapState} from 'vuex'
	//导出mapMutations
	import {mapMutations} from 'vuex'
	//导出mapGetters
	import {mapGetters} from 'vuex'
	
	export default {
		data() {
			return {
				//商品详情对象
				goods_info:{},
				//商品导航相关属性
				 options: [{
							icon: 'headphones',
							text: '客服'
						}, {
							icon: 'shop',
							text: '店铺',
							info: 0,
							infoBackgroundColor:'#ff0000',
							infoColor:"#fff"
						}, {
							icon: 'cart',
							text: '购物车',
							info: 0
						}],
					    buttonGroup: [{
					      text: '加入购物车',
					      backgroundColor: '#ff0000',
					      color: '#fff'
					    },
					    {
					      text: '立即购买',
					      backgroundColor: '#ffa200',
					      color: '#fff'
					    }
					    ],
						
			};
		},
		onLoad(options) {
			this.getGoodsDetail(options.goods_id)
		},
		methods:{
			async getGoodsDetail(goods_id){
				const {data:response}=await uni.$http.get('/api/public/v1/goods/detail',{goods_id})
				if(response.meta.status!=200) return uni.$showMsg('商品详情加载失败！')
				//解决详情图片间空白问题
				response.message.goods_introduce=response.message.goods_introduce.replace(/<img /g,'<img style="display:block"').replace(/webp/g,'jpg')
				//为详情数据赋值
				this.goods_info=response.message
			},
			preview(i){
				uni.previewImage({
					current:i,
					urls:this.goods_info.pics.map(x => x.pics_big)
				})
			},
			//商品导航相关方法
			onClick (e) {
				//点击的是购物车的话，跳转到购物车页面
				if(e.content.text==='购物车'){
					uni.switchTab({
						url:'/pages/cart/cart'
					})
				}
				  },
				  buttonClick (e) {
				    if(e.content.text==='加入购物车'){
						//组织商品的信息对象，主要二十加入goods_count和goods_state
						const goods={
							goods_id:this.goods_info.goods_id,//商品id
							goods_name:this.goods_info.goods_name,//商品名
							goods_price:this.goods_info.goods_price,//商品价格
							goods_count:1,//统计商品的数量，也就是你加入购物车中的这个商品的数量
							goods_small_logo:this.goods_info.goods_small_logo,//商品图片
							goods_state:true//商品勾选状态
						}
						this.addToCart(goods)
					}
				  },
				  //将cart.js中的mutations中的addToCart映射到这里
				  ...mapMutations('m_cart',['addToCart']),
		},
		computed:{
			//从vuex中的cart.js模型中取出state中的cart属性
			...mapState('m_cart',['cart']),
			//将cart.js中的getters中的total映射到这里
			...mapGetters('m_cart',['total'])
			},
			
			watch:{
				//监视total
				total:{
					handler(newVal){
						const findResult=this.options.find((x)=>x.text==='购物车')
						
						if(findResult) findResult.info=newVal
				
					},
					immediate:true
				}
			}
	}
</script>

<style lang="scss" scoped>
	swiper-item{
		width: 100%;
	}
	image{
		width: 100%;
	}
	
	.info_box{
		margin-top: 10px;
		padding-left: 10px;
	}
	
	.price{
		font-size: 25px;
		color: red;
		font-weight: bolder;
	}
	
	.body{
		margin-top: 7px;
		display: flex;
		justify-content: space-around;
		align-items: center;
	}
	
	.name{
		width: 80%;
		padding-left: 5px;
	}
	
	.favi{
		width: 20%;
		display: flex;
		flex-direction: column;
		align-items: center;
		justify-content: center;
		height: 90%;
		border-left: 1px solid darkgray;
		color: gray;
		font-weight: bold;
	}
	
	.yf{
		margin-top: 10px;
		color: gray;
		padding-left: 10px;
		margin-bottom: 15px;
	}
	
	.nav{
		position: fixed;
		bottom: 0;
		width: 100%;
	}
</style>
