// firebase.js

import {
    initializeApp
} from "https://www.gstatic.com/firebasejs/12.19.0/firebase-app.js";

import {
    getDatabase,
    ref,
    get,
    set,
    update,
    remove,
    push,
    onValue,
    onChildAdded,
    onDisconnect,
    serverTimestamp,
    runTransaction,
    query,
    orderByChild,
    equalTo
} from "https://www.gstatic.com/firebasejs/12.19.0/firebase-database.js";

const firebaseConfig = {
    apiKey: "AIzaSyDC47whlNchfYIzkQMr8Y0Xl3kuWDtXcUw",
    authDomain: "euchabang-mypage.firebaseapp.com",
    databaseURL: "https://euchabang-mypage-default-rtdb.asia-southeast1.firebasedatabase.app",
    projectId: "euchabang-mypage",
    storageBucket: "euchabang-mypage.firebasestorage.app",
    messagingSenderId: "1012258888820",
    appId: "1:1012258888820:web:dc69f73c35010e59164521"
};

const app = initializeApp(firebaseConfig);
const db = getDatabase(app);

export {
    db,
    ref,
    get,
    set,
    update,
    remove,
    push,
    onValue,
    onChildAdded,
    onDisconnect,
    serverTimestamp,
    runTransaction,
    query,
    orderByChild,
    equalTo
};