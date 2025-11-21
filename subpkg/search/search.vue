<template>
	<view>
		<view class="box">
			<uni-search-bar focus="true" @input="getKW" radius="18" clearButton="auto" cancelButton="none" placeholder="请输入商品信息" ></uni-search-bar>
		</view>
		
		<!--渲染搜索结果列表-->
		<view class="search_result" v-show="searchResults.length!=0">
			<view @click="gotoGoodsDetail(item.goods_id)" v-for="item in searchResults" :key="item.goods_id" class="text">
				<view>{{item.goods_name}}</view>
				<uni-icons type="right" size="18"></uni-icons>
			</view>
		</view>
		
		<!--渲染搜索记录-->
		<view class="history-box" v-show="searchResults.length==0">
			<view class="title">
				<text>搜索历史</text>
				<uni-icons type="trash" size="25" @click="deleteHistory"></uni-icons>
			</view>
			<view class="history-content">
				<uni-tag @click="gotoGoodsList(item)" class="tag" v-for="(item,index) in historyList" :key="index" type="default" size="18" :text="item"></uni-tag>
			</view>
		</view>
	</view>
</template>

<script>
	export default {
		data() {
			return {
				//延时器
				timer:null,
				//搜索的关键词
				kw:'',
				//搜索建议数组
				searchResults:[],
				//搜索历史数组
				historyList:[],
			};
		},
		methods:{
			//500毫秒后再进行取值
			getKW(value){
				//清除已有的定时器
				clearTimeout(this.timer);
				//设置定时器
				this.timer=setTimeout(()=>{
					this.kw=value
					this.getSearchResults()
				},500)
			},
			//获得搜索建议列表
			async getSearchResults(){
				if(this.kw===''){
					this.searchResults=[]
				}else{
					const {data:response}=await uni.$http.get('/api/public/v1/goods/qsearch',{query:this.kw})
					if(response.meta.status!=200) return uni.$showMsg('搜索建议列表丢失！')
					this.searchResults=response.message
				}
			},
			
			//点击搜索建议列表跳转到商品详情页面
			gotoGoodsDetail(goods_id){
				uni.navigateTo({
					url:'/subpkg/goods_detail/goods_detail?goods_id='+goods_id
				})
				//存储搜索记录
				this.saveHistory()
			},
			
			//搜索记录存储去重
			saveHistory(){
				//用户点击跳转后就可以记录这个搜索记录
				//将数组转化为Set对象
				const set=new Set(this.historyList)
				//移除元素
				set.delete(this.kw)
				//加回元素，将最新搜索记录前提
				var new_set=new Set([this.kw]);
				set.forEach(item=>{
					new_set.add(item)
				})
				//转化为数组
				this.historyList=Array.from(new_set);
				//将搜索历史持久化存储到本地
				uni.setStorageSync('kws',JSON.stringify(this.historyList))
			},
			//清空搜索历史记录
			deleteHistory(){
				uni.showActionSheet({
					title:'确认清空搜素记录？',
					alertText:'确认清空搜素记录？',
					itemList:['确认','取消'],
					//使用箭头函数，解决里面用到的this的指向问题，让其指向vm
					success:  (response) =>{
							if(response.tapIndex==0){
								//清空本地存储
								uni.setStorageSync('kws','[]')
								//清空现有记录数组
								this.historyList=[]
							}else{
								return 
							}
						},
						fail: function (res) {
							console.log(res.errMsg);
						}
				})
			},
			//点击搜索历史，跳转到商品列表页面
			gotoGoodsList(key_word){
				uni.navigateTo({
					url:'/subpkg/goods_list/goods_list?query='+key_word
				})
			}
		},
		onLoad() {
			//从持久化区域取出搜索记录，有的话取出数据，没有的话返回空数组
			this.historyList=JSON.parse(uni.getStorageSync('kws')||'[]')
		}
	}
</script>

<style lang="scss" scoped>
	.box{
		background-color: #bc0b0c;
	}
	
	.search_result .text:first-child{
		margin-top: 15rpx;
	}
	
	.search_result .text:not(:last-child){
		border-bottom: 1px solid gray;
	}
	
	.text{
		padding-bottom: 25rpx;
		display: flex;
		justify-content: space-between;
	}
	
	.text view{
		white-space: nowrap;
		overflow: hidden;
		text-overflow: ellipsis;
		padding-left: 10rpx;
	}
	
	.search_result .text:not(:first-child){
		margin-top: 35rpx;
	}
	
	.title{
		display: flex;
		justify-content: space-between;
		font-size: large;
		font-weight: bolder;
		padding-left: 20rpx;
		padding-right: 20rpx;
	}
	
	.history-box{
		margin-top: 20rpx;
	}
	
	.history-content{
		display: flex;
		flex-wrap: wrap;
	}
	
	.tag{
		margin-right: 10rpx;
		margin-left: 10rpx;
		margin-top: 30rpx;
	}
	
	
	
	
</style>
