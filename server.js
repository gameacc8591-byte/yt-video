const express = require("express");
const ytDlp = require("yt-dlp-exec");
const path = require("path");

const app = express();

app.get("/download", async (req, res) => {

  try{

    const url = req.query.url;

    if(!url){
      return res.send("No URL");
    }

    const filePath = path.join(__dirname, "video.mp4");

    await ytDlp(url, {
      output: filePath,
      format: "best"
    });

    res.download(filePath);

  }catch(err){
    console.log(err);
    res.send("Download Failed");
  }

});

app.listen(3000, () => {
  console.log("Server Running");
});