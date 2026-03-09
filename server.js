
const http = require("http");
const url = require("url");

let students = [
    { id: 1, name: "Rahul", course: "CSE", year: 2 },
    { id: 2, name: "Ananya", course: "ISE", year: 1 }
];

const server = http.createServer((req, res) => {

    const parsedUrl = url.parse(req.url, true);
    const method = req.method;

    // GET - Get all students
    if (method === "GET" && parsedUrl.pathname === "/students") {
        res.writeHead(200, { "Content-Type": "application/json" });
        res.end(JSON.stringify(students));
    }

    // GET - Get student by ID
    else if (method === "GET" && parsedUrl.pathname.startsWith("/students/")) {

        const id = parseInt(parsedUrl.pathname.split("/")[2]);
        const student = students.find(s => s.id === id);

        if (!student) {
            res.writeHead(404, { "Content-Type": "application/json" });
            return res.end(JSON.stringify({ error: "Student not found" }));
        }

        res.writeHead(200, { "Content-Type": "application/json" });
        res.end(JSON.stringify(student));
    }

    // POST - Add new student
    else if (method === "POST" && parsedUrl.pathname === "/students") {

        let body = "";

        req.on("data", chunk => {
            body += chunk.toString();
        });

        req.on("end", () => {
            try {
                const data = JSON.parse(body);

                // Validation
                if (!data.name || !data.course || !data.year) {
                    res.writeHead(400, { "Content-Type": "application/json" });
                    return res.end(JSON.stringify({ error: "Name, course and year are required" }));
                }

                const newStudent = {
                    id: students.length + 1,
                    name: data.name,
                    course: data.course,
                    year: data.year
                };

                students.push(newStudent);

                res.writeHead(201, { "Content-Type": "application/json" });
                res.end(JSON.stringify(newStudent));

            } catch {
                res.writeHead(400, { "Content-Type": "application/json" });
                res.end(JSON.stringify({ error: "Invalid JSON data" }));
            }
        });
    }

    // PUT - Update student
    else if (method === "PUT" && parsedUrl.pathname.startsWith("/students/")) {

        const id = parseInt(parsedUrl.pathname.split("/")[2]);
        let body = "";

        req.on("data", chunk => {
            body += chunk.toString();
        });

        req.on("end", () => {
            try {
                const data = JSON.parse(body);
                const student = students.find(s => s.id === id);

                if (!student) {
                    res.writeHead(404, { "Content-Type": "application/json" });
                    return res.end(JSON.stringify({ error: "Student not found" }));
                }

                if (data.name) student.name = data.name;
                if (data.course) student.course = data.course;
                if (data.year) student.year = data.year;

                res.writeHead(200, { "Content-Type": "application/json" });
                res.end(JSON.stringify(student));

            } catch {
                res.writeHead(400, { "Content-Type": "application/json" });
                res.end(JSON.stringify({ error: "Invalid JSON data" }));
            }
        });
    }

    // DELETE - Remove student
    else if (method === "DELETE" && parsedUrl.pathname.startsWith("/students/")) {

        const id = parseInt(parsedUrl.pathname.split("/")[2]);
        const index = students.findIndex(s => s.id === id);

        if (index === -1) {
            res.writeHead(404, { "Content-Type": "application/json" });
            return res.end(JSON.stringify({ error: "Student not found" }));
        }

        students.splice(index, 1);

        res.writeHead(200, { "Content-Type": "application/json" });
        res.end(JSON.stringify({ message: "Student deleted successfully" }));
    }

    // Route not found
    else {
        res.writeHead(404, { "Content-Type": "application/json" });
        res.end(JSON.stringify({ error: "Route not found" }));
    }
});

server.listen(3000, () => {
    console.log("Server running on http://localhost:3000");
});