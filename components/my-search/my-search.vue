<template>
	<view class="my-search-container">
		<view @click="goToSearch" class="box">
			<uni-icons type="search" size="20"></uni-icons>
			<text class="placeholder">搜索</text>
		</view>
	</view>
</template>

<script>
	export default {
		name:"my-search",
		data() {
			return {
				
			};
		},
		methods:{
			//点击搜索组件，跳转到搜索页面
			goToSearch(){
				uni.navigateTo({
					url:'/subpkg/search/search'
				})
			}
		}
	}
</script>

<style lang="scss" scoped>
	.my-search-container{
		background-color: #bc0b0c;
		height: 50px;
		display: flex;
		align-items: center;
		position: sticky;
		top: 0;
		z-index: 999;
	}
	
	.box{
		background-color: white;
		width: 320px;
		margin: 0 auto;
		height: 35px;
		border-radius: 18px;
		display: flex;
		justify-content: center;
		align-items: center;
	}
</style>