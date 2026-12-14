//( function ( $ ) {
    "use strict";
    const currentUrl = window.location.toString();
//   alert(currentUrl);
    localStorage.setItem('currentUrl', currentUrl);               // 更新本地存储的刷新页面
    var login = localStorage.getItem('login');
    console.log("login:"+ login);
    login = login ?? "";
    if (login){
        const loginDate = localStorage.getItem('loginDate');
        let date2 = new Date();
        let date1 = new Date(loginDate);
        let diffTime = calculateTimeDifference(date1, date2);
        
    //    if (diffTime > 120){
        //    localStorage.clear();
      //      localStorage.removeItem('currentUrl');   // 删除指定键的数据
     //   }
        if (diffTime > 240){
        //    localStorage.clear();
            localStorage.removeItem('login');           // 删除指定键的数据
            localStorage.removeItem('loginDate');       // 删除指定键的数据
            localStorage.removeItem('name');            // 删除指定键的数据
            localStorage.removeItem('Authority');       // 删除指定键的数据
            localStorage.removeItem('area');            // 删除指定键的数据
            localStorage.removeItem('myarea');          // 删除指定键的数据
            localStorage.removeItem('department');      // 删除指定键的数据
            localStorage.removeItem('phone');           // 删除指定键的数据
            localStorage.removeItem('post');            // 删除指定键的数据
            localStorage.removeItem('PhotoFile');       // 删除指定键的数据
            localStorage.removeItem('currentUrl');      // 删除指定键的数据

            window.location.replace("page-login.html"); 
        }
        else{
        //    loginDate = new Date();
            localStorage.setItem('loginDate', new Date());               // 更新本地存储的登录时间
        //    console.log(localStorage.getItem('loginDate'));
        }
    }
    else{
        window.location.replace("page-login.html"); 
    }

    function calculateTimeDifference(date1, date2) {
        const diffTime = Math.abs(date2 - date1);
        const diffMinutes = Math.ceil(diffTime / (1000 * 60));
        return diffMinutes;
    }
    // 定时器检查
 /*   setInterval(() => {
        const storedTimestamp = localStorage.getItem('loginDate');
        if (!storedTimestamp || Date.now() - storedTimestamp > 24 * 60 * 60 * 1000) {
            localStorage.clear(); // 超过1天后清空
        }
    }, 60000); */     // 每秒检查一次
//} )( jQuery );    