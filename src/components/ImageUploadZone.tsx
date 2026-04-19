import { useRef } from 'react';
import { Upload, Image, X } from 'lucide-react';
import { useDragAndDrop } from '../hooks/useDragAndDrop';

interface ImageUploadZoneProps {
  value: string;
  onChange: (imageDataUrl: string) => void;
  onClear: () => void;
}

export default function ImageUploadZone({ value, onChange, onClear }: ImageUploadZoneProps) {
  const fileInputRef = useRef<HTMLInputElement>(null);

  function processFile(file: File) {
    const reader = new FileReader();
    reader.onloadend = () => {
      onChange(reader.result as string);
    };
    reader.readAsDataURL(file);
  }

  const { isDragging, dragHandlers } = useDragAndDrop(processFile);

  function handleFileInput(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    if (file) processFile(file);
  }

  if (value) {
    return (
      <div className="image-preview-container">
        <img src={value} alt="Preview" className="image-preview" />
        <button type="button" className="image-clear-btn" onClick={onClear}>
          <X size={16} />
        </button>
      </div>
    );
  }

  return (
    <div
      className={`drop-zone ${isDragging ? 'drop-zone-active' : ''}`}
      onClick={() => fileInputRef.current?.click()}
      {...dragHandlers}
    >
      <input
        ref={fileInputRef}
        type="file"
        accept="image/*"
        style={{ display: 'none' }}
        onChange={handleFileInput}
      />
      <div className="drop-zone-content">
        {isDragging ? (
          <>
            <Image size={32} className="drop-icon-active" />
            <p>Drop your image here</p>
          </>
        ) : (
          <>
            <Upload size={32} className="drop-icon" />
            <p><strong>Click to upload</strong> or drag & drop</p>
            <span>PNG, JPG, WEBP up to 5MB</span>
          </>
        )}
      </div>
    </div>
  );
}
