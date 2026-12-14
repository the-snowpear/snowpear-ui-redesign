

//************************* 把数字金额转换成中文大写数字的函数(可处理负值) *********************************//
function changeNumMoneyToChinese(money)
{
    var cnNums = new Array("零", "壹", "贰", "叁", "肆", "伍", "陆", "柒", "捌", "玖"); //汉字的数字
    var cnIntRadice = new Array("", "拾", "佰", "仟"); //基本单位
    var cnIntUnits = new Array("", "万", "亿", "兆"); //对应整数部分扩展单位
    var cnDecUnits = new Array("角", "分", "毫", "厘"); //对应小数部分单位
    var cnInteger = "整"; //整数金额时后面跟的字符
    var cnIntLast = "元"; //整型完以后的单位
    var maxNum = 999999999999999.9999; //最大处理的数字
    var IntegerNum; //金额整数部分
    var DecimalNum; //金额小数部分
    var ChineseStr = ""; //输出的中文金额字符串
    var parts; //分离金额后用的数组，预定义    
    var Symbol="";//正负值标记
    if (money == "") {
        return "";
    }

    money = parseFloat(money);
    if (money >= maxNum) {
        alert('超出最大处理数字');
        return "";
    }
    if (money == 0) {
        ChineseStr = cnNums[0] + cnIntLast + cnInteger;
        return ChineseStr;
    }
    if(money<0)
    {
        money=-money;
        Symbol="负 ";        
    }
    money = money.toString(); //转换为字符串
    if (money.indexOf(".") == -1) {
        IntegerNum = money;
        DecimalNum = '';
    } else {
        parts = money.split(".");
        IntegerNum = parts[0];
        DecimalNum = parts[1].substr(0, 4);
    }
    if (parseInt(IntegerNum, 10) > 0) { //获取整型部分转换
        var zeroCount = 0;
        var IntLen = IntegerNum.length;
        for (var i = 0; i < IntLen; i++) {
            var n = IntegerNum.substr(i, 1);
            var p = IntLen - i - 1;
            var q = p / 4;
            var m = p % 4;
            if (n == "0") {
                zeroCount++;
            }
            else {
                if (zeroCount > 0) {
                    ChineseStr += cnNums[0];
                }
                zeroCount = 0; //归零
                ChineseStr += cnNums[parseInt(n)] + cnIntRadice[m];
            }
            if (m == 0 && zeroCount < 4) {
                ChineseStr += cnIntUnits[q];
            }
        }
        ChineseStr += cnIntLast;
        //整型部分处理完毕
    }
    if (DecimalNum != '') { //小数部分
        var decLen = DecimalNum.length;
        for (var i = 0; i < decLen; i++) {
            var n = DecimalNum.substr(i, 1);
            if (n != '0') {
                ChineseStr += cnNums[Number(n)] + cnDecUnits[i];
            }
        }
    }
    if (ChineseStr == '') {
        ChineseStr += cnNums[0] + cnIntLast + cnInteger;
    } else if (DecimalNum == '') {
        ChineseStr += cnInteger;
    }
    ChineseStr = Symbol +ChineseStr;
    
    return ChineseStr;
}

//输入框只能输入数字
function OnlyNumber(c){
    if(/[^\d.]/.test(c.val())){
// 		var temp=c.val().replace(/[^\d]/g,'');
//		$(this).val(temp);
        alert("错误：该输入框只能输入数字！");
    }
    var temp=c.val().replace(/[^\d.]/g,'');    //清除数字和小数点以外的字符
    temp = temp.replace(/\.{2,}/g,'.');    //只保留第一个小数点，清除多余的
//   	temp = temp.replace(".","$#$"),replace(/\./g,""),replace("$#$",".");    
    temp = temp.replace(/^(\-)*(\d+)\.(\d\d).*$/,"$1$2.$3");    //只能输入两个小数
    if (temp.indexOf(".") < 0 && temp != "")      //如果没有小数点，首位不能为0
    {
        temp = parseFloat(temp);
    }
    if (temp == "0" || temp == "0.0" || temp == "0.00")
    {
        temp = "";
    }
    return temp;
}

//输入框只能输入整数
function OnlyInt(c){
   
    var temp=c.replace(/[^\d]/g,'');    //清除数字以外的字符
   
    return temp;
}

    //时间格式化   yyyy-mm-dd
    function formatDate(time){
        if (time != "")
        {
            var date = new Date(time);

            var year = date.getFullYear(),
                month = date.getMonth()+1,//月份是从0开始的
                day = date.getDate(),
                hour = date.getHours(),
                min = date.getMinutes();
            //    sec = date.getSeconds();
            var preArr = Array.apply(null,Array(10)).map(function(elem, index) {
                return '0'+index;
            });//开个长度为10的数组 格式为 00 01 02 03

            var newTime = year + '-' +
                    (preArr[month]||month) + '-' +
                    (preArr[day]||day);   // + ' ' +

            return newTime;	
        }
        else{
            return '';
        }		
    }
  
    //日期格式化  yyyy-mm-dd hh:ss
    function formatTime(time){
        if (time != "")
        {
            var date = new Date(time);
            var year = date.getFullYear(),
                month = date.getMonth()+1,//月份是从0开始的
                day = date.getDate(),
                hour = date.getHours(),
                min = date.getMinutes();
            //    sec = date.getSeconds();
            var preArr = Array.apply(null,Array(10)).map(function(elem, index) {
                return '0'+index;
            });//开个长度为10的数组 格式为 00 01 02 03

            var newTime = year + '-' +
                    (preArr[month]||month) + '-' +
                    (preArr[day]||day) + ' ' +
                    (preArr[hour]||hour) + ':' +
                    (preArr[min]||min);
            return newTime;	
        }
        else{
            return '';
        }		
    }
    	
    //日期格式化   yyyy-mm
    function formatMonth(time){
        if (time != "")
        {
            var date = new Date(time);
            var year = date.getFullYear(),
                month = date.getMonth()+1,//月份是从0开始的
                day = date.getDate(),
                hour = date.getHours(),
                min = date.getMinutes();
            //    sec = date.getSeconds();
            var preArr = Array.apply(null,Array(10)).map(function(elem, index) {
                return '0'+index;
            });//开个长度为10的数组 格式为 00 01 02 03

            var newTime = year + '-' +
                    (preArr[month]||month);// + ' ' +
            return newTime;	
        }
        else{
            return '';
        }		
    }
    
	//去除内容中所有HTML标签
	function getHtmlText(val){
		if (val != null && val != "")
		{
			var rel = new RegExp("<.+?>|&.+?;", "g");  	//匹配HTML标签的正则表达式，"g"是搜索匹配多个符合的内容
			var msg = val.replace(rel, "");    			//替换成空字符
			msg = msg.replace(/\s/g, "");				//去掉所有空格（中文空格、英文空格都会被替换）
		//	msg = msg.replace(/[\r\n]/g, "");			//去掉所有的换行符
			return msg;
		}
		else{
			return "";
		}
	}
    		
    //保留小数点后两位
    function formatTwo(data){
        if (data != "")
        {
            var num = Number(data);
            num = num.toFixed(2);
            return num;	
        }
        else{
            return '';
        }		
    }
    
    
//时间相关校验
    var success = 'success';                //校验成功
    var failure = 'failure';                //校验失败
    var dateStrNull = 'dateStrNull';        //日期字符串为空
    var formatError = "formatError";        //不符合格式
    var lengthLt8 = "lengthLt8";            //长度小于8
    var monthLT1  = 'monthLT1';             //月份不能小于1
    var monthGT12 = 'monthGT12';            //月份大于12
    var dayGT28 = 'dayGT28';                //日期大于28
    var dayGT29 = 'dayGT29';                //日期大于29
    var dayGT30 = 'dayGT30';                //日期大于30
    var dayGT31 = 'dayGT31';                //日期大于31
    var dayLT1 = 'dayLT1';                  //日期小于1
    var hour24System = '24';                //采用24小时制
    var hour12System = '12';                //采用12小时制
    var hourGT23 = 'hourGT23';              //小时大于23
    var hourGT11 = 'hourGT11';              //小时大于11
    var minuteGT59 = 'minuteGT59';          //分钟大于59
    var secondGT59 = 'secondGT59';          //秒钟大于59
    var dateCompare = 'date';               //比较年月日
    var dateTimeCompare = 'dateTime';       //比较年月日或者时分秒或者所有
    var timeCompare = 'time';               //比较年时分秒
    var dateTimeGTNow = 'dateTimeGTNow';    //大于当前年月日或者时分秒或者所有
    var dateTimeLTNow = 'dateTimeLTNow';    //小于当前年月日或者时分秒或者所有
    var equality = 'equality';              //时间相等
  
//时间格式的正则表达式
    var YYYYMMDDReg = /[\d]{4}[\/-]{1}[\d]{1,2}[\/-]{1}[\d]{1,2}/g; 
    var YYYYMMDDHHmmReg = /[\d]{4}[\/-]{1}[\d]{1,2}[\/-]{1}[\d]{1,2}\s[\d]{1,2}[:][\d]{1,2}/g;
    var YYYYMMDDHHmmssReg = /[\d]{4}[\/-]{1}[\d]{1,2}[\/-]{1}[\d]{1,2}\s[\d]{1,2}[:][\d]{1,2}[:][\d]{1,2}/g;
    var HHmmssReg = /[\d]{1,2}[:][\d]{1,2}[:][\d]{1,2}/g;
    var HHmmReg = /[\d]{1,2}[:][\d]{1,2}/g;

/*
* 校验是否为YYYY-MM-DD 日期格式
* @param dateStr 时间字符串
* @returns
*/
    function validateYYYYMMDD(dateStr){
        //如果日期字符串为空
        if(strIsNull(dateStr)){
            return dateStrNull;
        }
 
        //如果小于8位
        if(dateStr.length < 8){
            return lengthLt8;
        }
 
        dateStr = addHRToStr(dateStr);
        
        var regResult = dateStr.replace(YYYYMMDDReg,'');
        //符合格式
        if(regResult==''){
            var line_one = dateStr.indexOf('-');       //获取第一个横-
            var line_two = dateStr.lastIndexOf('-');   //获取第二个横-
        
            var year_str = dateStr.substring(0,line_one);   //获取年
            var month_str = dateStr.substring(line_one+1,line_two); //获取月
            var day_str = dateStr.substring(line_two+1);  //获取日
            
            //转换成数字格式 
            var year_num = getIntValue(year_str);
            var month_num = getIntValue(month_str);
            var day_num = getIntValue(day_str);
            
            //校验月份
            var monthResult = validateMonth(month_num);
            if(monthResult!=success){
                return monthResult;
            }
            //如果日期小于1
            if(day_num<1){
                return dayLT1;
            }
            //校验日期
            return validateDay(year_num,month_num,day_num);
        }else{
            return formatError;
        }
        return failure;
    }
/*
* 校验是否为YYYY-MM-DD HH:mm 日期+时分格式
* @param dateStr 时间字符串
* @param hourSys 小时制(默认24小时制)
* @returns
*/
    function validateYYYYMMDDHHmm(dateStr,hourSys){
        //如果日期字符串为空
        if(strIsNull(dateStr)){
            return dateStrNull;
        }
        
        //如果小时制为空,则设置为24小时制
        if(strIsNull(hourSys)){
            hourSys = hour24System;
        }
        
        var regResult = dateStr.replace(YYYYMMDDHHmmReg,'');
        //符合格式
        if(regResult==''){
            var line_one = dateStr.indexOf('-');       //获取第一个横-
            var line_two = dateStr.lastIndexOf('-');   //获取第二个横-
            var space = dateStr.indexOf(' ');          //获取空格
            var colon_one = dateStr.indexOf(':');  //获取第一个冒号

            var year_str = dateStr.substring(0,line_one);   //获取年
            var month_str = dateStr.substring(line_one+1,line_two); //获取月
            var day_str = dateStr.substring(line_two+1,space);  //获取日
            var hour_str = dateStr.substring(space+1,colon_one); //获取小时
            var minute_str = dateStr.substring(colon_one+1);  //获取分钟
            //转换成数字格式 
            var year_num = getIntValue(year_str);
            var month_num = getIntValue(month_str);
            var day_num = getIntValue(day_str);

            var hour_num = getIntValue(hour_str);
            var minute_num = getIntValue(minute_str);
            
            //校验月份
            var monthResult = validateMonth(month_num);
            if(monthResult!=success){
                return monthResult;
            }
            
            //如果日期小于1
            if(day_num<1){
                return dayLT1;
            }
            //校验日期
            var dayResult = validateDay(year_num,month_num,day_num);
            if(dayResult!=success){
                return dayResult;
            }
            
            //校验小时
            var hourResult = validateHour(hour_num,hourSys);
            if(hourResult!=success){
                return hourResult;
            }
            
            return validateMinute(minute_num);
        }else{
            return formatError;
        }
        return failure;
    }
/*
* 校验是否为YYYY-MM-DD HH:mm:ss 日期+时分秒格式
* @param dateStr 时间字符串
* @param hourSys 小时制(默认24小时制)
* @returns
*/
function validateYYYYMMDDHHmmss(dateStr,hourSys){
    //如果日期字符串为空
    if(strIsNull(dateStr)){
        return dateStrNull;
    }
    
    //如果小时制为空,则设置为24小时制
    if(strIsNull(hourSys)){
        hourSys = hour24System;
    }
    
    var regResult = dateStr.replace(YYYYMMDDHHmmssReg,'');
    //符合格式
    if(regResult==''){
        var line_one = dateStr.indexOf('-');       //获取第一个横-
        var line_two = dateStr.lastIndexOf('-');   //获取第二个横-
        var space = dateStr.indexOf(' ');          //获取空格
        var colon_one = dateStr.indexOf(':');      //获取第一个冒号
        var colon_two = dateStr.lastIndexOf(':');  //获取第二个冒号
        
        var year_str = dateStr.substring(0,line_one);   //获取年
        var month_str = dateStr.substring(line_one+1,line_two); //获取月
        var day_str = dateStr.substring(line_two+1,space);  //获取日
        
        var hour_str = dateStr.substring(space+1,colon_one); //获取小时
        var minute_str = dateStr.substring(colon_one+1,colon_two);  //获取分钟
        var second_st = dateStr.substring(colon_two+1);  //获取分钟
        
        //转换成数字格式 
        var year_num = getIntValue(year_str);
        var month_num = getIntValue(month_str);
        var day_num = getIntValue(day_str);
        
        var hour_num = getIntValue(hour_str);
        var minute_num = getIntValue(minute_str);
        var second_num = getIntValue(second_st);
        
        //校验月份
        var monthResult = validateMonth(month_num);
        if(monthResult!=success){
            return monthResult;
        }
        
        //如果日期小于1
        if(day_num<1){
            return dayLT1;
        }
        //校验日期
        var dayResult = validateDay(year_num,month_num,day_num);
        if(dayResult!=success){
            return dayResult;
        }
        
        //校验小时
        var hourResult = validateHour(hour_num,hourSys);
        if(hourResult!=success){
            return hourResult;
        }
        
        //校验分钟
        var minuteResult = validateMinute(minute_num);
        if(minuteResult!=success){
            return minuteResult;
        }
        
        //校验秒
        return validateSecond(second_num);
    }else{
        return formatError;
    }
    return failure;
}

/*
* 校验是否为HH:mm:ss 时分秒格式
* @param dateStr 时间字符串
* @param hourSys 小时制(默认24小时制)
* @returns
*/
function validateHHmmss(dateStr,hourSys){
//如果日期字符串为空
    if(strIsNull(dateStr)){
        return dateStrNull;
    }
    
    //如果小时制为空,则设置为24小时制
    if(strIsNull(hourSys)){
        hourSys = hour24System;
    }
    
    var regResult = dateStr.replace(HHmmssReg,'');
    //符合格式
    if(regResult==''){
        var colon_one = dateStr.indexOf(':');      //获取第一个冒号
        var colon_two = dateStr.lastIndexOf(':');  //获取第二个冒号
    
        var hour_str = dateStr.substring(0,colon_one); //获取小时
        var minute_str = dateStr.substring(colon_one+1,colon_two);  //获取分钟
        var second_st = dateStr.substring(colon_two+1);  //获取分钟
        
        //转换成数字格式 
        var hour_num = getIntValue(hour_str);
        var minute_num = getIntValue(minute_str);
        var second_num = getIntValue(second_st);

        //校验小时
        var hourResult = validateHour(hour_num,hourSys);
        if(hourResult!=success){
            return hourResult;
        }
        
        //校验分钟
        var minuteResult = validateMinute(minute_num);
        if(minuteResult!=success){
            return minuteResult;
        }
        
        //校验秒
        return validateSecond(second_num);
    }else{
        return formatError;
    }
    return failure;
}
/*
* 校验是否为HH:mm 时分格式
* @param dateStr 时间字符串
* @param hourSys 小时制(默认24小时制)
* @returns
*/
function validateHHmm(dateStr,hourSys){
//如果日期字符串为空
    if(strIsNull(dateStr)){
        return dateStrNull;
    }
    
    //如果小时制为空,则设置为24小时制
    if(strIsNull(hourSys)){
        hourSys = hour24System;
    }
    
    var regResult = dateStr.replace(HHmmReg,'');
    //符合格式
    if(regResult==''){
        var colon_one = dateStr.indexOf(':');      //获取第一个冒号
        var hour_str = dateStr.substring(0,colon_one); //获取小时
        var minute_str = dateStr.substring(colon_one+1);  //获取分钟
        
        //转换成数字格式 
        var hour_num = getIntValue(hour_str);
        var minute_num = getIntValue(minute_str);

        //校验小时
        var hourResult = validateHour(hour_num,hourSys);
        if(hourResult!=success){
            return hourResult;
        }
        
        //校验分钟
        return validateMinute(minute_num);
    }else{
        return formatError;
    }
    return failure;
}
/*
* 添加横线到日期的格式
* @param oldStr
* @returns {String}
*/
function addHRToStr(oldStr){
    //如果存在-或者/
    if(oldStr.indexOf('-')>=0 || oldStr.indexOf('/')>=0){
        return oldStr;
    }
    
    //如果小于6或者大于8
    if(oldStr.length != 8 ){
        return oldStr;
    }
    
    var idx1 = 4;
    var idx2 = 6;
    
    if(oldStr.length == 6){
        idx2 = 5;
    }else if(oldStr.length == 7){
        idx2 = 6;
    }
    
    var newStr = oldStr.substring(0,4) + "-" + oldStr.substring(4,idx2) + "-" + oldStr.substring(idx2);
    return newStr;
}
/*
* 校验是否大于当前时间(自动检测传入的时间格式)
* @param dateStr
* @returns
*/
function isMorethanNow(dateStr){
    var result = 'equals';
    //如果是YYYY-MM-DD
    if(dateStr.replace(YYYYMMDDReg,'')==''){
        result = compareNow(dateStr,dateCompare);
        
    //如果是YYYY-MM-DD HH:mm:ss
    }else if(dateStr.replace(YYYYMMDDHHmmssReg,'')==''){
        result = compareNow(dateStr,dateTimeCompare);
        
    //如果是YYYY-MM-DD HH:mm
    }else if(dateStr.replace(YYYYMMDDHHmmReg,'')==''){
        result = compareNow(dateStr+":59",dateTimeCompare);
        
    //如果是HH:mm:ss
    }else if(dateStr.replace(HHmmssReg,'')==''){
        result = compareNow(dateStr,timeCompare);
    
    //如果是HH:mm
    }else if(dateStr.replace(HHmmReg,'')==''){
        result = compareNow(dateStr+":59",timeCompare);
    }
    //如果大于
    if(result == dateTimeGTNow){
        return 'true';
    }else if(result == dateTimeLTNow){
        return 'false';
    }else{
        return 'equals';
    }
}
/*
* 比较当前的日期或者时间(日期,时间)
* @param dateStr
* @param compareType 比较方式 date,time,dateTime (默认比较年月日)
*/
function compareNow(dateStr,compareType){
    //如果比较方式为空
    if(strIsNull(compareType)){
        compareType = dateCompare;
    }

    //获取当前日期
    var now = new Date();
    //比较日期
    if(compareType == dateCompare){
        var nowDate = new Date(now.getFullYear()+'/'+(now.getMonth()+1)+'/'+now.getDate());
        var fd_date = new Date(dateStr.replace(/-/g,'/'));
        
        if(fd_date>nowDate){
            return dateTimeGTNow;
        }else if(fd_date<nowDate){
            return dateTimeLTNow;
        }else{
            return equality;
        }
    //比较年月日时分秒
    }else if(compareType == dateTimeCompare){
        var fd_date = new Date(dateStr.replace(/-/g,'/'));
        
        if(fd_date>now){
            return dateTimeGTNow;
        }else if(fd_date<now){
            return dateTimeLTNow;
        }else{
            return equality;
        }
    //比较时分秒 
    }else if(compareType == timeCompare){
        var nowTimeStr = now.getHours()+''+ now.getMinutes()+''+ now.getSeconds();
        var dateStrNoSpace = dateStr.replace(/:/g,'');
        
        if(dateStrNoSpace>nowTimeStr){
            return dateTimeGTNow;
        }else if(dateStrNoSpace<nowTimeStr){
            return dateTimeLTNow;
        }else{
            return equality;
        }   
    }
}
/*
* 校验月份是否合法
* @param month_num 月份
* @returns
*/
function validateMonth(month_num){
    //如果月份大于12或小于1
    if(month_num>12){
        return monthGT12;
    }else if(month_num<1){
        return monthLT1;
    }
    return success;
}
/*
* 校验日期是否合法
* @param year_num  年份
* @param month_num 月份
* @param day_num 日期
* @returns
*/
function validateDay(year_num,month_num,day_num){
    if(day_num<1){
        return dayLT1;
        
    //如果月份是1,3,5,7,8,10,12
    }else if((month_num==1||month_num==3||month_num==5||month_num==7
            ||month_num==8||month_num==10||month_num==12)&&day_num>31){
        return dayGT31;
        
    //如果月份是4,6,9,11
    }else if((month_num==4||month_num==6||month_num==9||month_num==11)
            &&day_num>30){
        return dayGT30;
        
    //如果月份是2
    }else if(month_num==2){
        //如果为闰年
        if(isLeapYear(year_num)&&day_num>29){
            return dayGT29;
        }else if(day_num>28){
            return dayGT28;
        }
    }
    return success;
}
/*
* 校验是否为闰年
* @param year_num
* @returns
*/
function isLeapYear(year_num){
    /*年份为4的倍数不一定是闰年
    * (1)年份不是100的倍数但是4的倍数都是闰年 
    * (2)年份是400的倍数的年份是闰年 (如1900年不是闰年,而2000年是闰年)
    */
    return year_num%4==0&&(year_num%100!=0||year_num%400==0);
}
/*
* 校验小时
* @param hourSys 小时制
* @param hour_num
* @returns
*/
function validateHour(hour_num,hourSys){
    //24小时制
    if(hourSys == hour24System&&hour_num > 23){
        return hourGT23;
    
    //12小时制
    }else if(hourSys == hour12System&&hour_num > 11){
        return hourGT11;
    }
    return success;
}
/*
* 校验分钟
* @param minute_num
* @returns
*/
function validateMinute(minute_num){
    //如果小时大于24
    if(minute_num>59){
        return minuteGT59;
    }
    return success;
}

/*
* 校验秒钟
* @param second_num
* @returns
*/
function validateSecond(second_num){
    //如果小时大于24
    if(second_num>59){
        return secondGT59;
    }
    return success;
}
/*
* 根据字符串获取整数值
* @param str
* @returns
*/
function getIntValue(str){
    if(strIsNull(str)){
        return 0;
    }
    
    return str.replace(/^0+/g,'');
}

/*
* 字符串是否为空
* @param dateStr
*/
function strIsNull(str){
    if(str!=null
            &&str.replace(/(^\s*)|(\s*$)/g,'').length>0){
        return false;
    }
    return true;
}
/*
* 得到错误的提示信息
* @param errCode 错误码
* @param controlName 控件名
* @param format 格式 
*/
function getErrorMsg(errCode,controlName,format){
    if(errCode == dateStrNull){
        return controlName+'不能为空';
    }else if(errCode == formatError){
        return controlName+'请按日期格式\''+format+'\'输入';
    }else if(errCode == lengthLt8){
        return controlName+'请按日期格式\'YYYYMMDD\'输入';
    }else if(errCode == monthLT1){
        return controlName+'填写的月份有误,月份不能小于1';
    }else if(errCode == monthGT12){
        return controlName+'填写的月份有误,月份不能大于12';
    }else if(errCode == dayLT1){
        return controlName+'填写的日期有误,日期不能小于1';
    }else if(errCode == dayGT28){
        return controlName+'填写的日期有误,平年的2月份日期不能大于28';
    }else if(errCode == dayGT29){
        return controlName+'填写的日期有误,闰年的2月份日期不能大于29';
    }else if(errCode == dayGT30){
        return controlName+'填写的日期有误,月份为4,6,9,11时,日期不能大于30';
    }else if(errCode == dayGT31){
        return controlName+'填写的日期有误,月份为1,3,5,7,8,10,12时,日期不能大于31';
    }else if(errCode == hourGT23){
        return controlName+'填写的小时有误,24小时制的小时数不能超过23';
    }else if(errCode == hourGT11){
        return controlName+'填写的小时有误,12小时制的小时数不能超过11';
    }else if(errCode == minuteGT59){
        return controlName+'填写的分有误,分钟数不能超过59';
    }else if(errCode == secondGT59){
        return controlName+'填写的秒有误,秒钟数不能超过59';
    }else if(errCode == dateGTNow){
        return controlName+'填写日期有误,不能大于当前日期';
    }else if(errCode == dateLTNow){
        return controlName+'填写日期有误,不能小于当前日期';
    }else if(errCode == timeGTNow){
        return controlName+'填写时间有误,不能大于当前时间';
    }else if(errCode == timeLTNow){
        return controlName+'填写时间有误,不能小于当前时间';
    }else if(errCode == failure ){
        return controlName+'填写有误';
    }
}
/*
*获取当前日期，并格式化
*/
function getCurrentDate(){
    var clock = "";
    var date = new Date();
    var year = date.getFullYear();
    var month = date.getMonth() + 1;
    var day = date.getDate();
    var hh = date.getHours();
    var mm = date.getMinutes();
    clock = year + "-";
    if (month < 10)
    {
        clock += "0";
    }
    clock += month + "-";
    if (day < 10)
    {
        clock += "0";
    }
    clock += day + " ";
    if (hh < 10)
    {
        clock += "0";
    }
    clock += hh + ":";
    if (mm < 10)
    {
        clock += "0";
    }
    clock += mm;
    return clock;
}

/*
* 替换字符串指定位置的字符
* @str 字符串
* @index  指定位置
* @newChar   替换字符
*/
function replaceChar(str, index, newChar) {
    return str.slice(0, index) + newChar + str.slice(index + 1);
}
/*
* 替换字符串中半角引号为全角引号
* @str 字符串
*/
function toFullwidthQuotes(str) {
    // 半角引号转全角引号的对应关系
    const map = {
      '"': '＂',
      "'": '＇'
    };
    
    // 遍历字符串，并替换
    return str.replace(/["']/g, char => map[char]);
  }
function Uselog(){
    let userAgent = navigator.userAgent || navigator.vendor || window.opera;
    let platform = navigator.platform;
    let screenWidth = window.screen.width;
    let screenHeight = window.screen.height;
    var md = new MobileDetect(window.navigator.userAgent);
    var str = window.location.pathname;

    let pd = { "t": "SaveUsedlog", "Platform": platform, "Width": screenWidth, "Height": screenHeight, "Mobile": md.userAgent(), "Phone": md.phone(), "Os": md.os(), "tablet": md.tablet(), "Page": str, "name": diliname, "login": dililogin}
        $.ajax({
            type: "post",
            url: "/tools/tqaj.ashx",
            data: pd,
            dataType: "Json",
        //    processData: false,
            success: function (data) {
            //    alert(data.status);
            },
            error: function (XMLHttpRequest, textStatus, errorThrown) {
                alert("保存时出错！请刷新页面，重新操作。");
            }
        });
}

//提取字符串
function getSelected(title, strSelected)
{
    var strCondition = "";
    if (strSelected != "") 
    {
        var sArray = strSelected.split(',');      //得到一个str的数组{“1”，”2“，“3”，”4“，“5”，”6“}
        for (var i = 0; i < sArray.length; i++ )
        {
            if (i < 1)
            {
                strCondition = title + " like '%" + sArray[i] + "%'";
            }
            else{
                strCondition += " or " + title + " like '%" + sArray[i] + "%'";
            }
        }
    }
    return strCondition;
}
    /*   SHA256加密
        * Secure Hash Algorithm (SHA256)
        * Original code by Angel Marin, Paul Johnston.
    */
        function SHA256(s) {
            const chrsz = 8;
            const hexcase = 0;
        
            function safe_add(x, y) {
                const lsw = (x & 0xFFFF) + (y & 0xFFFF);
                const msw = (x >> 16) + (y >> 16) + (lsw >> 16);
                return (msw << 16) | (lsw & 0xFFFF);
            }
        
            function S(X, n) { return (X >>> n) | (X << (32 - n)); }
            function R(X, n) { return (X >>> n); }
            function Ch(x, y, z) { return ((x & y) ^ ((~x) & z)); }
            function Maj(x, y, z) { return ((x & y) ^ (x & z) ^ (y & z)); }
            function Sigma0256(x) { return (S(x, 2) ^ S(x, 13) ^ S(x, 22)); }
            function Sigma1256(x) { return (S(x, 6) ^ S(x, 11) ^ S(x, 25)); }
            function Gamma0256(x) { return (S(x, 7) ^ S(x, 18) ^ R(x, 3)); }
            function Gamma1256(x) { return (S(x, 17) ^ S(x, 19) ^ R(x, 10)); }
        
            function core_sha256(m, l) {
                const K = [
                    0x428A2F98, 0x71374491, 0xB5C0FBCF, 0xE9B5DBA5, 0x3956C25B, 0x59F111F1, 
                    0x923F82A4, 0xAB1C5ED5, 0xD807AA98, 0x12835B01, 0x243185BE, 0x550C7DC3, 
                    0x72BE5D74, 0x80DEB1FE, 0x9BDC06A7, 0xC19BF174, 0xE49B69C1, 0xEFBE4786, 
                    0xFC19DC6, 0x240CA1CC, 0x2DE92C6F, 0x4A7484AA, 0x5CB0A9DC, 0x76F988DA, 
                    0x983E5152, 0xA831C66D, 0xB00327C8, 0xBF597FC7, 0xC6E00BF3, 0xD5A79147, 
                    0x6CA6351, 0x14292967, 0x27B70A85, 0x2E1B2138, 0x4D2C6DFC, 0x53380D13, 
                    0x650A7354, 0x766A0ABB, 0x81C2C92E, 0x92722C85, 0xA2BFE8A1, 0xA81A664B, 
                    0xC24B8B70, 0xC76C51A3, 0xD192E819, 0xD6990624, 0xF40E3585, 0x106AA070, 
                    0x19A4C116, 0x1E376C08, 0x2748774C, 0x34B0BCB5, 0x391C0CB3, 0x4ED8AA4A, 
                    0x5B9CCA4F, 0x682E6FF3, 0x748F82EE, 0x78A5636F, 0x84C87814, 0x8CC70208, 
                    0x90BEFFFA, 0xA4506CEB, 0xBEF9A3F7, 0xC67178F2
                ];
                
                const HASH = [0x6A09E667, 0xBB67AE85, 0x3C6EF372, 0xA54FF53A, 0x510E527F, 0x9B05688C, 0x1F83D9AB, 0x5BE0CD19];
                const W = new Array(64);
                
                m[l >> 5] |= 0x80 << (24 - l % 32);
                m[((l + 64 >> 9) << 4) + 15] = l;
        
                for (let i = 0; i < m.length; i += 16) {
                    let a = HASH[0], b = HASH[1], c = HASH[2], d = HASH[3];
                    let e = HASH[4], f = HASH[5], g = HASH[6], h = HASH[7];
        
                    for (let j = 0; j < 64; j++) {
                        if (j < 16) W[j] = m[j + i];
                        else W[j] = safe_add(safe_add(safe_add(Gamma1256(W[j - 2]), W[j - 7]), Gamma0256(W[j - 15])), W[j - 16]);
        
                        const T1 = safe_add(safe_add(safe_add(safe_add(h, Sigma1256(e)), Ch(e, f, g)), K[j]), W[j]);
                        const T2 = safe_add(Sigma0256(a), Maj(a, b, c));
        
                        h = g;
                        g = f;
                        f = e;
                        e = safe_add(d, T1);
                        d = c;
                        c = b;
                        b = a;
                        a = safe_add(T1, T2);
                    }
        
                    HASH[0] = safe_add(a, HASH[0]);
                    HASH[1] = safe_add(b, HASH[1]);
                    HASH[2] = safe_add(c, HASH[2]);
                    HASH[3] = safe_add(d, HASH[3]);
                    HASH[4] = safe_add(e, HASH[4]);
                    HASH[5] = safe_add(f, HASH[5]);
                    HASH[6] = safe_add(g, HASH[6]);
                    HASH[7] = safe_add(h, HASH[7]);
                }
                return HASH;
            }
        
            function str2binb(str) {
                const bin = [];
                const mask = (1 << chrsz) - 1;
                
                for (let i = 0; i < str.length * chrsz; i += chrsz) {
                    bin[i >> 5] |= (str.charCodeAt(i / chrsz) & mask) << (24 - i % 32);
                }
                return bin;
            }
        
            function Utf8Encode(string) {
                string = string.replace(/\r\n/g, '\n');
                let utfText = '';
                
                for (let n = 0; n < string.length; n++) {
                    const c = string.charCodeAt(n);
                    
                    if (c < 128) {
                        utfText += String.fromCharCode(c);
                    } else if ((c > 127) && (c < 2048)) {
                        utfText += String.fromCharCode((c >> 6) | 192);
                        utfText += String.fromCharCode((c & 63) | 128);
                    } else {
                        utfText += String.fromCharCode((c >> 12) | 224);
                        utfText += String.fromCharCode(((c >> 6) & 63) | 128);
                        utfText += String.fromCharCode((c & 63) | 128);
                    }
                }
                return utfText;
            }
        
            function binb2hex(binarray) {
                const hex_tab = hexcase ? '0123456789ABCDEF' : '0123456789abcdef';
                let str = '';
                
                for (let i = 0; i < binarray.length * 4; i++) {
                    str += hex_tab.charAt((binarray[i >> 2] >> ((3 - i % 4) * 8 + 4)) & 0xF) +
                           hex_tab.charAt((binarray[i >> 2] >> ((3 - i % 4) * 8)) & 0xF);
                }
                return str;
            }
        
            s = Utf8Encode(s);
            return binb2hex(core_sha256(str2binb(s), s.length * chrsz));
        }