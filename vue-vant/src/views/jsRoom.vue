<template>

    <van-tabs style="width: 100%;" v-model:active="active">
      
    <div class="float-container">
        <van-tab   title="教室查询"> 
           
    
            <div  v-for="(item, index) in roomList" :key="index"
            :style="{ marginTop: '5px' }">
              <van-swipe-cell>
                <van-cell-group inset >
                  <van-cell title="教室编号" :value="item.sum" class="classroom-cell"/>
                  <van-cell title="教室名称" :value = "item.name" class="classroom-cell"/>  
                </van-cell-group>
               
                  
                 
              </van-swipe-cell>
            </div>
    
            <div style="height: 390px;" class="shuju">
              <!-- 这里将显示教室数据 -->
            </div>
             
             
            <van-dialog v-model:show="showDialog" title="添加教室" show-cancel-button
             destroy-on-close>
              <van-form >
                <van-cell-group inset>
                  <van-field
                    v-model="droom.sum"
                    name="教室编号"
                    label="教室编号"
                    placeholder="教室编号"
                   
                  />
                  <van-field
                    v-model="droom.name"
                    name="教室名称"
                    label="教室名称"
                    placeholder="教室名称"
                    
                  />
                </van-cell-group>
                <div style="margin: 16px;">
                  <van-button @click="onSubmit"  round block type="primary" native-type="submit">
                    提交
                  </van-button>
                </div>
              </van-form>
    
            </van-dialog>
    
        
          </van-tab>
    </div>
      
    
    
    
      <van-tab title="设备查询">
        
    
        <div  v-for="(item, index) in computerList" :key="index"
            :style="{ marginTop: '5px' }">
              <van-swipe-cell>
                <van-cell-group inset >
                  <van-cell title="设备编号" :value="item.sum" class="classroom-cell"/>
                  <van-cell title="设备名称" :value = "item.name" class="classroom-cell"/>
                  <van-cell title="所属教室" :value = "item.roomname" class="classroom-cell"/>    
                </van-cell-group>
               
                  
                 
              </van-swipe-cell>
            </div>
    
            <div style="height: 390px;" class="shuju">
              <!-- 这里将显示教室数据 -->
              
            </div>
           
             
            <van-dialog v-model:show="showDialog1" title="添加教室" show-cancel-button
             destroy-on-close>
              <van-form >
                <van-cell-group inset>
                  <van-field
                    v-model="dcomputer.sum"
                    name="设备编号"
                    label="设备编号"
                    placeholder="设备编号"
                   
                  />
                  <van-field
                    v-model="dcomputer.name"
                    name="设备名称"
                    label="设备名称"
                    placeholder="设备名称"
                    
                  />
                  <van-field
                    v-model="dcomputer.roomname"
                    is-link
                    readonly
                    label="教室"
                    placeholder="选择教室"
                    @click="showPicker = true"
                  />
                  <van-popup v-model:show="showPicker" destroy-on-close round position="bottom">
                <van-picker
                  :columns="queryroomname"
                  @cancel="showPicker = false"
                  @confirm="onConfirm"
                />
              </van-popup>
    
                  <!-- <van-field
                    v-model="dcomputer.roomname"
                    name="所属教室"
                    label="所属教室"
                    placeholder="所属教室"
                    
                  /> -->
                </van-cell-group>
                <div style="margin: 16px;">
                  <van-button @click="onSubmit1"  round block type="primary" native-type="submit">
                    提交
                  </van-button>
                </div>
              </van-form>
    
            </van-dialog>
    
            
      </van-tab>
    </van-tabs>
    
    
    </template>
    <script>
    import {getRoom} from '../axios/axios';
    import {insertroom} from '../axios/axios';
    import {deleteRoom} from '../axios/axios';
    import {getComputer,insertComputer,deleteComputer} from '../axios/axios';
    
    
    
    export default {
      data() {
        return {
          ddest:{
            sum:'',
            name:'',
            roomname:'',
          },
          dcomputer:{
            sum:'',
            name:'',
            roomname:'',
          },
          dest:{
            sum:'',
            name:'',
          },
          droom:{
            sum:'',
            name:''
          },
          active: 0,
          value: '',
         
          roomList: [],// 存储教室列表数据
          computerList:[],
          showDialog: false,
          showDialog1: false,
          showPicker: false,
          selectedValues: [], // 初始化为空数组
          queryroomname: [],
          
        }
      },
      created() {
        // 组件创建时调用getRoom获取数据
        this.fetchRoomData();
        this.fetchComputerData();
      },
      methods:{
        onConfirm(value) {
          // 支持不同回调格式：可能是数组、{ selectedValues: [] } 或直接的值
          console.log('picker confirm payload:', value);
          let selected = null;
          if (Array.isArray(value)) {
            selected = value[0];
          } else if (value && Array.isArray(value.selectedValues)) {
            selected = value.selectedValues[0];
          } else if (typeof value === 'string' || typeof value === 'number') {
            selected = value;
          }
          if (selected != null) {
            this.dcomputer.roomname = selected;
            // 保持 selectedValues 总是数组，避免被字符串覆盖后导致 Picker 写入失败
            this.selectedValues = [selected];
          }
          // 延迟关闭 Picker，避免内部 DOM 操作与外部状态改变竞争，导致 parentNode 为 null 错误
          setTimeout(() => {
            this.showPicker = false;
          }, 0);
        },
        // 获取设备数据
        async fetchComputerData() {
          try {
            const result = await getComputer();
            if (result && result.data) {
              this.computerList = result.data.datas;
          
              console.log('获取到的设备数据:', this.computerList);
            }
          } catch (error) {
            console.error('获取设备数据失败:', error);
          }
        },
        // 获取教室数据
        async fetchRoomData() {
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
          }
        },
        addComputer(){
          this.showDialog1 = true;
        
        },
        addroom(){
        
            this.showDialog = true;
            console.log(this.showDialog);
        
        },
        onSubmit1(){
            
            this.ddest.sum = this.dcomputer.sum,
            this.ddest.name = this.dcomputer.name;
            this.ddest.roomname = this.dcomputer.roomname;
            console.log(this.ddest);
            if(this.ddest.sum.trim() == '' || this.ddest.name.trim() == '' || this.ddest.roomname.trim() == '') {
              showFailToast('内容不能为空');
             
              return; // 终止提交过程
            }else{
              insertComputer(this.ddest).then(async response => {
                        const result = response.data;             
                        if(result.resultCode == 200){  // 使用严格相等                 
                          showNotify({ type: 'success', message: '添加成功' });
                          // 先刷新数据
                          await this.fetchRoomData();
                          await this.fetchComputerData();
                          // 确保先关闭任何打开的 Picker，再延迟关闭对话框以避免 DOM 竞争
                          this.showPicker = false;
                          setTimeout(() => { this.showDialog1 = false; }, 0);
                          console.log(this.dest);
                        } else {
                          showNotify({ type: 'danger', message: '添加失败，该教室已存在' });
                        }
                      }).catch(error => {
                        showNotify({ type: 'danger', message: '添加出错' });
                      });
    
            }
              // 清空表单数据
              this.dcomputer = { sum: '', name: '' ,roomname: ''};
          
            
        },
        onSubmit(){
         
            this.dest.sum = this.droom.sum,
            this.dest.name = this.droom.name;
            console.log(this.dest);
            if(this.dest.sum.trim() == '' || this.dest.name.trim() == '') {
              showFailToast('内容不能为空');
             
              return; // 终止提交过程
            }else{
              insertroom(this.dest).then(response => {
                        const result = response.data;             
                        if(result.resultCode == 200){  // 使用严格相等                 
                          showNotify({ type: 'success', message: '添加成功' });
                          this.fetchRoomData();
                          this.showDialog = false;
                        } else {
                          showNotify({ type: 'danger', message: '添加失败，该教室已存在' });
                        }
                      }).catch(error => {
                        showNotify({ type: 'danger', message: '添加出错' });
                      });
    
            }
              // 清空表单数据
              this.droom = { sum: '', name: '' };
    
          
            
          
        },
        // 搜索方法
        onSearch() {
          // 实现搜索功能
        },
        // 点击搜索按钮
        onClickButton() {
          this.onSearch();
        },
        deleteComputer(id){
          console.log('删除教室:', id);
    
          deleteComputer(id).then(response => {
                        const result = response.data;             
                        if(result.resultCode === 200){  // 使用严格相等                 
                          showSuccessToast('删除成功');
                          this.fetchComputerData();
                        } else {
                          showFailToast('删除失败,该教室或已绑定其他设备');
                        
                        }
                      }).catch(error => {
                        showFailToast('删除出错：' + error.message);
                      })
        },
        // 删除教室
        deleteRoom(id) {
          // 实现删除功能
          console.log('删除教室:', id);
    
          deleteRoom(id).then(response => {
                        const result = response.data;             
                        if(result.resultCode == 200){  // 使用严格相等                 
                          showSuccessToast('删除成功');
                          this.fetchRoomData();
                        } else {
                          showFailToast('删除失败,该教室或已绑定其他设备');
                        
                        }
                      }).catch(error => {
                        showFailToast('删除出错：' + error.message);
                      })
    
        }
      }
    }
    
    </script>
    <style>
    .van-tab{
     
        border-radius: 5px 5px 5px 5px;
       background-color: aliceblue;
    }
    
    
    .float-container {
        width: 100%;
      
    }
    
    .float-row {
        display: flex;
        align-items: center;
        width: 100%;
        margin: 10px 0;
    }
    
    .float-item {
         
        margin-right: 10px;
         
    }
    .add-classroom-btn {
        position: fixed;
        bottom: 50px;
        left: 0;
        width: 100%;
        z-index: 999;
    }
    
    /* 自定义Cell样式 */
    .classroom-cell :deep(.van-cell__label) {
        width: 301px;
    
    }
    .van-cell{
      background: #b8fdff;;
    }
    
    .shuju {
        margin-bottom: 110px; /* 为底部按钮留出空间 */
    }
    </style>