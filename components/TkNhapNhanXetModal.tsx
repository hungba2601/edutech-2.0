import React from 'react';
import {
  X,
  BarChart3,
  Sparkles,
  FileSpreadsheet,
  ArrowRight,
  CheckCircle2,
  FolderUp,
  SearchCheck,
  Download,
  PlayCircle,
} from 'lucide-react';

interface TkNhapNhanXetModalProps {
  isOpen: boolean;
  onClose: () => void;
  onLogin: () => void;
  videoUrl?: string;
}

export const TkNhapNhanXetModal: React.FC<TkNhapNhanXetModalProps> = ({
  isOpen,
  onClose,
  onLogin,
  videoUrl,
}) => {
  if (!isOpen) return null;

  const features = [
    {
      icon: <FolderUp className="w-5 h-5 text-blue-600 dark:text-blue-400" />,
      bg: 'bg-blue-100 dark:bg-blue-900/30',
      title: 'Kéo Thả Nhiều File Excel Từ Qi',
      description:
        'Hỗ trợ tải lên hàng loạt file Excel (.xlsx, .xls) của nhiều lớp cùng lúc (VD: 8A1.xlsx, 8A2.xlsx...) xuất từ hệ thống Qi.',
    },
    {
      icon: <SearchCheck className="w-5 h-5 text-sky-600 dark:text-sky-400" />,
      bg: 'bg-sky-100 dark:bg-sky-900/30',
      title: 'Tự Động Dò Sĩ Số & Cột Nhận Xét',
      description:
        'Tự động nhận diện sĩ số từng lớp và quét dữ liệu cột nhận xét (mặc định cột H, từ dòng 9) trên tất cả các sheet môn học.',
    },
    {
      icon: <BarChart3 className="w-5 h-5 text-teal-600 dark:text-teal-400" />,
      bg: 'bg-teal-100 dark:bg-teal-900/30',
      title: 'Bảng Ma Trận Trực Quan Theo Lớp & Môn',
      description:
        'Phân biệt rõ trạng thái bằng màu sắc: Đã nhập đủ (xanh), nhập thiếu sĩ số (vàng), chưa nhập (đỏ) kèm tỷ lệ % hoàn thành.',
    },
    {
      icon: <Download className="w-5 h-5 text-emerald-600 dark:text-emerald-400" />,
      bg: 'bg-emerald-100 dark:bg-emerald-900/30',
      title: 'Sao Chép Bảng & Xuất Excel Nhanh',
      description:
        'Cho phép tìm kiếm nhanh theo môn học, sao chép bảng thống kê hoặc xuất file báo cáo Excel (.xlsx) chỉ với 1 cú nhấp chuột.',
    },
  ];

  const steps = [
    {
      step: '01',
      title: 'Xuất file Excel từ Qi',
      desc: 'Tải các file bảng điểm/nhận xét môn học (.xlsx, .xls) của từng lớp từ hệ thống Qi về máy tính.',
    },
    {
      step: '02',
      title: 'Đăng nhập & Tải file lên',
      desc: "Bấm 'ĐĂNG NHẬP APP' để mở tk-nhap-nhan-xet.vercel.app, sau đó kéo thả toàn bộ file các lớp vào khung tải lên.",
    },
    {
      step: '03',
      title: 'Cấu hình & Quét dữ liệu',
      desc: 'Chọn Khối, Năm học, Học kỳ, kiểm tra cột nhận xét (mặc định cột H, dòng HS đầu là 9) và bấm Áp dụng & Quét lại.',
    },
    {
      step: '04',
      title: 'Theo dõi & Xuất báo cáo',
      desc: 'Kiểm tra tiến độ nhập nhận xét của giáo viên các lớp trên bảng ma trận và bấm Xuất Excel (.xlsx) hoặc Sao chép bảng.',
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
            <BarChart3 className="w-36 h-36 rotate-12" />
          </div>
          <div className="flex items-center space-x-4 relative z-10">
            <div className="bg-white/20 p-3.5 rounded-2xl backdrop-blur-md border border-white/30 shadow-inner">
              <BarChart3 className="w-8 h-8 text-sky-100" />
            </div>
            <div>
              <h2 className="text-lg sm:text-xl font-black font-outfit uppercase tracking-tight leading-tight text-white drop-shadow-sm">
                TOOL THỐNG KÊ NHẬP NHẬN XÉT MÔN HỌC
              </h2>
              <div className="flex items-center space-x-2 mt-1.5 flex-wrap gap-y-1">
                <span className="bg-red-500 text-white text-[10px] font-black px-2.5 py-0.5 rounded-full uppercase shadow-sm animate-pulse tracking-wider">
                  NEW
                </span>
                <span className="bg-emerald-400 text-slate-950 text-[10px] font-black px-2.5 py-0.5 rounded-full uppercase shadow-sm tracking-wider">
                  FREE
                </span>
                <span className="bg-sky-300 text-slate-950 text-[10px] font-black px-2.5 py-0.5 rounded-full uppercase shadow-sm tracking-wider">
                  THỐNG KÊ TRÊN Qi
                </span>
              </div>
            </div>
          </div>
          <div className="flex items-center space-x-2 relative z-10 shrink-0">
            {videoUrl && (
              <a
                href={videoUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center space-x-1.5 px-3 py-1.5 sm:px-4 sm:py-2 bg-red-600 hover:bg-red-700 rounded-full text-white shadow-lg transition-all text-xs font-bold border border-white/20 uppercase tracking-wider hover:scale-105 active:scale-95"
              >
                <PlayCircle size={15} />
                <span>Video HD</span>
              </a>
            )}
            <button
              onClick={onClose}
              className="p-2 hover:bg-white/20 rounded-full transition-all group relative z-10 text-white shrink-0"
              aria-label="Đóng"
            >
              <X className="w-6 h-6" />
            </button>
          </div>
        </div>

        {/* Content Body */}
        <div className="overflow-y-auto p-6 sm:p-8 space-y-6 max-h-[calc(90vh-180px)]">
          {/* Giới thiệu tổng quan */}
          <div className="p-4 sm:p-5 rounded-2xl border border-sky-200 dark:border-sky-900/50 bg-sky-50/70 dark:bg-sky-950/20">
            <div className="flex items-center space-x-2 text-sky-800 dark:text-sky-400 font-bold mb-2">
              <FileSpreadsheet className="w-5 h-5 flex-shrink-0" />
              <span className="text-sm sm:text-base">Giới Thiệu Tool Thống Kê Nhập Nhận Xét Môn Học Trên Qi</span>
            </div>
            <p className="text-slate-700 dark:text-slate-200 text-xs sm:text-sm leading-relaxed text-justify font-medium">
              Công cụ giúp Ban Giám Hiệu, Tổ chuyên môn và Giáo viên chủ nhiệm <strong>thống kê nhanh tình trạng nhập nhận xét môn học của giáo viên các lớp trên hệ thống Qi</strong>. Chỉ cần kéo thả các file Excel lớp học, hệ thống sẽ tự động dò sĩ số, kiểm tra từng môn theo từng lớp và xuất báo cáo tổng hợp chính xác.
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
        <div className="p-5 sm:p-6 border-t border-slate-100 dark:border-slate-800 bg-slate-50/70 dark:bg-slate-800/50 flex flex-col sm:flex-row items-center justify-between gap-3">
          <div className="flex flex-col text-center sm:text-left shrink-0">
            <span className="text-slate-400 dark:text-slate-500 text-[10px] uppercase font-bold tracking-widest mb-0.5">
              Trạng thái
            </span>
            <div className="flex items-center justify-center sm:justify-start space-x-2">
              <div className="w-2 h-2 bg-emerald-500 rounded-full animate-pulse shrink-0"></div>
              <span className="text-emerald-700 dark:text-emerald-400 text-xs font-bold uppercase tracking-wide whitespace-nowrap">
                Miễn phí & Sẵn sàng
              </span>
            </div>
          </div>

          <div className="flex items-center justify-center sm:justify-end flex-nowrap gap-2 w-full sm:w-auto">
            {videoUrl && (
              <a
                href={videoUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="px-3.5 py-2.5 bg-red-600 hover:bg-red-700 text-white rounded-xl font-bold shadow-md hover:shadow-lg transition-all hover:-translate-y-0.5 active:scale-95 flex items-center justify-center space-x-1.5 uppercase tracking-wide text-xs whitespace-nowrap"
              >
                <PlayCircle size={15} className="shrink-0" />
                <span>XEM VIDEO HD</span>
              </a>
            )}
            <button
              onClick={onClose}
              className="px-4 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 text-xs sm:text-sm font-bold transition-all whitespace-nowrap"
            >
              Đóng
            </button>
            <button
              onClick={onLogin}
              className="px-5 py-2.5 bg-gradient-to-r from-blue-600 via-sky-600 to-cyan-600 hover:from-blue-700 hover:to-cyan-700 text-white font-black rounded-xl shadow-lg shadow-sky-500/25 hover:shadow-sky-500/40 transition-all hover:-translate-y-0.5 active:scale-95 flex items-center justify-center space-x-1.5 uppercase tracking-wide text-xs sm:text-sm whitespace-nowrap group"
            >
              <span>ĐĂNG NHẬP APP</span>
              <ArrowRight size={16} className="shrink-0 group-hover:translate-x-1 transition-transform" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
