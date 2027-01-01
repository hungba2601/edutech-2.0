import React from 'react';
import {
  X,
  Zap,
  Sparkles,
  PlayCircle,
  FileText,
  CheckCircle2,
  Download,
  Bot,
  HelpCircle,
} from 'lucide-react';

interface BinhDanHocVuSoModalProps {
  isOpen: boolean;
  onClose: () => void;
  onDownload: () => void;
}

export const BinhDanHocVuSoModal: React.FC<BinhDanHocVuSoModalProps> = ({
  isOpen,
  onClose,
  onDownload,
}) => {
  if (!isOpen) return null;

  const features = [
    {
      icon: <PlayCircle className="w-5 h-5 text-blue-600 dark:text-blue-400" />,
      bg: 'bg-blue-100 dark:bg-blue-900/30',
      title: 'Tự Động Xem Video Tốc Độ 1.5x',
      description:
        'Tự động phát và tua video bài giảng ở tốc độ 1.5x, tự chuyển sang bài học tiếp theo khi hoàn thành.',
    },
    {
      icon: <FileText className="w-5 h-5 text-sky-600 dark:text-sky-400" />,
      bg: 'bg-sky-100 dark:bg-sky-900/30',
      title: 'Tự Động Lật Trang Tài Liệu PDF',
      description:
        'Tự động mở và lật xem lần lượt các trang tài liệu PDF trong khóa học để hệ thống ghi nhận hoàn thành đầy đủ.',
    },
    {
      icon: <HelpCircle className="w-5 h-5 text-teal-600 dark:text-teal-400" />,
      bg: 'bg-teal-100 dark:bg-teal-900/30',
      title: 'Tự Trả Lời Câu Hỏi Trong Video',
      description:
        'Khi video tạm dừng và hiện câu hỏi tương tác giữa chừng, tiện ích tự động chọn đáp án đúng và bấm gửi ngay.',
    },
    {
      icon: <Bot className="w-5 h-5 text-emerald-600 dark:text-emerald-400" />,
      bg: 'bg-emerald-100 dark:bg-emerald-900/30',
      title: 'Tự Giải Bài Học & Bài Cuối Khóa',
      description:
        'Tự động giải tất cả câu hỏi luyện tập trong khi học và bài kiểm tra cuối khóa rồi tự động gửi bài hoàn tất.',
    },
  ];

  const steps = [
    {
      step: '01',
      title: 'Tải tiện ích về máy',
      desc: "Bấm nút 'TẢI TIỆN ÍCH' bên dưới để tải gói tiện ích từ Google Drive về máy tính và giải nén.",
    },
    {
      step: '02',
      title: 'Cài đặt lên trình duyệt',
      desc: 'Mở Chrome/Edge → vào Quản lý tiện ích (Extensions) → bật Chế độ nhà phát triển → Tải tiện ích đã giải nén.',
    },
    {
      step: '03',
      title: 'Mở khóa học & Bắt đầu',
      desc: "Đăng nhập vào khóa học Bình dân học vụ số, mở tiện ích và chỉ cần nhấn nút 'BẮT ĐẦU HỌC'.",
    },
    {
      step: '04',
      title: 'Rảnh tay chờ kết quả',
      desc: 'Bạn có thể đi làm việc khác, tiện ích sẽ tự học từ đầu đến cuối khóa; lát quay lại xem kết quả hoàn thành.',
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
        <div className="bg-gradient-to-r from-emerald-600 via-teal-600 to-cyan-600 p-6 sm:p-8 flex items-center justify-between text-white relative overflow-hidden">
          <div className="absolute top-0 right-0 p-4 opacity-10 pointer-events-none">
            <Zap className="w-36 h-36 rotate-12" />
          </div>
          <div className="flex items-center space-x-4 relative z-10">
            <div className="bg-white/20 p-3.5 rounded-2xl backdrop-blur-md border border-white/30 shadow-inner">
              <Zap className="w-8 h-8 text-emerald-100" />
            </div>
            <div>
              <h2 className="text-lg sm:text-xl font-black font-outfit uppercase tracking-tight leading-tight text-white drop-shadow-sm">
                TIỆN ÍCH TỰ ĐỘNG HỌC BÌNH DÂN HỌC VỤ SỐ
              </h2>
              <div className="flex items-center space-x-2 mt-1.5 flex-wrap gap-y-1">
                <span className="bg-red-500 text-white text-[10px] font-black px-2.5 py-0.5 rounded-full uppercase shadow-sm animate-pulse tracking-wider">
                  NEW
                </span>
                <span className="bg-emerald-300 text-slate-950 text-[10px] font-black px-2.5 py-0.5 rounded-full uppercase shadow-sm tracking-wider">
                  TỰ ĐỘNG 100%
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
          <div className="p-4 sm:p-5 rounded-2xl border border-emerald-200 dark:border-emerald-900/50 bg-emerald-50/70 dark:bg-emerald-950/20">
            <div className="flex items-center space-x-2 text-emerald-800 dark:text-emerald-400 font-bold mb-2">
              <Zap className="w-5 h-5 flex-shrink-0" />
              <span className="text-sm sm:text-base">Giới Thiệu Tiện Ích Tự Động Học Bình Dân Học Vụ Số</span>
            </div>
            <p className="text-slate-700 dark:text-slate-200 text-xs sm:text-sm leading-relaxed text-justify font-medium">
              Tiện ích tự động hóa hoàn toàn quá trình học khóa <strong>Bình dân học vụ số</strong>: tự động xem video tốc độ <strong>1.5x</strong>, tự động lật xem trang tài liệu <strong>PDF</strong>, tự động trả lời & gửi câu hỏi hiện ra khi đang xem video, đồng thời tự động giải tất cả câu hỏi trong khi học lẫn <strong>bài thi cuối khóa</strong> rồi gửi. Bạn chỉ cần nhấn nút <strong>BẮT ĐẦU HỌC</strong> và đi làm việc khác, lát quay lại xem kết quả cuối cùng!
            </p>
          </div>

          {/* Grid tính năng nổi bật */}
          <div>
            <h4 className="text-xs sm:text-sm font-black uppercase tracking-wider text-slate-800 dark:text-slate-200 mb-3 flex items-center space-x-2">
              <Sparkles className="w-4 h-4 text-emerald-500" />
              <span>Tính năng nổi bật</span>
            </h4>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4">
              {features.map((item, idx) => (
                <div
                  key={idx}
                  className="p-4 rounded-2xl border border-slate-100 dark:border-slate-800 bg-slate-50/60 dark:bg-slate-800/40 hover:border-emerald-300 dark:hover:border-emerald-700 transition-all hover:shadow-md"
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
              <span>Hướng dẫn cài đặt & sử dụng nhanh</span>
            </h4>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
              {steps.map((st, idx) => (
                <div
                  key={idx}
                  className="relative p-4 rounded-2xl bg-gradient-to-b from-slate-50 to-slate-100/50 dark:from-slate-800/60 dark:to-slate-800/30 border border-slate-200/60 dark:border-slate-700/60"
                >
                  <span className="text-2xl font-black font-outfit text-emerald-600/30 dark:text-emerald-400/30 block mb-1">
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
        <div className="p-5 sm:p-6 border-t border-slate-100 dark:border-slate-800 bg-slate-50/70 dark:bg-slate-800/50 flex flex-col sm:flex-row items-center justify-between gap-3">
          <div className="flex flex-col text-center sm:text-left shrink-0">
            <span className="text-slate-400 dark:text-slate-500 text-[10px] uppercase font-bold tracking-widest mb-0.5">
              Trạng thái
            </span>
            <div className="flex items-center justify-center sm:justify-start space-x-2">
              <div className="w-2 h-2 bg-emerald-500 rounded-full animate-pulse shrink-0"></div>
              <span className="text-emerald-700 dark:text-emerald-400 text-xs font-bold uppercase tracking-wide whitespace-nowrap">
                Sẵn sàng tải về
              </span>
            </div>
          </div>

          <div className="flex items-center justify-center sm:justify-end flex-nowrap gap-2.5 w-full sm:w-auto">
            <button
              onClick={onClose}
              className="px-5 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 text-xs sm:text-sm font-bold transition-all whitespace-nowrap"
            >
              Đóng
            </button>
            <button
              onClick={onDownload}
              className="px-6 py-2.5 bg-gradient-to-r from-emerald-600 via-teal-600 to-cyan-600 hover:from-emerald-700 hover:to-cyan-700 text-white font-black rounded-xl shadow-lg shadow-emerald-500/25 hover:shadow-emerald-500/40 transition-all hover:-translate-y-0.5 active:scale-95 flex items-center justify-center space-x-2 uppercase tracking-wide text-xs sm:text-sm whitespace-nowrap group"
            >
              <Download size={16} className="shrink-0" />
              <span>TẢI TIỆN ÍCH</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
