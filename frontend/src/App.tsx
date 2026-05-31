import { useEffect, useState } from "react";
import { ArrowRight, CheckCircle2, Image, ShieldCheck, Zap } from "lucide-react";
import { HistoryList } from "./components/HistoryList";
import { ImageCompare } from "./components/ImageCompare";
import { UploadPanel } from "./components/UploadPanel";
import { enhanceImage, getHistory, type EnhanceResult } from "./services/api";
import "./styles.css";

function formatStatus(status: string) {
  if (status === "done") return "已完成";
  return status;
}

export default function App() {
  const [currentResult, setCurrentResult] = useState<EnhanceResult | null>(null);
  const [history, setHistory] = useState<EnhanceResult[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  async function refreshHistory() {
    const items = await getHistory();
    setHistory(items);
  }

  useEffect(() => {
    refreshHistory();
  }, []);

  async function handleEnhance(file: File) {
    setLoading(true);
    setError("");

    try {
      const result = await enhanceImage(file);
      setCurrentResult(result);
      await refreshHistory();
    } catch (err) {
      setError(err instanceof Error ? err.message : "无法处理该图片，请稍后重试。");
    } finally {
      setLoading(false);
    }
  }

  return (
    <main className="app">
      <section className="hero">
        <nav className="nav">
          <div className="brand">
            <div className="brand-mark">
              <Image size={20} />
            </div>
            <span>VisionForge</span>
          </div>
          <a className="nav-link" href="#enhance">
            开始增强 <ArrowRight size={16} />
          </a>
        </nav>

        <div className="hero-grid">
          <div className="hero-copy">
            <div className="eyebrow">智能图像增强与修复</div>
            <h1>数秒内提升清晰度、对比度与细节。</h1>
            <p>
              VisionForge 将低质量画面转化为更清晰、更锐利的图像资产。增强引擎可灵活替换，界面为正式上线而设计。
            </p>

            <div className="hero-actions">
              <a className="primary-link" href="#enhance">
                立即体验
              </a>
              <a className="secondary-link" href="#workflow">
                了解流程
              </a>
            </div>
          </div>

          <div className="hero-panel">
            <div className="panel-orb" />
            <div className="metric-card top">
              <strong>上传</strong>
              <span>本地预览，安全传输</span>
            </div>
            <div className="metric-card middle">
              <strong>增强</strong>
              <span>OpenCV 处理管线，支持模型扩展</span>
            </div>
            <div className="metric-card bottom">
              <strong>预览</strong>
              <span>原图与结果即时并排对比</span>
            </div>
          </div>
        </div>
      </section>

      <section className="feature-row" id="workflow">
        <div className="feature-card">
          <Zap size={22} />
          <h3>高效处理</h3>
          <p>基于降噪、局部对比度与锐化的增强流程，快速输出可用结果。</p>
        </div>
        <div className="feature-card">
          <ShieldCheck size={22} />
          <h3>引擎可扩展</h3>
          <p>后续可切换为 Real-ESRGAN 等深度学习模型，无需改动前端界面。</p>
        </div>
        <div className="feature-card">
          <CheckCircle2 size={22} />
          <h3>独立部署</h3>
          <p>前后端分离配置，便于公开发布与托管。</p>
        </div>
      </section>

      <section className="workspace" id="enhance">
        <div className="workspace-header">
          <div>
            <span className="section-kicker">图像增强</span>
            <h2>上传即看，即时对比</h2>
          </div>
          <p>
            当前版本聚焦稳定的图像修复与 API，升级增强算法时无需重构界面。
          </p>
        </div>

        <div className="workspace-grid">
          <div>
            <UploadPanel onSubmit={handleEnhance} loading={loading} />
            {error && <div className="error-box">{error}</div>}
          </div>

          <div className="result-card">
            {currentResult ? (
              <>
                <div className="result-heading">
                  <div>
                    <span className="section-kicker">处理结果</span>
                    <h3>{currentResult.filename}</h3>
                  </div>
                  <span className="status-pill">{formatStatus(currentResult.status)}</span>
                </div>
                <ImageCompare
                  originalUrl={currentResult.original_url}
                  resultUrl={currentResult.result_url}
                />
                <div className="algorithm-note">
                  增强引擎：{currentResult.algorithm}
                </div>
              </>
            ) : (
              <div className="preview-placeholder">
                <div className="preview-glow" />
                <h3>增强预览将显示在这里</h3>
                <p>
                  上传图片后，可在此并排查看原图与增强结果。
                </p>
              </div>
            )}
          </div>
        </div>
      </section>

      <section className="history-section">
        <div className="workspace-header compact">
          <div>
            <span className="section-kicker">最近处理</span>
            <h2>最近完成的图片</h2>
          </div>
        </div>
        <HistoryList items={history} onSelect={setCurrentResult} />
      </section>
    </main>
  );
}
