function login(username, password) {
    const userDB = [
        {id: "admin", pw: "1234"},
        {id: "alice", pw: "alice!123"},
        {id: "dan", pw: "masan"}
    ];
    
    const user = userDB.find(u => u.id === username);
    
    if (!user) {
        throw new Error('존재하지 않는 사용자입니다.');
    }
    
    if (user.pw !== password) {
        throw new Error('비밀번호가 틀렸습니다.');
    }

    // 로그인 성공
    return `${username}님 로그인 성공`;
}

try {
    // 두 개의 로그인 시도
    console.log(login("admin", "1234"));   // 성공
    console.log(login("alice", "alice!123"));// 성공
    console.log(login("dan", "masan"));     // 성공
} catch (e) {
    // 예외 발생 시 에러 메시지 출력
    console.error("로그인 실패", e.message);
}
