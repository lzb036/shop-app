<template>
	<view class="box">
		<button @click="chooseAddress" v-if="false" class="btn">请选择收货地址+</button>
		<view v-else class="info">
			<view class="left">
				<view class="left-top" style="display: flex;">
					<view class="name">收货人：前端工程师</view>
					<view class="phone">电话：18396092117</view>
				</view>
				<view class="left-bottom">收货地址：福建省莆田市秀屿区埭头镇石城村山下七号</view>
			</view>
		</view>
		<view class="lines">
			<block v-for="i in 5" :key="i">
				<image style="margin-right: 12rpx;" src="../../static/横线.png"></image>
				<image style="margin-right: 12rpx;" src="../../static/横线 (1).png"></image>
			</block>
		</view>
	</view>
</template>

<script>
	import {mapState,mapMutations,mapGetters} from 'vuex'
	export default {
		name:"my-address",
		data() {
			return {
				//收货地址信息对象，使用计算属性映射的address替代
				//address:{}
			};
		},
		methods:{
			...mapMutations('m_user',['updateAddress']),
			//选择收货地址
			async chooseAddress(){
				/*调用小程序提供的chooseAddress方法选择收货地址
					返回一个数组，第一项为错误对象，第二项为成功对象*/
				const [err,success] =await uni.chooseAddress().catch(err=>err)
				//用户成功的选择收货地址
				if(err===null){
					//this.address=success
					//更新vuex中address数据
					this.updateAddress(success)
				}
				//用户没有授权
				if(err&&err.errMsg==='chooseAddress:fail the api need to be declared in the requiredPrivateInfos field in app.json/ext.json'){
					this.reAuth()//调用方法重新授权
				}
			},
			//重新授权的方法
			async reAuth(){
				const [err2,confirmResult]=await uni.showModal({
					content:'检测到您没有开启地址权限，是否去设置打开？',
					confirmText:'取消',
					confirmText:'确认',
				})
				//假如弹框异常，直接退出
				if(err2) return
				//点击取消按钮
				if(confirmResult.cancel) return uni.$showMsg('您取消了地址授权！')
				//点击确认
				if(confirmResult.confirm) return uni.openSetting({
					success:(settingResult)=>{
						console.log(settingResult)
						//if(settingResult.authSetting['scope.userLocation']) return uni.$showMsg('授权成功！请选择地址！')
						//if(!settingResult.authSetting['scope.userLocation']) return uni.$showMsg('您取消了授权！')
					}
				})
			}
		},
		computed:{
			//...mapGetters('m_user',['addstr']),
			...mapState('m_user',['address']),
		}
	}
</script>

<style lang="scss" scoped>
	.box{
		height: 90px;
		position: relative;
		display: flex;
		flex-direction: column;
		justify-content: center;
	}
	.lines image{
		height: 6px;
		width: 30px;
		border-radius: 10px;
	}
	.lines{
		margin-left: 7px;
		position:absolute;
		bottom: 0;
	}
	.btn{
		background-color:#21ac23 ;
		color: white;
		width: 200px;
		margin-bottom: 8px;
	}
	.left-bottom{
		white-space: nowrap;
		overflow: hidden;
		text-overflow: ellipsis;
		width: 360px;
	}
	.info{
		display: flex;
	}
	.left-top{
		margin-bottom: 10px;
		display: flex;
		justify-content: space-between;
	}
	.phone{
		margin-right: 20px;
	}
	.left{
		padding-left: 10px;
	}
</style>