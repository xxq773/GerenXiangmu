import axios from 'axios'

const HolidayHttp = axios.create({
    baseURL:'http://localhost:8080/api/',
    timeout:1000
});
//192.168.135.94
//localhost:8080
//GET http://localhost:8080/api/room/queryRoom
export function getRoom(){
    let url = 'room/queryRoom';
    return HolidayHttp.get(url)
}
//http://localhost:8080/api/room/addRoom
export function insertroom(dest){
    let url = 'room/addRoom';
    return HolidayHttp.post(url,dest)
}

//http://localhost:8080/api/room/deleteRoom/50
export function deleteRoom(id){
    let url = 'room/deleteRoom/'+id;
    return HolidayHttp.post(url)
}


//http://localhost:8080/api/ClassAndStudent/getAddress/2
export function getAddress(id){
    let url = 'ClassAndStudent/getAddress/'+id;
    return HolidayHttp.post(url)
}


//http://localhost:8080/api/computer/queryComputer
export function getComputer(){
    let url = 'computer/queryComputer';
    return HolidayHttp.get(url)
}

//http://localhost:8080/api/computer/addComputer
export function insertComputer(dest){
    let url = 'computer/addComputer';
    return HolidayHttp.post(url,dest)
}

//http://localhost:8080/api/computer/deleteComputer/28
export function deleteComputer(id){
    let url = 'computer/deleteComputer/'+id;
    return HolidayHttp.post(url)
}

//http://localhost:8080/api/time/queryTime
export function getTime(){
    let url = 'time/queryTime';
    return HolidayHttp.get(url)
}


//http://localhost:8080/api/time/addTime
export function addTime(dest){
    let url = 'time/addTime';
    return HolidayHttp.post(url,dest)
}

//http://localhost:8080/api/class/queryClass
export function getClass(){
    let url = 'class/queryClass';
    return HolidayHttp.get(url)
}

//http://localhost:8080/api/course/queryCourse
export function getCourse(){
    let url = 'course/queryCourse';
    return HolidayHttp.get(url)
}

//http://localhost:8080/api/teacher/queryTeacher
export function getTeacher(){
    let url = 'teacher/queryTeacher';
    return HolidayHttp.get(url)
}

//http://localhost:8080/api/time/deleteTime/{{id}}
export function deleteTime(id){
    let url = 'time/deleteTime/'+id;
    return HolidayHttp.post(url)
}

//http://localhost:8080/api/Malfuntions/queryMalfuntions
export function getqueryMalfuntions(){
    let url = 'Malfuntions/queryMalfuntions';
    return HolidayHttp.get(url)
}

//http://localhost:8080/api/Malfuntions/addMalfuntion
export function addMalfuntion(dest){
    let url = 'Malfuntions/addMalfuntion';
    return HolidayHttp.post(url,dest)
}

//http://localhost:8080/api/Malfuntions/deleteMalfuntion/6
export function deleteMalfuntion(id){
    let url = 'Malfuntions/deleteMalfuntion/'+id;
    return HolidayHttp.post(url)
}

//http://localhost:8080/api/Login/queryLogin
//http://localhost:8080/api/Login/queryLogin
export function queryLogin(dest){
    let url = 'Login/queryLogin';
    return HolidayHttp.post(url,dest)
}

//http://localhost:8080/api/Login/selecttaecherid
export function selecttaecherid(){
    let url = 'Login/selecttaecherid';
    return HolidayHttp.get(url)
}

//http://localhost:8080/api/Login/updateTeacher
export function updateTeacherdata(dest){
    let url = 'Login/updateTeacher';
    return HolidayHttp.post(url,dest)
}




