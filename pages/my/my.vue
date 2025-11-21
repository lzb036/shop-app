<template>
	<view>
		My
	</view>
</template>

<script>
	import {mapGetters} from 'vuex'
	export default {
		data() {
			return {
				
			};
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
		},
		onShow() {
			if(this.total!==0){
				this.setBadge()
			}else{
				this.hideBadge()
			}
		},
		computed:{
			...mapGetters('m_cart',['total'])
		}
	}
</script>

<style lang="scss" scoped>

</style>
