import React from 'react';
import {
  X,
  Calculator,
  Sparkles,
  FileSpreadsheet,
  ArrowRight,
  CheckCircle2,
  ClipboardList,
  Users,
  BarChart3,
  PlayCircle,
} from 'lucide-react';

interface TinhPhuTroiModalProps {
  isOpen: boolean;
  onClose: () => void;
  onLogin: () => void;
}

export const TinhPhuTroiModal: React.FC<TinhPhuTroiModalProps> = ({
  isOpen,
  onClose,
  onLogin,
}) => {
  if (!isOpen) return null;

  const features = [
    {
      icon: <ClipboardList className="w-5 h-5 text-blue-600 dark:text-blue-400" />,
      bg: 'bg-blue-100 dark:bg-blue-900/30',
      title: 'Kê Khai Tiết Dạy & Định Mức Chuẩn',
      description:
        'Hỗ trợ giáo viên kê khai số tiết thực dạy, kiêm nhiệm, giảm trừ định mức theo đúng chức danh và quy định hiện hành.',
    },
    {
      icon: <Calculator className="w-5 h-5 text-cyan-600 dark:text-cyan-400" />,
      bg: 'bg-cyan-100 dark:bg-cyan-900/30',
      title: 'Tự Động Tính Phụ Trội Theo TT99',
      description:
        'Tự động tổng hợp và tính số tiết dạy thêm giờ (phụ trội) chính xác tuyệt đối theo công thức của Thông tư 99.',
    },
    {
      icon: <Users className="w-5 h-5 text-teal-600 dark:text-teal-400" />,
      bg: 'bg-teal-100 dark:bg-teal-900/30',
      title: 'Quy Đổi Giờ Dạy Hòa Nhập',
      description:
        'Tính toán và quy đổi chế độ dạy học sinh khuyết tật học hòa nhập minh bạch, rõ ràng, tránh nhầm lẫn số liệu.',
    },
    {
      icon: <BarChart3 className="w-5 h-5 text-emerald-600 dark:text-emerald-400" />,
      bg: 'bg-emerald-100 dark:bg-emerald-900/30',
      title: 'Tổng Hợp & Xuất Bảng Kê Nhanh',
      description:
        'Xuất bảng kê khai chi tiết phục vụ công tác kiểm tra, đối soát của nhà trường và kế toán nhanh chóng.',
    },
  ];

  const steps = [
    {
      step: '01',
      title: 'Đăng nhập hệ thống',
      desc: "Bấm nút 'ĐĂNG NHẬP APP' bên dưới để truy cập trực tiếp vào ứng dụng tại tinhphutroi.vercel.app.",
    },
    {
      step: '02',
      title: 'Nhập dữ liệu kê khai',
      desc: 'Điền thông tin giáo viên, định mức tiết chuẩn, số tiết thực dạy và số tiết dạy hòa nhập.',
    },
    {
      step: '03',
      title: 'Tính toán tự động',
      desc: 'Hệ thống tự động quy đổi giờ dạy hòa nhập và tính tổng số tiết phụ trội chuẩn theo Thông tư 99.',
    },
    {
      step: '04',
      title: 'Đối soát & Xuất báo cáo',
      desc: 'Kiểm tra lại bảng tổng hợp chi tiết và lưu/xuất file báo cáo để nộp nhà trường.',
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
        <div className="bg-gradient-to-r from-blue-600 via-cyan-600 to-teal-600 p-6 sm:p-8 flex items-center justify-between text-white relative overflow-hidden">
          <div className="absolute top-0 right-0 p-4 opacity-10 pointer-events-none">
            <Calculator className="w-36 h-36 rotate-12" />
          </div>
          <div className="flex items-center space-x-4 relative z-10">
            <div className="bg-white/20 p-3.5 rounded-2xl backdrop-blur-md border border-white/30 shadow-inner">
              <Calculator className="w-8 h-8 text-cyan-100" />
            </div>
            <div>
              <h2 className="text-lg sm:text-xl font-black font-outfit uppercase tracking-tight leading-tight text-white drop-shadow-sm">
                HỆ THỐNG KÊ KHAI - TÍNH PHỤ TRỘI - HÒA NHẬP THEO TT99
              </h2>
              <div className="flex items-center space-x-2 mt-1.5 flex-wrap gap-y-1">
                <span className="bg-red-500 text-white text-[10px] font-black px-2.5 py-0.5 rounded-full uppercase shadow-sm animate-pulse tracking-wider">
                  NEW
                </span>
                <span className="bg-cyan-300 text-slate-950 text-[10px] font-black px-2.5 py-0.5 rounded-full uppercase shadow-sm tracking-wider">
                  CHUẨN THÔNG TƯ 99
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
          <div className="p-4 sm:p-5 rounded-2xl border border-cyan-200 dark:border-cyan-900/50 bg-cyan-50/70 dark:bg-cyan-950/20">
            <div className="flex items-center space-x-2 text-cyan-800 dark:text-cyan-400 font-bold mb-2">
              <FileSpreadsheet className="w-5 h-5 flex-shrink-0" />
              <span className="text-sm sm:text-base">Giới Thiệu Hệ Thống Kê Khai & Tính Phụ Trội TT99</span>
            </div>
            <p className="text-slate-700 dark:text-slate-200 text-xs sm:text-sm leading-relaxed text-justify font-medium">
              Công cụ chuyên biệt hỗ trợ <strong>Giáo viên & Nhà trường</strong> thực hiện kê khai tiết dạy, tự động tính toán số giờ phụ trội và quy đổi chế độ dạy học sinh hòa nhập theo đúng quy định của <strong>Thông tư 99</strong>, giúp giảm thiểu sai sót và tiết kiệm tối đa thời gian tổng hợp số liệu.
            </p>
          </div>

          {/* Grid tính năng nổi bật */}
          <div>
            <h4 className="text-xs sm:text-sm font-black uppercase tracking-wider text-slate-800 dark:text-slate-200 mb-3 flex items-center space-x-2">
              <Sparkles className="w-4 h-4 text-cyan-500" />
              <span>Tính năng nổi bật của hệ thống</span>
            </h4>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4">
              {features.map((item, idx) => (
                <div
                  key={idx}
                  className="p-4 rounded-2xl border border-slate-100 dark:border-slate-800 bg-slate-50/60 dark:bg-slate-800/40 hover:border-cyan-300 dark:hover:border-cyan-700 transition-all hover:shadow-md"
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
                  <span className="text-2xl font-black font-outfit text-cyan-600/30 dark:text-cyan-400/30 block mb-1">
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
        <div className="p-6 sm:p-8 border-t border-slate-100 dark:border-slate-800 bg-slate-50/70 dark:bg-slate-800/50 flex flex-col gap-4">
          {/* Video hướng dẫn */}
          <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2.5">
            <a
              href="https://youtu.be/sx5YVB5u1qw"
              target="_blank"
              rel="noopener noreferrer"
              className="flex-1 px-4 py-2.5 bg-red-600 hover:bg-red-700 text-white rounded-xl font-bold shadow-md hover:shadow-lg transition-all hover:-translate-y-0.5 active:scale-95 flex items-center justify-center space-x-2 uppercase tracking-wide text-xs"
            >
              <PlayCircle size={16} />
              <span>Xem Video HD (Giáo viên)</span>
            </a>
            <a
              href="https://youtu.be/SSrWRLlw0Yc?si=FJ_OmutWlXW8NeBX"
              target="_blank"
              rel="noopener noreferrer"
              className="flex-1 px-4 py-2.5 bg-amber-600 hover:bg-amber-700 text-white rounded-xl font-bold shadow-md hover:shadow-lg transition-all hover:-translate-y-0.5 active:scale-95 flex items-center justify-center space-x-2 uppercase tracking-wide text-xs"
            >
              <PlayCircle size={16} />
              <span>Xem Video HD (Admin)</span>
            </a>
          </div>

          <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
            <div className="flex flex-col text-center sm:text-left">
              <span className="text-slate-400 dark:text-slate-500 text-[10px] uppercase font-bold tracking-widest mb-0.5">
                Trạng thái
              </span>
              <div className="flex items-center justify-center sm:justify-start space-x-2">
                <div className="w-2 h-2 bg-emerald-500 rounded-full animate-pulse"></div>
                <span className="text-emerald-700 dark:text-emerald-400 text-xs font-bold uppercase tracking-wide">
                  Sẵn sàng sử dụng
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
                className="flex-1 sm:flex-none px-8 py-3.5 bg-gradient-to-r from-blue-600 via-cyan-600 to-teal-600 hover:from-blue-700 hover:to-teal-700 text-white font-black rounded-xl shadow-lg shadow-cyan-500/25 hover:shadow-cyan-500/40 transition-all hover:-translate-y-0.5 active:scale-95 flex items-center justify-center space-x-2 uppercase tracking-wide text-sm group"
              >
                <span>ĐĂNG NHẬP APP</span>
                <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
