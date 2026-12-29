import React from 'react';
import {
  X,
  FileText,
  Sparkles,
  Image,
  ArrowRight,
  CheckCircle2,
  Layout,
  Sigma,
} from 'lucide-react';

interface PdfToWordModalProps {
  isOpen: boolean;
  onClose: () => void;
  onLogin: () => void;
}

export const PdfToWordModal: React.FC<PdfToWordModalProps> = ({
  isOpen,
  onClose,
  onLogin,
}) => {
  if (!isOpen) return null;

  const features = [
    {
      icon: <FileText className="w-5 h-5 text-blue-600 dark:text-blue-400" />,
      bg: 'bg-blue-100 dark:bg-blue-900/30',
      title: 'Chuyển PDF / Ảnh Sang Word',
      description:
        'Hỗ trợ chuyển đổi linh hoạt cả file PDF thông thường, PDF scan lẫn file ảnh (JPG, PNG) sang file Word (.docx) chỉnh sửa được.',
    },
    {
      icon: <Layout className="w-5 h-5 text-sky-600 dark:text-sky-400" />,
      bg: 'bg-sky-100 dark:bg-sky-900/30',
      title: 'Giữ Nguyên Định Dạng Gốc',
      description:
        'Bảo toàn cấu trúc văn bản, căn lề, tiêu đề, danh sách và bảng biểu gần như nguyên vẹn so với tài liệu gốc.',
    },
    {
      icon: <Image className="w-5 h-5 text-teal-600 dark:text-teal-400" />,
      bg: 'bg-teal-100 dark:bg-teal-900/30',
      title: 'Giữ Nguyên Hình Ảnh Minh Họa',
      description:
        'Tự động trích xuất và chèn lại hình ảnh đúng vị trí trong trang Word, không bị mất hay xô lệch ảnh.',
    },
    {
      icon: <Sigma className="w-5 h-5 text-emerald-600 dark:text-emerald-400" />,
      bg: 'bg-emerald-100 dark:bg-emerald-900/30',
      title: 'Giữ Nguyên Công Thức Toán Học',
      description:
        'Nhận diện và bảo toàn chính xác các công thức toán học, ký hiệu chuyên ngành khi chuyển sang Word (.docx).',
    },
  ];

  const steps = [
    {
      step: '01',
      title: 'Đăng nhập ứng dụng',
      desc: "Bấm nút 'ĐĂNG NHẬP APP' bên dưới để mở công cụ tại pdf-to-word2.vercel.app.",
    },
    {
      step: '02',
      title: 'Tải lên PDF hoặc Ảnh',
      desc: 'Chọn hoặc kéo thả file PDF / file hình ảnh tài liệu cần chuyển đổi sang Word.',
    },
    {
      step: '03',
      title: 'Xử lý chuyển đổi',
      desc: 'Hệ thống tự động trích xuất nội dung, giữ nguyên định dạng gốc, hình ảnh và công thức toán học.',
    },
    {
      step: '04',
      title: 'Tải về file Word',
      desc: 'Tải xuống file .docx hoàn chỉnh và mở lên chỉnh sửa trực tiếp trên Microsoft Word.',
    },
  ];

  return (
    <div
      className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-sm transition-opacity"
      onClick={onClose}
    >
      <div
        className="bg-white dark:bg-slate-900 w-full max-w-2xl rounded-[2.5rem] shadow-2xl overflow-hidden flex flex-col animate-in fade-in zoom-in duration-300 border border-slate-100 dark:border-slate-800"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="bg-gradient-to-r from-blue-600 via-sky-600 to-cyan-600 p-6 sm:p-8 flex items-center justify-between text-white relative overflow-hidden">
          <div className="absolute top-0 right-0 p-4 opacity-10 pointer-events-none">
            <FileText className="w-36 h-36 rotate-12" />
          </div>
          <div className="flex items-center space-x-4 relative z-10">
            <div className="bg-white/20 p-3.5 rounded-2xl backdrop-blur-md border border-white/30 shadow-inner">
              <FileText className="w-8 h-8 text-sky-100" />
            </div>
            <div>
              <h2 className="text-lg sm:text-2xl font-black font-outfit uppercase tracking-tight leading-tight text-white drop-shadow-sm">
                CHUYỂN ĐỔI PDF SANG WORD
              </h2>
              <div className="flex items-center space-x-2 mt-1.5 flex-wrap gap-y-1">
                <span className="bg-red-500 text-white text-[10px] font-black px-2.5 py-0.5 rounded-full uppercase shadow-sm animate-pulse tracking-wider">
                  NEW
                </span>
                <span className="bg-emerald-400 text-slate-950 text-[10px] font-black px-2.5 py-0.5 rounded-full uppercase shadow-sm tracking-wider">
                  FREE
                </span>
                <span className="bg-sky-300 text-slate-950 text-[10px] font-black px-2.5 py-0.5 rounded-full uppercase shadow-sm tracking-wider">
                  GIỮ NGUYÊN ĐỊNH DẠNG • ẢNH • CÔNG THỨC TOÁN
                </span>
              </div>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-2 hover:bg-white/20 rounded-full transition-all group relative z-10 text-white shrink-0"
            aria-label="Đóng"
          >
            <X className="w-6 h-6" />
          </button>
        </div>

        {/* Content Body */}
        <div className="overflow-y-auto p-6 sm:p-8 space-y-6 max-h-[calc(90vh-180px)]">
          {/* Giới thiệu tổng quan */}
          <div className="p-4 sm:p-5 rounded-2xl border border-sky-200 dark:border-sky-900/50 bg-sky-50/70 dark:bg-sky-950/20">
            <div className="flex items-center space-x-2 text-sky-800 dark:text-sky-400 font-bold mb-2">
              <FileText className="w-5 h-5 flex-shrink-0" />
              <span className="text-sm sm:text-base">Giới Thiệu Tiện Ích Chuyển Đổi PDF / Ảnh Sang Word</span>
            </div>
            <p className="text-slate-700 dark:text-slate-200 text-xs sm:text-sm leading-relaxed text-justify font-medium">
              Tiện ích giúp thầy cô và người dùng chuyển file <strong>PDF hoặc Hình ảnh</strong> sang tài liệu <strong>Word (.docx)</strong> nhanh chóng, đồng thời <strong>giữ nguyên định dạng gốc, giữ nguyên hình ảnh và công thức toán học</strong> để dễ dàng chỉnh sửa ngay.
            </p>
          </div>

          {/* Grid tính năng nổi bật */}
          <div>
            <h4 className="text-xs sm:text-sm font-black uppercase tracking-wider text-slate-800 dark:text-slate-200 mb-3 flex items-center space-x-2">
              <Sparkles className="w-4 h-4 text-sky-500" />
              <span>Tính năng nổi bật</span>
            </h4>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4">
              {features.map((item, idx) => (
                <div
                  key={idx}
                  className="p-4 rounded-2xl border border-slate-100 dark:border-slate-800 bg-slate-50/60 dark:bg-slate-800/40 hover:border-sky-300 dark:hover:border-sky-700 transition-all hover:shadow-md"
                >
                  <div className="flex items-start space-x-3">
                    <div className={`p-2.5 rounded-xl ${item.bg} flex-shrink-0`}>
                      {item.icon}
                    </div>
                    <div>
                      <h5 className="font-bold text-slate-900 dark:text-white text-xs sm:text-sm mb-1">
                        {item.title}
                      </h5>
                      <p className="text-[11px] sm:text-xs text-slate-600 dark:text-slate-300 leading-relaxed font-normal">
                        {item.description}
                      </p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Quy trình sử dụng */}
          <div>
            <h4 className="text-xs sm:text-sm font-black uppercase tracking-wider text-slate-800 dark:text-slate-200 mb-3 flex items-center space-x-2">
              <CheckCircle2 className="w-4 h-4 text-teal-500" />
              <span>Hướng dẫn sử dụng nhanh</span>
            </h4>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
              {steps.map((st, idx) => (
                <div
                  key={idx}
                  className="relative p-4 rounded-2xl bg-gradient-to-b from-slate-50 to-slate-100/50 dark:from-slate-800/60 dark:to-slate-800/30 border border-slate-200/60 dark:border-slate-700/60"
                >
                  <span className="text-2xl font-black font-outfit text-sky-600/30 dark:text-sky-400/30 block mb-1">
                    {st.step}
                  </span>
                  <h6 className="font-bold text-slate-900 dark:text-white text-xs mb-1">
                    {st.title}
                  </h6>
                  <p className="text-[11px] text-slate-600 dark:text-slate-400 leading-normal">
                    {st.desc}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="p-6 sm:p-8 border-t border-slate-100 dark:border-slate-800 bg-slate-50/70 dark:bg-slate-800/50 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex flex-col text-center sm:text-left">
            <span className="text-slate-400 dark:text-slate-500 text-[10px] uppercase font-bold tracking-widest mb-0.5">
              Trạng thái
            </span>
            <div className="flex items-center justify-center sm:justify-start space-x-2">
              <div className="w-2 h-2 bg-emerald-500 rounded-full animate-pulse"></div>
              <span className="text-emerald-700 dark:text-emerald-400 text-xs font-bold uppercase tracking-wide">
                Miễn phí & Sẵn sàng
              </span>
            </div>
          </div>

          <div className="flex items-center flex-wrap gap-2.5 sm:gap-3 w-full sm:w-auto">
            <button
              onClick={onClose}
              className="flex-1 sm:flex-none px-5 py-3 rounded-xl border border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 text-sm font-bold transition-all"
            >
              Đóng
            </button>
            <button
              onClick={onLogin}
              className="flex-1 sm:flex-none px-8 py-3.5 bg-gradient-to-r from-blue-600 via-sky-600 to-cyan-600 hover:from-blue-700 hover:to-cyan-700 text-white font-black rounded-xl shadow-lg shadow-sky-500/25 hover:shadow-sky-500/40 transition-all hover:-translate-y-0.5 active:scale-95 flex items-center justify-center space-x-2 uppercase tracking-wide text-sm group"
            >
              <span>ĐĂNG NHẬP APP</span>
              <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
