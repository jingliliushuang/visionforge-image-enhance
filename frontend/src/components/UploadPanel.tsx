import { ChangeEvent, DragEvent, useRef, useState } from "react";
import { ImageUp, Loader2, Sparkles } from "lucide-react";

type UploadPanelProps = {
  onSubmit: (file: File) => Promise<void>;
  loading: boolean;
};

export function UploadPanel({ onSubmit, loading }: UploadPanelProps) {
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const inputRef = useRef<HTMLInputElement | null>(null);

  function chooseFile(file: File | undefined) {
    if (!file) return;
    setSelectedFile(file);
  }

  function handleInput(event: ChangeEvent<HTMLInputElement>) {
    chooseFile(event.target.files?.[0]);
  }

  function handleDrop(event: DragEvent<HTMLDivElement>) {
    event.preventDefault();
    chooseFile(event.dataTransfer.files?.[0]);
  }

  async function handleSubmit() {
    if (!selectedFile) return;
    await onSubmit(selectedFile);
  }

  return (
    <section className="upload-card">
      <div
        className="drop-zone"
        onDrop={handleDrop}
        onDragOver={(event) => event.preventDefault()}
        onClick={() => inputRef.current?.click()}
      >
        <input
          ref={inputRef}
          className="hidden-input"
          type="file"
          accept="image/png,image/jpeg,image/webp,image/bmp"
          onChange={handleInput}
        />

        <div className="drop-icon">
          <ImageUp size={30} />
        </div>

        <h2>上传图片</h2>
        <p>拖拽文件到此处，或点击选择。支持 JPG、PNG、WEBP、BMP。</p>

        {selectedFile && (
          <div className="file-pill">
            {selectedFile.name}
          </div>
        )}
      </div>

      <button
        className="primary-button"
        disabled={!selectedFile || loading}
        onClick={handleSubmit}
      >
        {loading ? (
          <>
            <Loader2 className="spin" size={18} />
            处理中
          </>
        ) : (
          <>
            <Sparkles size={18} />
            开始增强
          </>
        )}
      </button>
    </section>
  );
}
