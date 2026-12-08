// Temporary open-access test mode: bypass nickname and password checks.
sessionStorage.setItem("nickname","관리");
sessionStorage.setItem("admin","true");
sessionStorage.setItem("staff","true");
sessionStorage.setItem("managerRole","admin");
location.replace("../member/member.html");
