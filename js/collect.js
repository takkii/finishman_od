fetch('http://localhost:1337/articles', {
    method: 'GET', headers: {
        'Content-Type': 'application/json'
    }
})
    .then(response => response.json())
    .then(data => {
        // 取得したデータを利用する処理
        console.log(data);
        var jsonString = JSON.stringify(data);
        console.log(jsonString)
        let remove_frame = jsonString.replace(/[[\]]/g, '');
        var jsonObject = JSON.parse(remove_frame);
        console.log(jsonObject)
        console.log(jsonObject.updatelog);
        console.log(jsonObject.contentlog);
    })
    .catch(error => {
        // エラーハンドリング
        console.error('エラー:', error);
    });