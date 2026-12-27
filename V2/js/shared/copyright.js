import addEl from "../utils/load.js";

const copyrightEl = `
<div id="copyright-container">
  <img
    src="https://gongu.copyright.or.kr/gongu/wrt/cmmn/wrtFileImageView.do?wrtSn=13254501&amp;filePath=L2Rpc2sxL25ld2RhdGEvMjAyMC8yMS9DTFMxMDAwMi8xMzI1NDUwMV9XUlRfMjAyMDAyMDhfMQ==&amp;thumbAt=Y&amp;thumbSe=b_tbumb&amp;wrtTy=10002"
    alt="전자시계 알람"
    id="copyright-img"
  />

  <div class="text">
    <div class="title">전자시계 알람</div>
    <div class="details">
      by <a href="http://uci.or.kr/G905-13254501">김용배</a> —
      <a href="https://gongu.copyright.or.kr/gongu/main/main.do">
        공유마당 저작권 위원회
      </a>
    </div>
  </div>
  <img
    src="https://gongu.copyright.or.kr/static/gongu/img/common/img_license21.png"
    alt="CC BY"
    height="35px"
  />
</div>
`;

export default async function insertCopyright() {
  addEl("#footer-left", copyrightEl);
}
