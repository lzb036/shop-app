<template>
	<!--结算区域组件-->
	<view class="box">
		<view class="all">
			<radio @click="checkedHandler" :checked="true" color="#C00000"></radio>
			<text class="selectAll">全选</text>
		</view>
		<view class="total">
			<text class="total_name">合计：</text>
			<text class="total_money">¥{{520.00}}</text>
		</view>
		<button @click="Dototal">结算({{2}})</button>
	</view>
</template>

<script>
	export default {
		name:"my-settle",
		data() {
			return {
				
			};
		}
	}
</script>

<style lang="scss" scoped>
		.box{
			display: flex;
			justify-content: space-between;
			position: fixed;
			bottom: 0;
			left: 0;
			width: 100%;
			background-color: white;
			z-index: 999;
			align-items: center;
			height: 50px;
		}
		button{
			width: 160px;
			height: 50px;
			background-color: #C00000;
			color: white;
		}
		.all{
			margin-right: 33px;
			height: 50px;
			line-height: 50px;
			margin-left: 4px;
		}
		.total{
			margin-right: 30px;
			height: 50px;
			line-height: 50px;
		}
		.total_money{
			color: #C00000;
		}
</style>