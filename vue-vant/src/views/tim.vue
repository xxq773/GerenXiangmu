<template>


<div  v-for="(item, index) in timeList" :key="index"
        :style="  { marginTop: '5px' }">
          <van-swipe-cell>
            <van-cell-group inset >
              <van-cell title="预约编号" :value="item.sum" class="classroom-cell"/>
              <van-cell title="预约名称" :value = "item.name" class="classroom-cell"/>
              <van-cell title="预约人" :value = "item.teachername" class="classroom-cell"/>
              <van-cell title="开始时间" :value="item.starttime" class="classroom-cell"/>
              <van-cell title="结束时间" :value = "item.endtime" class="classroom-cell"/>
              <van-cell title="课程名称" :value = "item.coursename" class="classroom-cell"/>
              <van-cell title="预约教室" :value="item.roomname" class="classroom-cell"/>
              <van-cell title="上课年级" :value = "item.classage" class="classroom-cell"/>
              <van-cell title="上课班级" :value = "item.classname" class="classroom-cell"/>    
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
                v-model="dtime.sum"
                name="预约编号"
                label="预约编号"
                placeholder="预约编号"
               
              />
              <van-field
                v-model="dtime.name"
                name="预约名称"
                label="预约名称"
                placeholder="预约名称"
                
              />
              <!-- // -->
              
              <van-field
                v-model="dtime.teachername"
                is-link
                readonly
                label="预约人"
                placeholder="预约人"
                @click="showteachername = true"
              />
            <van-popup v-model:show="showteachername" destroy-on-close round position="bottom">
              <van-picker
                :model-value="selectedValues"
                :columns="queryteachername"
                @cancel="showteachername = false"
                @confirm="onConfirmteachername"
              />
            </van-popup>

<!--  -->
             <van-field
                v-model="dtime.coursename"
                is-link
                readonly
                label="课程名称"
                placeholder="课程名称"
                @click="showcoursename = true"
              />
            <van-popup v-model:show="showcoursename" destroy-on-close round position="bottom">
              <van-picker
                :model-value="selectedValues"
                :columns="querycoursename"
                @cancel="showcoursename = false"
                @confirm="onConfirmcoursename"
              />
            </van-popup>

              <van-field
                v-model="dtime.starttime"
                is-link
                readonly
                label="开始时间"
                placeholder="选择开始时间"
                @click="showstarttime = true"
              />
              <van-popup v-model:show="showstarttime" destroy-on-close round position="bottom">
                <van-picker-group
                  title="选择开始时间"                
                  :tabs="['选择日期', '选择时间']"
                  @confirm="onConfirmStarttime"
                  @cancel="onCancel"
                >
                  <van-date-picker
                    v-model="currentDate1"
                    :min-date="minDate"
                    :max-date="maxDate"
                  />
                  <van-time-picker v-model="currentTime1" />
                </van-picker-group>
              </van-popup>

              <van-field
                v-model="dtime.endtime"
                is-link
                readonly
                label="结束时间"
                placeholder="选择结束时间"
                @click="showendtime = true"
              />
              <van-popup v-model:show="showendtime" destroy-on-close round position="bottom">
                <van-picker-group
                  title="选择结束时间"                
                  :tabs="['选择日期', '选择时间']"
                  @confirm="onConfirmendtime"
                  @cancel="onCancel"
                >
                  <van-date-picker
                    v-model="currentDate2"
                    :min-date="minDate"
                    :max-date="maxDate"
                  />
                  <van-time-picker v-model="currentTime2" />
                </van-picker-group>
              </van-popup>


              <van-field
                v-model="dtime.roomname"
                is-link
                readonly
                label="教室"
                placeholder="选择教室"
                @click="showPicker = true"
              />
            <van-popup v-model:show="showPicker" destroy-on-close round position="bottom">
              <van-picker
                :model-value="selectedValues"
                :columns="queryroomname"
                @cancel="showPicker = false"
                @confirm="onConfirm"
              />
            </van-popup>
<!--  -->
         

              <!--  -->
              <van-field
                v-model="dtime.classname"
                is-link
                readonly
                label="上课班级"
                placeholder="上课班级"
                @click="showclassname = true"
              />
            <van-popup v-model:show="showclassname" destroy-on-close round position="bottom">
              <van-picker
                :model-value="selectedValues"
                :columns="queryclassname"
                @cancel="showclassname = false"
                @confirm="onConfirmclassname"
              />
            </van-popup>


            </van-cell-group>
            <div style="margin: 16px;">
              <van-button @click="onSubmit"  round block type="primary" native-type="submit">
                提交
              </van-button>
            </div>
          </van-form>

        </van-dialog>

        <van-button @click="addTime" class="add-classroom-btn" type="primary">添加预约信息</van-button>
 
    
</template>
<script>
import {getTime,addTime,deleteTime} from '../axios/axios';
import {getRoom,getClass,getCourse,getTeacher} from '../axios/axios';


export default {
  data() {
    return {
      dtime:{
            sum: '',
            name: '',
            teachername: '',
            starttime: '',
            endtime: '',
            coursename: '',
            roomname: '',
           
            classname: '',
      },
      dest:{
            sum: '',
            name: '',
            teachername: '',
            starttime: '',
            endtime: '',
            coursename: '',
            roomname: '',
          
            classname: '',


      },
      timeList:[],
      showDialog: false,
      queryroomname:[],
      showPicker: false,
      selectedValues: [], // 初始化为空数组
      currentDate: new Date(),
      currentTime: [new Date().getHours(), new Date().getMinutes()],
      minDate: new Date(),
      maxDate: new Date(new Date().getFullYear() + 1, 11, 31),
      showstarttime: false,
      showendtime:false,
      


      Class:{
        id: '',
        age: '',
        name: ''
      },
      Course:{
        id: '',
        sum: '',
        name: '',
        teacherid: ''
      },
      Teacher:{ 
        id: '',
        sum: '',
        name: '',
        password: ''
      },
      queryclassname:[],
     
      querycoursename:[],
      queryteachername:[],
      showteachername:false,

      showclassname: false,
      showcoursename: false,
      

    }
   
    
  } ,
  computed: {
    formattedStarttime() {
      const date = this.currentDate;
      const time = this.currentTime;
      const year = date.getFullYear();
      const month = String(date.getMonth() + 1).padStart(2, '0');
      const day = String(date.getDate()).padStart(2, '0');
      const hours = String(time[0]).padStart(2, '0');
      const minutes = String(time[1]).padStart(2, '0');
      return `${year}-${month}-${day} ${hours}:${minutes}`;
    }
  },
  created() {
    // 组件创建时调用getRoom获取数据
    this.fetchgetTimeData();
    
  },
  methods:{
    onSubmit(){
        
        this.dest.sum = this.dtime.sum,
        this.dest.name = this.dtime.name;
        this.dest.teachername = this.dtime.teachername;
        this.dest.starttime = this.dtime.starttime;
        this.dest.endtime = this.dtime.endtime;
        this.dest.coursename = this.dtime.coursename;
        this.dest.roomname = this.dtime.roomname;      
        this.dest.classname = this.dtime.classname;
        console.log('123131231'+this.dest);
        if(this.dest.sum.trim() == '' || this.dest.name.trim() == ''
        || this.dest.teachername.trim() == '' || this.dest.starttime.trim() == ''
        || this.dest.endtime.trim() == '' || this.dest.coursename.trim() == ''
        || this.dest.roomname.trim() == '' || this.dest.classname.trim() == '') {
          showFailToast('内容不能为空');
         
          return; // 终止提交过程
        }else{
          console.log(this.dest);
          addTime(this.dest).then(response => {
                    const result = response.data;
                    console.log(result);             
                    if(result.resultCode == 200){  // 使用严格相等                 
                      showNotify({ type: 'success', message: '添加成功' });
                      this.fetchRoomData();
                      
                    } else {
                      showNotify({ type: 'danger', message: '添加失败，该教室已存在' });
                    }
                  }).catch(error => {
                    console.log(response); 
                    showNotify({ type: 'danger', message: '添加出错' });
                  });

        }
          // 清空表单数据
          this.dtime = {  sum: '',
            name: '',
            teachername: '',
            starttime: '',
            endtime: '',
            coursename: '',
            roomname: '',
            classage: '',
            classname: '', };

    },
    onConfirmendtime(values){
      console.log('Selected date and time:', values);
      const date = values[0]; //selectedOptions    
      const time = values[1];
      const year = date.selectedValues[0];
      const month = date.selectedValues[1];
      const day =  date.selectedValues[2];
      const hours = time.selectedValues[0];
      const minutes = time.selectedValues[1];
      const ss = '00';
      const yymmdd = year+'-'+month+'-'+day+' '+hours+':'+minutes+':'+ss;
      console.log('Formatted start time:' +yymmdd);
      this.dtime.endtime = yymmdd;
      console.log('Updated dtime.endtime:', this.dtime.endtime);
      this.showendtime = false;
  
      console.log(this.dtime.endtime);
      this.showendtime = false;
    },
  onConfirmStarttime(values) {
    console.log('Selected date and time:', values);
      const date = values[0]; //selectedOptions    
      const time = values[1];
      const year = date.selectedValues[0];
      const month = date.selectedValues[1];
      const day =  date.selectedValues[2];
      const hours = time.selectedValues[0];
      const minutes = time.selectedValues[1];
      const ss = '00';
      const yymmdd = year+'-'+month+'-'+day+' '+hours+':'+minutes+':'+ss;
      console.log('Formatted start time:' +yymmdd);
      this.dtime.starttime = yymmdd;
      console.log('Updated dtime.starttime:', this.dtime.starttime);
      this.showstarttime = false;
  
      console.log(this.dtime.starttime);
      this.showstarttime = false;
    },
    onCancel() {
      this.showstarttime = false;
    },

    onConfirm(value) {
      console.log(value);

      if (Array.isArray(value.selectedValues) && value.selectedValues.length > 0) {
        this.dtime.roomname = value.selectedValues[0];
        this.selectedValue = value.selectedValues[0]; // 更新选中的值
      }
      console.log( this.dtime.roomname );
      this.showPicker = false;
    },
    async fetchgetTimeData() {
      try {
        const result = await getTime();
        if (result && result.data && Array.isArray(result.data.datas)) {
          this.timeList = result.data.datas.map(item => ({
            ...item,
            starttime: this.formatDateTime(item.starttime),
            endtime: this.formatDateTime(item.endtime)
          }));

          console.log('获取到的教室数据:', this.timeList);
        } else {
          console.warn('No valid data received from getTime');
          this.timeList = [];
        }
      } catch (error) {
        console.error('获取教室数据失败:', error);
        this.timeList = [];
      }



          //  // 确保每一项都是对象并提取教室名称
          //  if (Array.isArray(this.timeList)) {
          //   this.queryroomname = this.timeList.map(room => ({
          //     text: room.name,
          //     value: room.name
          //   }));
          //   console.log('Extracted classroom names:', this.queryroomname);
          // } else {
          //   console.warn('timeList is not an array:', this.timeList);
          //   this.queryroomname = [];
          // }
           
        
    },
    formatDateTime(dateTimeString) {
      if (!dateTimeString) return '';
      return dateTimeString.replace(/-\d{2}:\d{2}$/g, '').replace(/\.\d{3}/, '').replace('T', '-').split('+')[0];
    },
    addTime(){
     
        getRoom().then(response=>{
          const result = response.data.datas;
          this.queryroomname = result.map(room => ({
              text: room.name,
              value: room.name
            }));
        });

        getClass().then(response=>{
          const result = response.data.datas;
          
            this.queryclassname = result.map(room => ({
              text: room.name,
              value: room.name
            }));
        });
        getCourse().then(response=>{
          const result = response.data.datas;
          this.querycoursename = result.map(room => ({
              text: room.name,
              value: room.name
            }));
        });
        getTeacher().then(response=>{
          const result = response.data.datas;
          this.queryteachername = result.map(room => ({
              text: room.name,
              value: room.name
            }));
        });
      
        this.showDialog = true;
        console.log(this.showDialog);

    },
    onConfirmteachername(value){
        console.log(value);
        if (Array.isArray(value.selectedValues) && value.selectedValues.length > 0) {
        this.dtime.teachername = value.selectedValues[0];
        this.selectedValue = value.selectedValues[0]; // 更新选中的值
      }
      console.log( this.dest.teachername );
      this.showteachername = false;
    },
    onConfirmcoursename(value){
      console.log(value);
        if (Array.isArray(value.selectedValues) && value.selectedValues.length > 0) {
        this.dtime.coursename = value.selectedValues[0];
        this.selectedValue = value.selectedValues[0]; // 更新选中的值
      }
      console.log( this.Course.name );
      this.showcoursename = false;
    },
   
    onConfirmclassname(value){
      console.log(value);
        if (Array.isArray(value.selectedValues) && value.selectedValues.length > 0) {
        this.dtime.classname = value.selectedValues[0];
        this.selectedValue = value.selectedValues[0]; // 更新选中的值
      }
      console.log( this.Class.name );
      this.showclassname = false;
    },
    deleteTimes(id){
      console.log('删除预约记录:', id);

      deleteTime(id).then(response => {
                    const result = response.data;             
                    if(result.resultCode == 200){  // 使用严格相等                 
                      showSuccessToast('删除成功');
                      this.fetchgetTimeData();
                    } else {
                      showFailToast('删除失败');
                    
                    }
                  }).catch(error => {
                    showFailToast('删除出错：' + error.message);
                  })
    },

  },
  
  }






 


</script>
<style>

</style>