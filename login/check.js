// Temporary open-access test mode: all visitors enter the shared test administrator profile.
sessionStorage.setItem("nickname","관리");
sessionStorage.setItem("admin","true");
sessionStorage.setItem("staff","true");
sessionStorage.setItem("managerRole","admin");
location.replace("../member/member.html");
