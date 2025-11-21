<template>
	<view class="goods_box">
		<!--左侧商品图片-->
		<view class="left">
			<radio @click="checkHandler" v-if="ischeck" :checked="goods.goods_state" color="#C00000"></radio>
			<image :src="goods.goods_small_logo || defaultPic" class="goods-pic"></image>
		</view>
		<!--商品右侧信息区域-->
		<view class="right">
			<!--标题-->
			<view class="title">{{goods.goods_name}}</view>
			<view class="left-bottom">
				<!--价格-->
				<view class="price">¥{{goods.goods_price | toFixed}}</view>
				<!--数量-->
				<uni-number-box @change="changeNum" :value="goods.goods_count" v-if="showNum" :min="1"></uni-number-box>
			</view>
		</view>
	</view>
</template>

<script>
	export default {
		name:"my-goods",
		props:{
			goods:{
				//类型为对象，默认值为空对象
				type:Object,
				default:{}
			},
			ischeck:{
				type:Boolean,
				default:false
			},
			showNum:{
				type:Boolean,
				default:false
			}
		},
		data() {
			return {
				//默认图片
				defaultPic:'/static/girl_kimono_pond_1151608_1280x720.jpg',
			};
		},
		filters:{
			//将数据过滤成带有小数点后两位的数字
			toFixed(num){
				return Number(num).toFixed(2);
			}
		},
		methods:{
			checkHandler(){
				this.$emit('radio-check',{
					goods_id:this.goods.goods_id,
					goods_state:!this.goods.goods_state
				})
			},
			changeNum(value){
				this.$emit('change-num',{
					goods_id:this.goods.goods_id,
					goods_count:+value
				})
			}
		}
	}
</script>

<style lang="scss" scoped>
	.goods_box{
		display: flex;
		padding-top: 15rpx;
		padding-bottom: 15rpx;
	}
	image{
		height: 250rpx;
		width: 280rpx;
	}
	.price{
		color: red;
		font-size: large;
		font-weight: bolder;
	}
	.right{
		display: flex;
		flex-direction: column;
		justify-content: space-between;
		padding-left: 10rpx;
		flex: 1;
	}
	.left{
		display: flex;
		align-items: center;
		justify-content: space-around;
	}
	.left-bottom{
		display: flex;
		justify-content: space-between;
	}
</style>