const optimizeBtn = document.getElementById('optimizeBtn');
const resumeText = document.getElementById('resumeText');
const jobType = document.getElementById('jobType');
const resultBox = document.getElementById('resultBox');
const totalScore = document.getElementById('totalScore');
const score1 = document.getElementById('score1');
const score2 = document.getElementById('score2');
const score3 = document.getElementById('score3');
const score4 = document.getElementById('score4');
const suggestionContent = document.getElementById('suggestionContent');

optimizeBtn.addEventListener('click', async () => {
  const text = resumeText.value.trim();
  if (!text) {
    alert('请输入简历内容');
    return;
  }

  optimizeBtn.disabled = true;
  optimizeBtn.textContent = 'AI 优化中...';

  // 调用 AI（当前为 Mock，可替换真实 API）
  const result = await mockAIService(text, jobType.value);

  totalScore.textContent = result.total;
  score1.textContent = result.dim1;
  score2.textContent = result.dim2;
  score3.textContent = result.dim3;
  score4.textContent = result.dim4;
  suggestionContent.innerHTML = result.suggestions;

  resultBox.style.display = 'block';
  optimizeBtn.disabled = false;
  optimizeBtn.textContent = '开始 AI 优化';
});

// AI 服务 Mock（Vibe Coding 生成）
function mockAIService(text, job) {
  return new Promise(resolve => {
    setTimeout(() => {
      const base = {
        total: 76,
        dim1: 75,
        dim2: 70,
        dim3: 82,
        dim4: 78,
        suggestions: `
<p>1. <span class="highlight">工作经历描述</span>可增加量化成果，如“提升效率”“降低成本”等数据。</p>
<p>2. 项目经历建议补充技术栈、业务价值与个人职责。</p>
<p>3. 技能模块可增加与岗位相关的关键词。</p>
<p>4. 格式上建议统一时间、标题层级，提升阅读体验。</p>
        `
      };

      if (job === 'ai_engineer') {
        base.total = 74;
        base.dim3 = 70;
        base.suggestions = `
<p>1. <span class="highlight">AI相关经验</span>需补充：大模型、RAG、微调、向量库等专业术语。</p>
<p>2. 项目建议写明模型选型、训练/推理流程、评估指标。</p>
<p>3. 技能区增加 Python、PyTorch、FastAPI、Hugging Face 等。</p>
<p>4. 经历量化：如“构建RAG系统”“召回率提升XX%”等。</p>
        `;
      }

      resolve(base);
    }, 1200);
  });
}