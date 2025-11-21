<template>
	<view class="boxx">
		<my-address></my-address>
		<view class="title">
			<!--图标-->
			<uni-icons class="shop-icon" type="shop" size="28"></uni-icons>
			<!--文本-->
			<text class="title-text">购物车</text>
		</view>
		<!--商品列表-->
		<uni-swipe-action>
			<block v-for="goods in cart" :key="goods.goods_id">
				<uni-swipe-action-item :right-options="options" @click="doSwiperAction(goods)" class="my">
					<my-goods @change-num="changeNum" @radio-check="checkHandler" :show-num="true"  :ischeck="true" :goods="goods"></my-goods>
				</uni-swipe-action-item>
			</block>
		</uni-swipe-action>
		<MySettle></MySettle>
	</view>
</template>

<script>
	import {mapGetters}  from 'vuex'
	import {mapState} from 'vuex'
	import {mapMutations} from 'vuex'
	import MySettle from '../../components/my-settle/my-settle.vue'
	import MyAddress from '../../components/my-address/my-address.vue'
	export default {
		data() {
			return {
				options:[
				        {
				            text: '删除',
				            style: {
				                backgroundColor: '#bc0b0c'
				            }
				        }
				      ]
			};
		},
		computed:{
			...mapGetters('m_cart',['total']),
			...mapState('m_cart',['cart'])
		},
		methods:{
			//设置数字徽标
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
			checkHandler(e){
				this.changeCheck(e)
			},
			changeNum(e){
				this.changeNumplus(e)
			},
			doSwiperAction(e){
				this.removeGoodsById(e.goods_id)
			},
			...mapMutations('m_cart',['changeCheck']),
			...mapMutations('m_cart',['changeNumplus']),
			...mapMutations('m_cart',['removeGoodsById'])
		},
		onShow() {
			if(this.total!==0){
				this.setBadge()
			}else{
				this.hideBadge()
			}
		},
		watch:{
			total(newVal){
				if(newVal!==0){
					uni.setTabBarBadge({
						index:2,
						text:newVal+''
					})
				}else{
					this.hideBadge()
				}
			}
		},
		components:{
			MySettle,
			MyAddress
		}
	}
</script>

<style lang="scss" :scope>
	.title{
		display: flex;
		align-items: center;
	}
	.title-text{
		margin-left: 10px;
	}
	.shop-icon{
		margin-left: 7px;
	}
	.my{
		border-bottom: 1px solid darkgray;
		padding-top:10rpx ;
		padding-bottom: 10rpx;
	}
	.boxx .my:last-child{
		border: none;
	}
	.boxx{
		padding-bottom: 55px;
	}
</style>
