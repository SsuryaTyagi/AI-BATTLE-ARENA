import express from "express";

const app = express();


app.get("/health-check", async (req, res) => {
    res.status(200).json({
        message: "server is runing"
    })
})


export default app