// pages/edit/edit.js
const {
detail,
option,
update,
add,
list,
follow,
faceMatch,
session,
rubbish,
baiduIdentify
} = require("../../api/index.js")

const des = require('../../utils/des.js')
const utils = require("../../utils/index.js")

Page({

/**
* 页面的初始数据
*/
data: {
    imgIcon: "../../static/upload.png",
editStatus: false,
baseURL:'',
sessionReadArr:[],

detailList: null,
id: "",
cross:"",
ruleForm:{},
userid:getApp().globalData.userInfo.id,
userInfo:getApp().globalData.userInfo,
ro:{
},

meishimingcheng:"",
    meishileixingList:"${column.customize}".split(','),
    meishileixingIndex:null,
meishitupian:"",
guige:"",
    fengweiList:"酸,甜,苦,辣".split(','),
    fengweiIndex:null,
storeupnum: '0',
shangjiazhanghao:"",
shangjiaxingming:"",
price: '0',
},


/**
* 生命周期函数--监听页面加载
*/
async onLoad(options) {
let userid
if (options.id) {
this.setData({
editStatus: true
})


}
if(!this.data.userid){
let nowTable = wx.getStorageSync("nowTable");
const res = await session(nowTable)
getApp().globalData.userInfo=res?.data
userid = res?.data.id
}
let baseURL =wx.getStorageSync('baseURL') + '/'
const id = getApp().globalData.detailId
this.setData({
userid,
refid:id,
baseURL
})
//人脸识别
const meishileixingres = await option('meishileixing/meishileixing')
    meishileixingres.data.unshift('请选择美食类型')
this.setData({
    meishileixingList: meishileixingres.data
})
this.setData({
    fengweiList:  "酸,甜,苦,辣".split(',')
})



let  ro=this.data.ro
if(options?.cross){
var obj = wx.getStorageSync('crossObj');

for (var o in obj){

if(o=='meishimingcheng'){
            this.setData({
                            meishimingcheng: obj[o],
        })
        ro.meishimingcheng = true;
    continue;
}else{
    }


if(o=='meishileixing'){
            this.setData({
                            meishileixing: obj[o],
        })
        ro.meishileixing = true;
    continue;
}else{
    }


if(o=='meishitupian'){
            this.setData({
                meishitupianPath :baseURL+ obj[o].split(",")[0],
        })

        ro.meishitupian = true;
    continue;
}else{
    }


if(o=='guige'){
            this.setData({
                            guige: obj[o],
        })
        ro.guige = true;
    continue;
}else{
    }


if(o=='fengwei'){
            this.setData({
                            fengwei: obj[o],
        })
        ro.fengwei = true;
    continue;
}else{
    }


if(o=='meishixiangqing'){
            this.setData({
                            meishixiangqing: obj[o],
        })
        ro.meishixiangqing = true;
    continue;
}else{
    }


if(o=='storeupnum'){
            this.setData({
                            storeupnum: obj[o],
        })
        ro.storeupnum = true;
    continue;
}else{
    }


if(o=='thumbsupnum'){
            this.setData({
                            thumbsupnum: obj[o],
        })
        ro.thumbsupnum = true;
    continue;
}else{
    }


if(o=='crazilynum'){
            this.setData({
                            crazilynum: obj[o],
        })
        ro.crazilynum = true;
    continue;
}else{
    }


if(o=='clicktime'){
            this.setData({
                            clicktime: obj[o],
        })
        ro.clicktime = true;
    continue;
}else{
    }


if(o=='clicknum'){
            this.setData({
                            clicknum: obj[o],
        })
        ro.clicknum = true;
    continue;
}else{
    }


if(o=='shangjiazhanghao'){
            this.setData({
                            shangjiazhanghao: obj[o],
        })
        ro.shangjiazhanghao = true;
    continue;
}else{
    }


if(o=='shangjiaxingming'){
            this.setData({
                            shangjiaxingming: obj[o],
        })
        ro.shangjiaxingming = true;
    continue;
}else{
    }


if(o=='price'){
            this.setData({
                            price: obj[o],
        })
        ro.price = true;
    continue;
}else{
    }

}
let  statusColumnName=wx.getStorageSync('statusColumnName');
statusColumnName=statusColumnName.replace('[',"").replace(']',"");
this.setData({
ro,
cross:options?.cross,
statusColumnName
})
}

if(id){
// 如果上一级页面传递了id，获取改id数据信息
const   data=getApp().globalData.detailList
    meishileixingres.data.map((item, index) => {
    if (item == data.meishileixing) {
        this.setData({
                meishileixingIndex: index,
                meishileixing: item
        })
                                                                                                                                                                                                                                                                                                    }else if (this.data.meishileixingList.length == 1) {
        this.setData({
                meishileixingIndex: 0,
                meishileixing: v
        })
    }
})


const  def_5= null  ;
this.data.fengweiList.map((v, index) => {
    if (v == data.fengwei|| (v == def_5 && def_5 !=null)) {
        this.setData({
                fengweiIndex: index,
                fengwei: v
        })
    }else if (this.data.fengweiList.length == 1) {
        this.setData({
                fengweiIndex: 0,
                fengwei: v,
                fengweiList:[def_5]
        })
    }
})




const url = wx.getStorageSync("baseURL") + "/"
const detailList = data
let  objtemp= {
detailList,
        meishimingcheng: data.meishimingcheng,
        meishitupian:data?.meishitupian?.split(',')[0],
        meishitupianPath:baseURL+data?.meishitupian?.split(',')[0],
        guige: data.guige,
        meishixiangqing: data.meishixiangqing,
        storeupnum: '0',

        thumbsupnum: '0',

        crazilynum: '0',

        clicktime:utils.getCurrentDate("yMDhms"),
        clicknum: '0',

        shangjiazhanghao: data.shangjiazhanghao,
        shangjiaxingming: data.shangjiaxingming,
        price: '0',

}
this.data.editStatus? getApp().globalData.editorContent=data.meishixiangqing:""
this.setData(objtemp);

//ss读取
let c = this.data
this.setData({
});

}else {
this.setData({
})
}



// ss读取
let sessionReadArr=[]
let shangjiazhanghao= getApp().globalData.userInfo.shangjiazhanghao
ro.shangjiazhanghao=true
this.setData({
        shangjiazhanghao,
})
sessionReadArr.push('shangjiazhanghao')
let shangjiaxingming= getApp().globalData.userInfo.shangjiaxingming
ro.shangjiaxingming=true
this.setData({
        shangjiaxingming,
})
sessionReadArr.push('shangjiaxingming')

this.setData({
cross:options?.cross,
ro,
id,
sessionReadArr

})



},

getUUID () {
return new Date().getTime();
},
onUnload: function () {
console.log('页面被卸载，执行销毁操作');
},
onShow() {














},





















async meishileixingChange(e) {
const selectedIndex = e.detail.value;
let  meishileixing=this.data.meishileixingList[selectedIndex]
this.setData({
    meishileixingIndex: selectedIndex,
    meishileixing
});
},








uploadmeishitupian() {
wx.chooseImage({
count: 1,
sizeType: ['compressed'],
sourceType: ['album', 'camera'],
success: async (res) => {
const tempFilePaths = res.tempFilePaths;
// 本地临时图片的路径
this.setData({
        meishitupianPath: tempFilePaths[0]
})
let _this = this;
// 上传网络图片
const baseURL = wx.getStorageSync('baseURL')
wx.uploadFile({
    url: `${baseURL}/file/upload`,
    filePath: res.tempFilePaths[0],
    name: 'file',
    header: {
        'Token': wx.getStorageSync('token')
    },
    success: (uploadFileRes) => {
        let result = JSON.parse(uploadFileRes.data);
        // result.file是上传成功为网络图片的名称
        if (result.code == 0) {
                        this.setData({
                    meishitupian: 'file/' + result.file
            })
        } else {
            wx.showToast({
                title: result.msg,
                icon: 'none',
                duration: 2000
            });
        }
    }
})

this.setData({
    face: tempFilePaths[0]
});

}
})
},
















async fengweiChange(e) {
const selectedIndex = e.detail.value;
let  fengwei=this.data.fengweiList[selectedIndex]
this.setData({
    fengweiIndex: selectedIndex,
    fengwei
});
},








































onclicktimeTap(){
this.setData({
showclicktime: true,
})
},
clicktimeTap(e) {
this.setData({
clicktime: e.detail.data
})

},






































async submit() {
let that = this
var query = wx.createSelectorQuery();










if(this.data.clicktime?.includes("请选择") || this.data.clicktime==""){
wx.showToast({
icon: "none",
title: `最近点击时间不能为空`,
})
return
}





const baseURL = wx.getStorageSync('baseURL') + "/"
const regex = new RegExp(baseURL, "g");
const obj={
meishimingcheng: this.data. meishimingcheng,
meishileixing: this.data. meishileixing,
meishitupian:this.data.meishitupian?.replace(regex, ""),
guige: this.data. guige,
fengwei: this.data. fengwei,
meishixiangqing: getApp().globalData.editorContent,
storeupnum: this.data. storeupnum,
clicknum: this.data.clicknum?this.data.clicknum:"0",
shangjiazhanghao: this.data. shangjiazhanghao,
shangjiaxingming: this.data. shangjiaxingming,
price: this.data. price,
}
const detailId= getApp().globalData.detailId
const tableName= `meishixinxi`

//跨表计算判断
var obj2;
var  ruleForm=obj
obj2 = ruleForm
this.data.refid==""? ruleForm['refid']= getApp().globalData.detailId:""
ruleForm['userid']=getApp().globalData.userInfo.id
var userInfo=getApp().globalData.userInfo


const sessionReadArr=this.data.sessionReadArr
const phonePattern = /^\(?\d{3}\)?[-.\s]?\d{3}[-.\s]?\d{4}$/;
const mobilePattern = /^(?:\+?86)?1[3-9]\d{9}$/;
const emailPattern = /^[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}$/;
const idPattern = /^[1-9]\d{5}(18|19|20)\d{2}(0[1-9]|1[0-2])(0[1-9]|[1-2]\d|3[0-1])\d{3}[\dxX]$/;
const urlPattern = /^(http|https):\/\/[\w\-]+(\.[\w\-]+)+[/#?]?.*$/;

if(!this.data.meishimingcheng ){
wx.showToast({
    icon: "none",
    title: `美食名称不能为空`,
})
return
}















if(this.data.meishileixingList[this.data.meishileixingIndex]==undefined ){
wx.showToast({
icon: "none",
title: `美食类型不能为空`,
})
return
}



























if(this.data.fengweiList[this.data.fengweiIndex]==undefined ){
wx.showToast({
icon: "none",
title: `风味不能为空`,
})
return
}













let meishixiangqing=  getApp().globalData.editorContent
ruleForm['meishixiangqing']=getApp().globalData.editorContent
if(meishixiangqing==='' ){
wx.showToast({
icon: "none",
title: `美食详情不能为空`,
})
return
}











































































//更新跨表属性
var crossuserid;
var crossrefid;
var crossoptnum;

if(this.data.cross) {
wx.setStorageSync('crossCleanType', true);
var statusColumnName = wx.getStorageSync('statusColumnName');
var statusColumnValue = wx.getStorageSync('statusColumnValue');
if (statusColumnName != '') {
obj2 = wx.getStorageSync('crossObj');
if (!statusColumnName.startsWith("[")) {
for (var o in obj2) {
if (statusColumnName.includes(o)){
    obj2[o] = statusColumnValue;
}

}
var table = wx.getStorageSync('crossTable');
await update(table, obj2)
} else {

crossuserid =getApp().globalData.userInfo.id
crossrefid =  this.data.id
crossoptnum = wx.getStorageSync('statusColumnName');
crossoptnum = crossoptnum.replace(/\[/, "").replace(/\]/, "");
}
}
}
this.data.cross ? (crossrefid = this.data.id, crossuserid =this.data.userid) : ""

if(crossrefid && crossuserid) {
ruleForm['crossuserid'] = this.data.userid
ruleForm['crossrefid'] =this.data.id

this.setData({
ruleForm
})
let params = {
page: 1,
limit: 10,
crossuserid: crossuserid,
crossrefid: crossrefid,
}
const tips = wx.getStorageSync('tips')
let corssRes = await list(`meishixinxi`, params)
crossoptnum = wx.getStorageSync('statusColumnName');
crossoptnum = crossoptnum.match(/\d+/g);
if (corssRes.data.total >= parseInt(crossoptnum)) {
wx.showToast({
icon: "none",
title: tips,
})
wx.removeStorageSync('crossCleanType');
return ;
}
else {


//跨表计算















if (ruleForm.id ) {
await update(`meishixinxi`, ruleForm)
}
else {
await add(`meishixinxi`, ruleForm)
}
}


}
else {


//跨表计算
if (ruleForm.id || this.data.editStatus) {
this.data.editStatus?ruleForm['id']= getApp().globalData.detailId:""
await update(`meishixinxi`, ruleForm)
}
else {
await add(`meishixinxi`, ruleForm)
}
}
getApp().globalData.editorContent=''
wx.showToast({
title: '提交成功',
icon: "none"
})
const preId = getApp().globalData.detailId

if(table){
let res = await detail(table, preId)
if(res.code==0){
getApp().globalData.detailList = res.data
}

}



wx.navigateBack({
delta: 1,
complete: () => {
// 触发事件通知，传递需要更新的数据
const pages = getCurrentPages();
if (pages.length >= 1) {
const prePage = pages[pages.length - 1];
prePage.onLoad(); //
}
}
})













},

onHide() {

},

/**
* 生命周期函数--监听页面卸载
*/
onUnload() {

},


/**
* 页面相关事件处理函数--监听用户下拉动作
*/
onPullDownRefresh() {

},

/**
* 页面上拉触底事件的处理函数
*/
onReachBottom() {

},

/**
* 用户点击右上角分享
*/
onShareAppMessage() {

}
})