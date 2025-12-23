import {existsSync, writeFileSync} from 'node:fs';
import puppeteer from 'puppeteer';

const json_data = './json/groups.json'
const localhost_port = 'http://localhost:3000'
const write_message = 'Successfully written in groups.json file.'

if (existsSync(`${json_data}`)) {
    console.log('File already exists ' + `${json_data}`);
} else {
    (async () => {
        const url = `${localhost_port}`;
        const browser = await puppeteer.launch({
            defaultViewport: {
                width: 375,
                height: 667
            },
            headless: "new"
        });
        const page = await browser.newPage();
        await page.goto(url);
        let content = await page.content();
        let remove_content = content.replace(/<("[^"]*"|'[^']*'|[^'">])*>/g, '');
        let remove_frame = remove_content.replace(/[[\]]/g, '');
        const json_content = JSON.stringify(remove_frame || null);
        const json_groups = JSON.parse(json_content);
        writeFileSync(`${json_data}`, json_groups);
        console.log(`${write_message}`);
        await browser.close();
    })();
}
