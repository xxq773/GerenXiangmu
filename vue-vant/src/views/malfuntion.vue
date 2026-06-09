<template>


    <div  v-for="(item, index) in malfuntionList" :key="index"
            :style="  { marginTop: '5px' }">
              <van-swipe-cell>
                <van-cell-group inset >
                  <van-cell title="教室名称" :value="item.roomname" class="classroom-cell"/>
                  <van-cell title="设备名称" :value = "item.computername" class="classroom-cell"/>
                  <van-cell title="故障描述" :value = "item.cause" class="classroom-cell"/>
                  <van-cell title="上报人" :value="item.teachername" class="classroom-cell"/>
                  <van-cell title="处理情况" :value = "item.state" class="classroom-cell"/>
 
                </van-cell-group>
               
                  
                  <template #right>
                      <van-button square type="danger" text="删除" @click="deleteTimes(item.id)" />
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
                v-model="dMaifuntion.roomname"
                is-link
                readonly
                label="教室"
                placeholder="选择教室"
                @click="showPicker = true"
              />
              <van-popup v-model:show="showPicker" destroy-on-close round position="bottom">
            <van-picker
              :model-value="selectedValues1"
              :columns="queryroomname"
              @cancel="showPicker = false"
              @confirm="onConfirmRoom"
            />
          </van-popup>

          <van-field
                v-model="dMaifuntion.computername"
                is-link
                readonly
                label="设备"
                placeholder="选择设备"
                @click="showPicker1 = true"
              />
              <van-popup v-model:show="showPicker1" destroy-on-close round position="bottom">
            <van-picker
              :model-value="selectedValues2"
              :columns="querycomputername"
              @cancel="showPicker1 = false"
              @confirm="onConfirmComputer"
            />
          </van-popup>

              <van-field
                v-model="dMaifuntion.cause"
                name="故障描述"
                label="故障描述"
                placeholder="故障描述"
               
              />

              <van-field
                v-model="dMaifuntion.teachername"
                is-link
                readonly
                label="上报人"
                placeholder="选择上报人"
                @click="showPicker2 = true"
              />
              <van-popup v-model:show="showPicker2" destroy-on-close round position="bottom">
            <van-picker
              :model-value="selectedValues3"
              :columns="queryteachername"
              @cancel="showPicker2 = false"
              @confirm="onConfirmTeacher"
            />
          </van-popup>

              <van-field
                v-model="dMaifuntion.state"
                name="处理情况"
                label="处理情况"
                placeholder="处理情况"
                
              />
           

             
            </van-cell-group>
            <div style="margin: 16px;">
              <van-button @click="onSubmit"  round block type="primary" native-type="submit">
                提交
              </van-button>
            </div>
          </van-form>

        </van-dialog>

        <van-button @click="addMalfuntionto" class="add-classroom-btn" type="primary">添加报障信息</van-button>
 
 
    
</template>
<script>
import { getqueryMalfuntions,addMalfuntion,deleteMalfuntion } from '../axios/axios';
import { getRoom,getComputer,getTeacher } from '../axios/axios';

export default {
  data() {
    return {
        malfuntionList:[],
        roomList:[],
        computerList:[],
        TeacherList:[],
        dMaifuntion:{
            roomname:'',
            computername:'',
            cause:'',
            teachername:'',
            state:'',

        },
        dest:{
            roomname:'',
            computername:'',
            cause:'',
            teachername:'',
            state:'',

        },
        showDialog: false,
        showPicker: false,
        showPicker1: false,
        showPicker2: false,
        queryroomname:[],
        querycomputername:[],
        queryteachername:[],
        selectedValues1:[],
        selectedValues2:[],
        selectedValues3:[],

    }
  },
  created() {
    // 组件创建时调用getRoom获取数据
    this.fetchgetMalfuntionsData();
    this.fetchgetMalfuntions();
  },
  methods:{
    async fetchgetMalfuntionsData() {
      try {
        const result = await getqueryMalfuntions();
        if (result && result.data) {
          this.malfuntionList = result.data.datas;
      
          console.log('获取到的设备数据:', this.malfuntionList);
        }
      } catch (error) {
        console.error('获取设备数据失败:', error);
      }
    },
    addMalfuntionto(){
        this.showDialog = true;
        this.dMaifuntion.state = "处理中";
     },
     async fetchgetMalfuntions(){
        try {
        const result = await getRoom();
        if (result && result.data) {
          this.roomList = result.data.datas;

           // 确保每一项都是对象并提取教室名称
           if (Array.isArray(this.roomList)) {
            this.queryroomname = this.roomList.map(room => ({
              text: room.name,
              value: room.name
            }));
            console.log('Extracted classroom names:', this.queryroomname);
          } else {
            console.warn('roomList is not an array:', this.roomList);
            this.queryroomname = [];
          }
           
           console.log(this.queryroomname);
          console.log('获取到的教室数据:', this.roomList);
        }
      } catch (error) {
        console.error('获取教室数据失败:', error);
      };

      try {
        const result = await getComputer();
        if (result && result.data) {
          this.computerList = result.data.datas;

           // 确保每一项都是对象并提取教室名称
           if (Array.isArray(this.computerList)) {
            this.querycomputername = this.computerList.map(room => ({
              text: room.name,
              value: room.name
            }));
            console.log('Extracted classroom names:', this.querycomputername);
          } else {
            console.warn('computerList is not an array:', this.computerList);
            this.querycomputername = [];
          }
           
           console.log(this.querycomputername);
          console.log('获取到的教室数据:', this.computerList);
        }
      } catch (error) {
        console.error('获取教室数据失败:', error);
      };

      try {
        const result = await getTeacher();
        if (result && result.data) {
          this.TeacherList = result.data.datas;

           // 确保每一项都是对象并提取教室名称
           if (Array.isArray(this.TeacherList)) {
            this.queryteachername = this.TeacherList.map(room => ({
              text: room.name,
              value: room.name
            }));
            console.log('Extracted classroom names:', this.queryteachername);
          } else {
            console.warn('TeacherList is not an array:', this.computerList);
            this.queryteachername = [];
          }
           
           console.log(this.queryteachername);
          console.log('获取到的教室数据:', this.computerList);
        }
      } catch (error) {
        console.error('获取教室数据失败:', error);
      };

     },
     onConfirmRoom(value){
        console.log(value);
      
      if (Array.isArray(value.selectedValues) && value.selectedValues.length > 0) {
        this.dMaifuntion.roomname = value.selectedValues[0];
        this.selectedValues1 = value.selectedValues[0]; // 更新选中的值
      }
      console.log( this.dMaifuntion.roomname );
      this.showPicker = false;
     },
     onConfirmComputer(value){
        console.log(value);
      
      if (Array.isArray(value.selectedValues) && value.selectedValues.length > 0) {
        this.dMaifuntion.computername = value.selectedValues[0];
        this.selectedValues2 = value.selectedValues[0]; // 更新选中的值
      }
      console.log( this.dMaifuntion.computername );
      this.showPicker1 = false;
     },
     onConfirmTeacher(value){
        console.log(value);
      
      if (Array.isArray(value.selectedValues) && value.selectedValues.length > 0) {
        this.dMaifuntion.teachername = value.selectedValues[0];
        this.selectedValues3 = value.selectedValues[0]; // 更新选中的值
      }
      console.log( this.dMaifuntion.teachername );
      this.showPicker2 = false;
     },
     onSubmit(){
        this.dest.roomname = this.dMaifuntion.roomname;
        this.dest.computername = this.dMaifuntion.computername;
        this.dest.cause = this.dMaifuntion.cause;
        this.dest.teachername = this.dMaifuntion.teachername;
        this.dest.state = this.dMaifuntion.state;
        console.log(this.dest);
        if(this.dest.roomname.trim() == '' || this.dest.computername.trim() == '' 
           || this.dest.cause.trim() == '' || this.dest.teachername.trim() == ''
           || this.dest.state.trim() == '' ) {
          showFailToast('内容不能为空');
         
          return; // 终止提交过程
        }else{
            addMalfuntion(this.dest).then(response => {
                    const result = response.data;             
                    if(result.resultCode == 200){  // 使用严格相等                 
                      showNotify({ type: 'success', message: '添加成功' });
                      this.fetchgetMalfuntionsData();
                      
                    } else {
                      showNotify({ type: 'danger', message: '添加失败' });
                    }
                  }).catch(error => {
                    showNotify({ type: 'danger', message: '添加出错' });
                  });

        }
          // 清空表单数据
          this.dMaifuntion = {  roomname:'',
            computername:'',
            cause:'',
            teachername:'',
            state:'', };

     },
     deleteTimes(id){

        console.log('删除预约:', id);

        deleteMalfuntion(id).then(response => {
                    const result = response.data;             
                    if(result.resultCode == 200){  // 使用严格相等                 
                      showSuccessToast('删除成功');
                      this.fetchgetMalfuntionsData();
                    } else {
                      showFailToast('删除失败');
                    
                    }
                  }).catch(error => {
                    showFailToast('删除出错：' + error.message);
                  })

     }
  
  },
}




</script>
<style>
    
</style>