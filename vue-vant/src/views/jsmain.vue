<template>
    <div class="container">
     <van-nav-bar title="实验室电脑管理系统"  style="background: #ffffff;"
     right-text="退出" @click-right="onClickRight"
     />
     <div class="sidebar-content">
        

        <van-tabbar v-model="active" @change="onChange">
            <van-tabbar-item icon="home-o">查询</van-tabbar-item>
            <van-tabbar-item icon="clock-o">预约</van-tabbar-item>
            <van-tabbar-item icon="warning-o">报障</van-tabbar-item>
            <van-tabbar-item icon="contact-o">个人</van-tabbar-item>
        </van-tabbar>

        <div class="content">
            <router-view></router-view>
        </div>
        <van-watermark class="zineas"   :gap-x="40"
     :gap-y="20"  content="计算机与信息学院" />


     </div>
    

    </div>


</template>
<script>
export default {
    data(){
        return{
            active:0,


        }
    },
    methods: {
    onChange(index) {
      switch(index) {
        case 0:
          this.$router.push('/jsmain/jsroom');
          break;
        case 1:
          this.$router.push('/jsmain/times');
          break;
        case 2:
          this.$router.push('/jsmain/malfuntions');
          break;  
        case 3:
          this.$router.push('/jsmain/personages');
          break;
      }
    },
    onClickRight(){
      this.$router.push('/');
    },
    },



}

</script>
<style>
.container {
  display: flex;
  flex-direction: column;
  height: 100vh;
}

.sidebar-content {
  display: flex;
  flex: 1;
}

.van-sidebar {
  width: 82px; /* 根据需要调整宽度 */
  border-right: 1px solid #eee;
}

.content {
  flex: 1;
  padding: 16px;
}
.zineas{
  z-index: -100;
}

</style>