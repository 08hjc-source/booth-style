import express from "express";
import cors from "cors";
import multer from "multer";

const app = express();
app.use(cors({ origin: "*" }));

const upload = multer();

// 여긴 나중에 진짜 변환 모델을 호출하는 자리.
// 지금은 더미: 그냥 받은 원본을 그대로 다시 준다.
async function runStyleTransfer(userImageBuffer) {
  // TODO:
  //  1. 스타일 레퍼런스 이미지들(model이나 LoRA에 이미 반영돼 있다고 가정)
  //  2. userImageBuffer(관객사진)를 img2img로 돌려서
  //  3. 결과 이미지를 Buffer로 리턴
  //
  // 지금은 테스트용으로 그냥 원본 그대로 보내자.
  return userImageBuffer;
}

// /transfer 라우트: 메인 서버(server.js)가 여기로 요청을 보내올 거야
app.post("/transfer", upload.single("photo"), async (req, res) => {
  try {
    if (!req.file || !req.file.buffer) {
      return res.status(400).json({ ok: false, message: "no photo buffer" });
    }

    // 관객 원본 이미지
    const userImageBuffer = req.file.buffer;

    // 실제 스타일 변환 실행
    const styledBuffer = await runStyleTransfer(userImageBuffer);

    // 결과를 base64로 돌려준다
    const base64Out = styledBuffer.toString("base64");

    return res.json({
      ok: true,
      output_image: base64Out, // PNG base64
    });
  } catch (err) {
    console.error("style-server error:", err);
    return res.status(500).json({ ok: false, message: "style failed" });
  }
});

const port = process.env.PORT || 4000;
app.listen(port, () => {
  console.log("style-server running on port " + port);
});
