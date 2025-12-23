import {existsSync, readFileSync} from 'node:fs';

const json_data = './json/groups.json'

if (existsSync(`${json_data}`)) {
    const data = JSON.parse(readFileSync(`${json_data}`, 'utf8'));

    // Example_1
    console.log(data["id"]);
    console.log(data["date"]);
    console.log(data["mask"]);
    console.log(data["input"]);
    console.log(data["created_at"]);
    console.log(data["updated_at"]);

    // Example_2
    console.log(data.id);
    console.log(data.date);
    console.log(data.mask);
    console.log(data.input);
    console.log(data.created_at);
    console.log(data.updated_at);
} else {
    console.log('File Not Found ' + `${json_data}`);
}