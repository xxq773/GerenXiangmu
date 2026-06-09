<template>
  
  <div class="float-container">
    
       

        <div   :style="{ marginTop: '5px' }">
          <van-swipe-cell calss="cellb">
            <van-cell-group inset >
              <van-cell title="工号" :value="teacher.sum" class="classroom-cell"/>
              <van-cell title="姓名" :value = "teacher.name" class="classroom-cell"/>  
              <van-cell title="联系电话" :value="teacher.phone" class="classroom-cell"/>
              <van-cell title="登录密码" :value = "teacher.password" class="classroom-cell"/>  
            </van-cell-group>
           
              
              <template #right>
                  <van-button square type="primary" text="编辑" @click="updateTeacher()" />
              </template>
          </van-swipe-cell>
        </div>

        <div style="height: 390px;" class="shuju">
          <!-- 这里将显示教室数据 -->
        </div>
         
         
        <van-dialog v-model:show="showDialog" title="添加教室" show-cancel-button>
          <van-form >
            <van-cell-group inset>
              <van-field
                v-model="dteacher.sum"
                name="工号"
                label="工号"
                placeholder="工号"
               
              />
              <van-field
                v-model="dteacher.name"
                name="姓名"
                label="姓名"
                placeholder="姓名"
                
              />
              <van-field
                v-model="dteacher.phone"
                name="联系电话"
                label="联系电话"
                placeholder="联系电话"
                
              />
              <van-field
                v-model="dteacher.password"
                name="用户密码"
                label="用户密码"
                placeholder="用户密码"
                
              />
            </van-cell-group>
            <div style="margin: 16px;">
              <van-button @click="onSubmit"  round block type="primary" native-type="submit">
                提交
              </van-button>
            </div>
          </van-form>

        </van-dialog>

     
</div>
 
    
</template>
<script>
import { selecttaecherid,updateTeacherdata } from '../axios/axios';

export default {
  data() {
    return {
        TeacherList:{},
        teacher:{
            sum:'',
            name:'',
            phone:'',
            password:'',
        },
        dteacher:{
            sum:'',
            name:'',
            phone:'',
            password:'',
        },
        dest:{
            id:'',
            sum:'',
            name:'',
            phone:'',
            password:'',
        },
        showDialog: false,
        teacherid:'',

    }
  },
  created() {
    // 组件创建时调用getRoom获取数据
    this.teacherData();
    
  },
  methods:{
    async teacherData() {
      try {
        const result = await selecttaecherid();
        if (result && result.data) {
          this.TeacherList = result.data.datas;
          this.teacherid = this.TeacherList.id;
          this.teacher.sum = this.TeacherList.sum;
          this.teacher.name = this.TeacherList.name;
          this.teacher.phone = this.TeacherList.phone;
          this.teacher.password = this.TeacherList.password;
          console.log(this.teacherid);
          console.log(this.TeacherList.name);  
          console.log('获取到的设备数据:', this.TeacherList);
        }
      } catch (error) {
        console.error('获取设备数据失败:', error);
      }
    },
    updateTeacher(){
        this.showDialog = true;
    },
    onSubmit(){
        console.log(this.teacherid);
        this.dest.id = String(this.teacherid);
        console.log(this.dest.id);
        this.dest.sum = this.dteacher.sum;
        this.dest.name = this.dteacher.name;
        this.dest.phone = this.dteacher.phone;
        this.dest.password = this.dteacher.password;
        console.log(this.dest);
        if( this.dest.id.trim() == '' || this.dest.sum.trim() == '' 
           || this.dest.name.trim() == '' || this.dest.phone.trim() == ''
           || this.dest.password.trim() == '' ) {
          showFailToast('内容不能为空');
         
          return; // 终止提交过程
        }else{
            updateTeacherdata(this.dest).then(response=>{ 
            const result = response.data;
            console.log(result);             
            if(result.resultCode == 200){  // 使用严格相等                 
                showSuccessToast('修改成功');
                this.teacherData();
            
            } else {
               showNotify({ type: 'danger', message: '修改错误' });
            }
       }).catch(error => {
        showNotify({type: 'danger', message: '修改失败'});
      });
    }

            this.dteacher = { sum: '', name: '' ,phone: '',password: ''};

    },
  }

}


</script>
<style>
.van-cell {
    background: #E9F1F6;
    border: 1px #12AA9C solid;
}
</style>