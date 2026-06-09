<template>


<van-form style="     position: absolute; top: 30%;" @submit="onSubmit">
  <van-cell-group style="" inset>
    <van-field
      v-model="Login.name"
      name="用户名"
      label="用户名"
      placeholder="用户名"
      :rules="[{ required: true, message: '请填写用户名' }]"
    />
    <van-field
      v-model="Login.password"
      type="password"
      name="密码"
      label="密码"
      placeholder="密码"
      :rules="[{ required: true, message: '请填写密码' }]"
    />
  </van-cell-group>
  <div style="margin: 16px;">
    <van-button    round block type="primary" native-type="submit">
      登录
    </van-button>
  </div>
  <van-radio-group class="groupsda" v-model="checked" direction="horizontal">
    <van-radio name="1">实验室管理员</van-radio>
    <van-radio name="2">教师</van-radio>
  </van-radio-group>
</van-form>
  

</template>
<script>
import {queryLogin} from '../axios/axios';


export default {
  data(){
    return{
      checked:'1',
      Login:{
        name:'',
        password:'',
      },
      dest:{
        name:'',
        password:'',
      }
      
    
    }
    
  },
  methods:{
    onSubmit(){
      console.log(this.checked);
      this.dest.name = this.Login.name;
      this.dest.password = this.Login.password;
      console.log(this.dest);
      queryLogin(this.dest).then(response=>{
           const result = response.data;
           console.log(result);             
        if(result.resultCode == 200){  // 使用严格相等   
          localStorage.setItem('token', result.token); // 存储 token    
                    
          showSuccessToast('登录成功');
          if(this.checked == '1' ){
              this.$router.push('/main');
          }else{
              this.$router.push('/jsmain');
          }
           
         
        } else {
          showNotify({ type: 'danger', message: '账号或密码错误' });
        }
      }).catch(error => {
        showNotify({type: 'danger', message: '登录失败'});
      });
    

      
    }
    }
}
</script>
<style>
.groupsda{
  margin-left: 55px;  
}

</style>