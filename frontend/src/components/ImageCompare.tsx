type ImageCompareProps = {
  originalUrl: string;
  resultUrl: string;
};

export function ImageCompare({ originalUrl, resultUrl }: ImageCompareProps) {
  return (
    <div className="compare-grid">
      <div className="image-card">
        <div className="image-label">原图</div>
        <img src={originalUrl} alt="原图" />
      </div>
      <div className="image-card featured">
        <div className="image-label">增强后</div>
        <img src={resultUrl} alt="增强结果" />
      </div>
    </div>
  );
}
