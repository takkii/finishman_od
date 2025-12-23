import fetch from 'node-fetch';

class Env {
    constructor() {
    }

    async run() {

        try {
            const controller = new AbortController();
            const timeoutId = setTimeout(() => {
                controller.abort();
            }, 5000);

            const response= await fetch('http://localhost:1337/articles', {
                signal: controller.signal,
                method: 'GET',
                headers: {
                    'Content-Type': 'application/json'
                }
            })

            if (!response.ok) {
                throw new Error(`Warning, server status: ${response.status}`);
            }

            const data = await response.json();
            const jsonString = JSON.stringify(data);
            console.log(jsonString)
            let remove_frame = jsonString.replace(/[[\]]/g, '');
            const jsonObject = JSON.parse(remove_frame);
            console.log(jsonObject)
            console.log(jsonObject.title);
            console.log(jsonObject.content);

        } catch (error) {
            console.error('Error: ', error);
        }
    }
}

const environ = new Env();
environ.run();