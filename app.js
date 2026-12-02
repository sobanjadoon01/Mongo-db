/*import express from "express"

const app = express()

app.use(express.json())

let user = []

// --------------------get,post,put,delete--------------------

app.get("/", (req, res) => {
    console.log("request body -->", req.body)

    res.status(200).send("----------success fully response hit the server----------")
})

app.post("/", (req, res) => {
    console.log("request -->", req)

    res.status(200).send("----------success fully response hit the server----------")
})

app.post("/signup", (req, res) => {
    console.log("request body -->", req.body)

    if (req.body){
        user.push(req.body)
    }

    res.status(201).json({
        status: "true",
        message: "----------signup successfully ----------",
        data: user
    })
})

app.put("/update", (req, res) => {
    console.log("request body -->", req.body)

    res.status(200).send("----------update successfully ----------")
})

app.delete("/remove", (req, res) => {
    console.log("request body -->", req.body)

    res.status(200).send("----------remove successfully ----------")
})

app.listen(4500, () => {
    console.log("----------server is running on port 5500----------")
})
    
*/