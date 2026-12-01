import { useLayoutEffect, useRef, useState } from 'react';
import { escapeNewsText, sanitizeNewsContent } from '../utils/newsContent.js';
import '../css/NewsContentEditor.css';

const toolbarItems = [
  { command: 'bold', label: 'Đậm', symbol: 'B', className: 'is-bold' },
  { command: 'italic', label: 'Nghiêng', symbol: 'I', className: 'is-italic' },
  { command: 'formatBlock', value: 'h2', label: 'Tiêu đề', symbol: 'H2' },
  { command: 'formatBlock', value: 'h3', label: 'Tiêu đề phụ', symbol: 'H3' },
  { command: 'insertUnorderedList', label: 'Danh sách chấm', symbol: '•' },
  { command: 'insertOrderedList', label: 'Danh sách số', symbol: '1.' },
  { command: 'formatBlock', value: 'blockquote', label: 'Trích dẫn', symbol: '❝' }
];
const allowedImageTypes = new Set(['image/jpeg', 'image/png', 'image/webp', 'image/gif']);
const maxImageSize = 8 * 1024 * 1024;

const escapeAttribute = (value) => String(value)
  .replace(/&/g, '&amp;')
  .replace(/"/g, '&quot;')
  .replace(/</g, '&lt;')
  .replace(/>/g, '&gt;');

const NewsContentEditor = ({ initialValue = '', onChange }) => {
  const editorRef = useRef(null);
  const fileInputRef = useRef(null);
  const [initialHtml] = useState(() => sanitizeNewsContent(initialValue));

  useLayoutEffect(() => {
    if (!editorRef.current) return;
    editorRef.current.innerHTML = initialHtml;
    editorRef.current.classList.toggle(
      'has-content',
      Boolean(editorRef.current.textContent.trim() || editorRef.current.querySelector('img'))
    );
  }, [initialHtml]);

  const syncContent = () => {
    if (!editorRef.current) return;
    const hasContent = Boolean(editorRef.current.textContent.trim() || editorRef.current.querySelector('img'));
    editorRef.current.classList.toggle('has-content', hasContent);
    onChange(hasContent ? sanitizeNewsContent(editorRef.current.innerHTML) : '');
  };

  const applyFormatting = (command, value) => {
    editorRef.current?.focus();
    document.execCommand(command, false, value);
    syncContent();
  };

  const handlePaste = (event) => {
    event.preventDefault();
    const clipboard = event.clipboardData;
    const pastedHtml = clipboard.getData('text/html');
    const pastedText = clipboard.getData('text/plain');
    const safeContent = pastedHtml
      ? sanitizeNewsContent(pastedHtml)
      : escapeNewsText(pastedText);
    editorRef.current?.focus();
    document.execCommand('insertHTML', false, safeContent);
    syncContent();
  };

  const handleImageSelection = async (event) => {
    const file = event.currentTarget.files?.[0];
    event.currentTarget.value = '';
    if (!file) return;
    if (!allowedImageTypes.has(file.type)) {
      alert('Chỉ hỗ trợ ảnh JPG, PNG, WebP hoặc GIF.');
      return;
    }
    if (file.size > maxImageSize) {
      alert('Ảnh chèn trong bài viết không được vượt quá 8 MB.');
      return;
    }

    const fallbackAlt = file.name.replace(/\.[^.]+$/, '').replace(/[-_]+/g, ' ');
    const alt = window.prompt('Nhập mô tả ảnh (ALT) để hỗ trợ SEO và người dùng đọc màn hình:', fallbackAlt);
    if (alt === null) return;
    if (!alt.trim()) {
      alert('Mô tả ALT của ảnh không được để trống.');
      return;
    }

    try {
      const imageData = await new Promise((resolve, reject) => {
        const reader = new FileReader();
        reader.onload = () => typeof reader.result === 'string'
          ? resolve(reader.result)
          : reject(new Error('Tệp hình ảnh không hợp lệ.'));
        reader.onerror = () => reject(reader.error || new Error('Không thể đọc tệp hình ảnh.'));
        reader.readAsDataURL(file);
      });
      const safeAlt = escapeAttribute(alt.trim());
      const imageHtml = `<figure><img src="${imageData}" alt="${safeAlt}"><figcaption>${escapeNewsText(alt.trim())}</figcaption></figure><p><br></p>`;
      editorRef.current?.focus();
      document.execCommand('insertHTML', false, sanitizeNewsContent(imageHtml));
      syncContent();
    } catch (error) {
      console.error('Không thể chèn ảnh vào bài viết:', error);
      alert(`Không thể chèn ảnh: ${error.message || 'Vui lòng thử lại.'}`);
    }
  };

  return (
    <div className="news-content-editor">
      <div className="news-content-toolbar" role="toolbar" aria-label="Định dạng nội dung bài viết">
        {toolbarItems.map((item) => (
          <button
            key={`${item.command}-${item.value || item.label}`}
            type="button"
            className={item.className || ''}
            title={item.label}
            aria-label={item.label}
            onMouseDown={(event) => event.preventDefault()}
            onClick={() => applyFormatting(item.command, item.value)}
          >
            {item.symbol}
          </button>
        ))}
        <button
          type="button"
          className="news-content-insert-image"
          onMouseDown={(event) => event.preventDefault()}
          onClick={() => fileInputRef.current?.click()}
        >
          Chèn ảnh
        </button>
        <input
          ref={fileInputRef}
          type="file"
          accept="image/jpeg,image/png,image/webp,image/gif"
          className="news-content-file-input"
          aria-label="Chọn ảnh để chèn vào nội dung"
          onChange={handleImageSelection}
        />
      </div>
      <div
        ref={editorRef}
        className="news-content-editable"
        contentEditable
        suppressContentEditableWarning
        role="textbox"
        aria-label="Nội dung bài viết"
        aria-multiline="true"
        data-placeholder="Viết nội dung, đặt con trỏ tại vị trí cần chèn ảnh rồi chọn Chèn ảnh..."
        onInput={syncContent}
        onPaste={handlePaste}
      />
      <p className="news-content-editor-help">
        Có thể viết chữ xen kẽ hình ảnh. Ảnh chèn trong bài tối đa 8 MB; hãy thêm mô tả ALT cho từng ảnh.
      </p>
    </div>
  );
};

export default NewsContentEditor;
