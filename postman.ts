import fetch from 'node-fetch';

class Env {
    constructor() {
    }

    async run() {

        try {
            const articleData = {
                title: '新しい記事',
                content: '記事の内容...'
            };

            const controller = new AbortController();
            const timeoutId = setTimeout(() => {
                controller.abort();
            }, 5000);

            const response = await fetch('http://localhost:1337/articles', {
                signal: controller.signal,
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify(articleData)
            })

        } catch (error) {
            console.error('Error: ', error);
        }
    }
}

const environ = new Env();
environ.run();