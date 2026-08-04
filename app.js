const http = require("http");
const fs = require("fs");

const server = http.createServer((req, res) => {

    if (req.url === "/") {

        res.setHeader("Content-Type", "text/html");

        res.write(`
        <!DOCTYPE html>
        <html>
        <head>
            <title>Read And Write</title>
        </head>

        <body>

            <h2>User Form</h2>

            <form action="/submit" method="POST">

                <input
                    type="text"
                    name="username"
                    placeholder="Enter Your Name"
                >

                <br><br>

                <button type="submit">
                    Submit
                </button>

            </form>

        </body>
        </html>
        `);

        return res.end();
    }

    if (req.url === "/submit" && req.method === "POST") {

        let body = [];

        req.on("data", (chunk) => {
            body.push(chunk);
        });

        req.on("end", () => {

            const buffer = Buffer.concat(body);

            const formData = buffer.toString();

            const formValue = formData.split("=")[1];

            fs.writeFile("formValues.txt", formValue, (err) => {

                if (err) {
                    console.log(err);
                }

                res.statusCode = 302;
                res.setHeader("Location", "/");
                res.end();

            });

        });

        return;
    }

    res.statusCode = 404;
    res.end("Page Not Found");

});

server.listen(3000, () => {
    console.log("Server is running...");
});