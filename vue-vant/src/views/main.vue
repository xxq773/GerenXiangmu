<script>
export default {
  data() {
    return {
      active: 0
    }
  },
  methods: {
    onChange(index) {
      switch(index) {
        case 0:
          this.$router.push('/main/menu');
          break;
        case 1:
          this.$router.push('/main/time');
          break;
        case 2:
          this.$router.push('/main/malfuntion');
          break;
        case 3:
          this.$router.push('/main/personage');
          break;
      }
    },
    onClickRight(){
      this.$router.push('/');
    },
  }
}
</script>

<template>
  <van-nav-bar title="实验室电脑管理系统"  style="background: #ffffff;"
  right-text="退出" @click-right="onClickRight">
    
  </van-nav-bar>
  
  <div class="main-container">
    <!-- 子路由内容将显示在这里 -->
     <div>
       <router-view></router-view>
     </div>
     <van-watermark class="zineas"   :gap-x="40"
     :gap-y="20"  content="计算机与信息学院" />
    
    <van-tabbar v-model="active" @change="onChange">
      <van-tabbar-item icon="home-o">首页</van-tabbar-item>
      <van-tabbar-item icon="clock-o">预约</van-tabbar-item>
      <van-tabbar-item icon="warning-o">报障</van-tabbar-item>
      <van-tabbar-item icon="contact-o">个人</van-tabbar-item>
    </van-tabbar>
  </div>
  

</template>

<style>
.main-container {
  display: flex;
  flex-direction: column;
  height: 100vh;
}
.van-nav-bar {
  position: fixed;
  top: 0;
  width: 300px;
  z-index: 999;
  
}
.van-nav-bar__title {
  text-align: center; /* 确保标题居中 */
}
.van-tabbar {
  margin-top: auto;
}
.zineas{
  z-index: -100;
}
</style>