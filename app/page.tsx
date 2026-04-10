"use client";
import { useState, useEffect, useRef } from "react";
import {
  Shield,
  Download,
  Star,
  Users,
  Scan,
  AlertTriangle,
  CheckCircle,
  Lock,
  Zap,
  Menu,
  X,
  ChevronDown,
  ChevronUp,
  Globe,
  Award,
  Search,
  Upload,
  FileText,
  Link2,
  ArrowRight,
  Smartphone,
  ExternalLink,
  XCircle,
  Loader2,
  Eye,
  Building2,
  ShieldCheck,
  Info,
} from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { cn } from "@/utils/cn";

// ========================
// Navbar Component
// ========================
function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks = [
    { name: "Beranda", href: "#home" },
    { name: "Fitur", href: "#features" },
    { name: "Scanner Web", href: "#web-scanner" },
    { name: "Statistik", href: "#stats" },
    { name: "Cara Kerja", href: "#how-it-works" },
    { name: "FAQ", href: "#faq" },
  ];

  return (
    <nav
      className={cn(
        "fixed top-0 left-0 right-0 z-50 transition-all duration-300",
        isScrolled
          ? "bg-white/95 backdrop-blur-md shadow-lg"
          : "bg-transparent",
      )}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 lg:h-20">
          {/* Logo */}
          <div className="flex items-center gap-3 ">
            <div className="w-10 h-10 bg-linear-to-br from-black to-gray-800 rounded-xl flex items-center justify-center shadow-lg">
              <img
                src="/logo.png"
                alt="logo judolscan"
                className="w-full h-full rounded-full object-contain"
              />
            </div>
            <div>
              <span
                className={cn(
                  "text-xl font-bold transition-colors leading-none",
                  isScrolled ? "text-gray-900" : "text-white",
                )}
              >
                JudolScan
              </span>
              <p
                className={cn(
                  "text-[10px] font-medium tracking-wider transition-colors",
                  isScrolled ? "text-orange-600" : "text-orange-400",
                )}
              >
                PERMIKOMNAS
              </p>
            </div>
          </div>

          {/* Desktop Navigation */}
          <div className="hidden lg:flex items-center gap-6">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                className={cn(
                  "text-sm font-medium transition-colors hover:text-orange-500",
                  isScrolled ? "text-gray-700" : "text-white/90",
                )}
              >
                {link.name}
              </a>
            ))}
            <a
              href="#download"
              className="px-6 py-2.5 bg-linear-to-r from-orange-500 to-orange-600 text-white text-sm font-semibold rounded-full hover:shadow-lg hover:shadow-orange-500/25 hover:scale-105 transition-all"
            >
              Download App
            </a>
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className={cn(
              "lg:hidden p-2 rounded-lg transition-colors",
              isScrolled ? "text-gray-900" : "text-white",
            )}
          >
            {isMobileMenuOpen ? (
              <X className="w-6 h-6" />
            ) : (
              <Menu className="w-6 h-6" />
            )}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="lg:hidden bg-white border-t"
          >
            <div className="px-4 py-4 space-y-2">
              {navLinks.map((link) => (
                <a
                  key={link.name}
                  href={link.href}
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="block px-4 py-3 text-gray-700 hover:bg-orange-50 hover:text-orange-600 rounded-lg font-medium transition-colors"
                >
                  {link.name}
                </a>
              ))}
              <a
                href="#download"
                onClick={() => setIsMobileMenuOpen(false)}
                className="block px-4 py-3 bg-lienar-to-r from-orange-500 to-orange-600 text-white rounded-lg font-semibold text-center"
              >
                Download App
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}

// ========================
// Hero Component
// ========================
function Hero() {
  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center pt-20 overflow-hidden"
    >
      {/* Background */}
      <div className="absolute inset-0 bg-lienar-to-br from-gray-900 via-black to-gray-800">
        <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHZpZXdCb3g9IjAgMCA2MCA2MCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48ZyBmaWxsPSJub25lIiBmaWxsLXJ1bGU9ImV2ZW5vZGQiPjxnIGZpbGw9IiNmZmZmZmYiIGZpbGwtb3BhY2l0eT0iMC4wMyI+PGNpcmNsZSBjeD0iMzAiIGN5PSIzMCIgcj0iMiIvPjwvZz48L2c+PC9zdmc+')] opacity-30"></div>
        <div className="absolute top-0 right-0 w-1/2 h-1/2 bg-orange-500/20 rounded-full blur-3xl"></div>
        <div className="absolute bottom-0 left-0 w-1/2 h-1/2 bg-orange-600/20 rounded-full blur-3xl"></div>
      </div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-20">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Content */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-white leading-tight mb-6">
              Lindungi Keluarga dari{" "}
              <span className="text-transparent bg-clip-text bg-lienar-to-r from-orange-400 to-orange-500">
                Bahaya Judi Online
              </span>
            </h1>
            <p className="text-lg text-gray-300 mb-8 max-w-xl">
              JudolScan adalah aplikasi scanner cerdas oleh{" "}
              <strong className="text-orange-400">Permikomnas</strong> yang
              mendeteksi aplikasi judi online, situs judi, dan konten berbahaya
              di perangkat Anda. Jaga keluarga Anda tetap aman!
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <a
                href="#web-scanner"
                className="inline-flex items-center justify-center gap-2 px-8 py-4 bg-orange-500 hover:bg-orange-600 text-white font-semibold rounded-xl hover:shadow-xl hover:shadow-orange-500/25 transition-all"
              >
                <Scan className="w-5 h-5" />
                Scan Sekarang
              </a>
              <a
                href="#download"
                className="inline-flex items-center justify-center gap-2 px-8 py-4 bg-white/10 backdrop-blur-sm text-white font-semibold rounded-xl hover:bg-white/20 transition-all"
              >
                <Download className="w-5 h-5" />
                Download Gratis
              </a>
            </div>

            {/* Trust badges */}
            <div className="flex flex-wrap items-center gap-6 mt-10 pt-8 border-t border-white/10">
              <div className="flex items-center gap-2">
                <CheckCircle className="w-5 h-5 text-orange-500" />
                <span className="text-sm text-gray-300">100% Gratis</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle className="w-5 h-5 text-orange-500" />
                <span className="text-sm text-gray-300">Tanpa Iklan</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle className="w-5 h-5 text-orange-500" />
                <span className="text-sm text-gray-300">Aman & Terpercaya</span>
              </div>
            </div>
          </motion.div>

          {/* App Preview */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="relative"
          >
            <div className="relative mx-auto w-72 sm:w-80">
              {/* Phone frame */}
              <div className="relative bg-gray-900 rounded-[3rem] p-3 shadow-2xl">
                <div className="absolute top-6 left-1/2 -translate-x-1/2 w-20 h-6 bg-gray-900 rounded-full z-10"></div>
                <div className="bg-lienar-to-br from-black to-gray-800 rounded-[2.5rem] overflow-hidden aspect-9/19">
                  {/* App UI */}
                  <div className="p-6 h-full flex flex-col">
                    <div className="flex items-center gap-3 mb-6 mt-4">
                      <div className="w-10 h-10 bg-white/20 rounded-xl flex items-center justify-center">
                        <img
                          src="/logo.png"
                          alt="logo judolscan"
                          className="w-full h-full rounded-full object-contain"
                        />
                      </div>
                      <div>
                        <span className="text-white font-bold text-lg">
                          JudolScan
                        </span>
                        <p className="text-orange-400 text-[10px]">
                          by Permikomnas
                        </p>
                      </div>
                    </div>

                    <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-4 mb-4">
                      <div className="flex items-center gap-3 mb-3">
                        <Scan className="w-8 h-8 text-orange-400" />
                        <div>
                          <p className="text-white font-semibold">Scan Aktif</p>
                          <p className="text-orange-300 text-sm">
                            Memindai perangkat...
                          </p>
                        </div>
                      </div>
                      <div className="w-full bg-white/20 rounded-full h-2">
                        <div className="bg-orange-500 h-2 rounded-full w-3/4 animate-pulse"></div>
                      </div>
                    </div>

                    <div className="space-y-3">
                      <div className="flex items-center gap-3 bg-white/10 rounded-xl p-3">
                        <CheckCircle className="w-5 h-5 text-orange-400" />
                        <span className="text-white text-sm">
                          Aplikasi Aman: 45
                        </span>
                      </div>
                      <div className="flex items-center gap-3 bg-red-500/20 rounded-xl p-3">
                        <AlertTriangle className="w-5 h-5 text-red-400" />
                        <span className="text-white text-sm">
                          Terdeteksi: 2
                        </span>
                      </div>
                    </div>

                    <div className="mt-auto">
                      <button className="w-full py-3 bg-orange-500 text-white font-semibold rounded-xl">
                        Periksa Sekarang
                      </button>
                    </div>
                  </div>
                </div>
              </div>

              {/* Floating elements */}
              <motion.div
                animate={{ y: [0, -10, 0] }}
                transition={{ duration: 3, repeat: Infinity }}
                className="absolute -right-8 top-20 bg-white rounded-2xl p-4 shadow-xl"
              >
                <div className="flex items-center gap-2">
                  <div className="w-10 h-10 bg-orange-100 rounded-full flex items-center justify-center">
                    <Shield className="w-5 h-5 text-orange-600" />
                  </div>
                  <div>
                    <p className="text-xs text-gray-500">Status</p>
                    <p className="text-sm font-bold text-orange-600">Aman</p>
                  </div>
                </div>
              </motion.div>

              <motion.div
                animate={{ y: [0, 10, 0] }}
                transition={{ duration: 3, repeat: Infinity, delay: 1 }}
                className="absolute -left-8 bottom-32 bg-white rounded-2xl p-4 shadow-xl"
              >
                <div className="flex items-center gap-2">
                  <div className="flex -space-x-2">
                    <div className="w-8 h-8 bg-orange-500 rounded-full border-2 border-white"></div>
                    <div className="w-8 h-8 bg-orange-600 rounded-full border-2 border-white"></div>
                  </div>
                  <p className="text-sm font-semibold text-gray-800">
                    100K+ Pengguna
                  </p>
                </div>
              </motion.div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

// ========================
// Web Scanner Component
// ========================
function WebScanner() {
  const [scanMode, setScanMode] = useState<"url" | "file">("url");
  const [urlInput, setUrlInput] = useState("");
  const [isScanning, setIsScanning] = useState(false);
  const [scanProgress, setScanProgress] = useState(0);
  const [scanResult, setScanResult] = useState<null | {
    status: "safe" | "warning" | "danger";
    url: string;
    threats: ThreatItem[];
    score: number;
  }>(null);
  const [fileName, setFileName] = useState("");
  const [isDragging, setIsDragging] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const resultsRef = useRef<HTMLDivElement>(null);

  interface ThreatItem {
    type: string;
    severity: "low" | "medium" | "high";
    description: string;
  }

  const mockThreats: Record<string, ThreatItem[]> = {
    danger: [
      {
        type: "Situs Judi Online",
        severity: "high",
        description:
          "Terdeteksi platform taruhan ilegal dengan sistem slot online",
      },
      {
        type: "Phishing",
        severity: "high",
        description:
          "Halaman penipuan yang mencoba mencuri data pribadi pengguna",
      },
      {
        type: "Malware",
        severity: "medium",
        description: "Script berbahaya yang dapat menginfeksi perangkat",
      },
    ],
    warning: [
      {
        type: "Iklan Judi",
        severity: "medium",
        description: "Halaman mengandung iklan/promosi judi online",
      },
      {
        type: "Redirect Mencurigakan",
        severity: "low",
        description: "Link redirect ke situs yang tidak dikenal",
      },
    ],
    safe: [],
  };

  const handleScan = () => {
    if (scanMode === "url" && !urlInput.trim()) return;
    if (scanMode === "file" && !fileName) return;

    setIsScanning(true);
    setScanProgress(0);
    setScanResult(null);

    const interval = setInterval(() => {
      setScanProgress((prev) => {
        if (prev >= 100) {
          clearInterval(interval);
          return 100;
        }
        return prev + Math.random() * 15;
      });
    }, 200);

    setTimeout(() => {
      clearInterval(interval);
      setScanProgress(100);

      // Simulate result
      const rand = Math.random();
      let status: "safe" | "warning" | "danger";
      let score: number;
      if (rand < 0.35) {
        status = "danger";
        score = Math.floor(Math.random() * 30) + 10;
      } else if (rand < 0.6) {
        status = "warning";
        score = Math.floor(Math.random() * 30) + 45;
      } else {
        status = "safe";
        score = Math.floor(Math.random() * 15) + 85;
      }

      setTimeout(() => {
        setScanResult({
          status,
          url: scanMode === "url" ? urlInput : fileName,
          threats: mockThreats[status],
          score,
        });
        setIsScanning(false);

        // Scroll to results
        setTimeout(() => {
          resultsRef.current?.scrollIntoView({
            behavior: "smooth",
            block: "center",
          });
        }, 100);
      }, 500);
    }, 3000);
  };

  const handleFileDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
    const file = e.dataTransfer.files[0];
    if (file) {
      setFileName(file.name);
    }
  };

  const handleFileSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      setFileName(file.name);
    }
  };

  const getScoreColor = (score: number) => {
    if (score >= 70) return "text-green-500";
    if (score >= 40) return "text-orange-500";
    return "text-red-500";
  };

  const getScoreBg = (score: number) => {
    if (score >= 70) return "from-green-500 to-green-600";
    if (score >= 40) return "from-orange-500 to-orange-600";
    return "from-red-500 to-red-600";
  };

  const getSeverityBadge = (severity: string) => {
    switch (severity) {
      case "high":
        return "bg-red-100 text-red-700";
      case "medium":
        return "bg-orange-100 text-orange-700";
      default:
        return "bg-yellow-100 text-yellow-700";
    }
  };

  return (
    <section
      id="web-scanner"
      className="py-20 bg-lienar-to-br from-gray-900 via-black to-gray-800 relative overflow-hidden"
    >
      {/* Background effects */}
      <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHZpZXdCb3g9IjAgMCA2MCA2MCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48ZyBmaWxsPSJub25lIiBmaWxsLXJ1bGU9ImV2ZW5vZGQiPjxnIGZpbGw9IiNmZmZmZmYiIGZpbGwtb3BhY2l0eT0iMC4wMyI+PGNpcmNsZSBjeD0iMzAiIGN5PSIzMCIgcj0iMiIvPjwvZz48L2c+PC9zdmc+')] opacity-30"></div>
      <div className="absolute top-20 left-1/4 w-96 h-96 bg-orange-500/10 rounded-full blur-3xl"></div>
      <div className="absolute bottom-20 right-1/4 w-96 h-96 bg-orange-600/10 rounded-full blur-3xl"></div>

      <div className="relative max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center max-w-3xl mx-auto mb-12"
        >
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-orange-500/20 backdrop-blur-sm rounded-full text-orange-400 text-sm font-medium mb-6">
            <Scan className="w-4 h-4" />
            Scanner Online Gratis
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white mb-4">
            Scan Langsung dari{" "}
            <span className="text-transparent bg-clip-text bg-lienar-to-r from-orange-400 to-orange-500">
              Browser Anda
            </span>
          </h2>
          <p className="text-lg text-gray-300">
            Masukkan URL situs atau upload file untuk mendeteksi ancaman judi
            online. Hasil scan bersifat simulasi — untuk perlindungan penuh,
            gunakan aplikasi JudolScan.
          </p>
        </motion.div>

        {/* Scanner Card */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="bg-white/5 backdrop-blur-xl rounded-3xl border border-white/10 p-6 sm:p-8 shadow-2xl"
        >
          {/* Mode Toggle */}
          <div className="flex gap-2 mb-8 bg-white/10 rounded-xl p-1.5 max-w-sm mx-auto">
            <button
              onClick={() => {
                setScanMode("url");
                setScanResult(null);
              }}
              className={cn(
                "flex-1 flex items-center justify-center gap-2 py-3 px-4 rounded-lg text-sm font-semibold transition-all",
                scanMode === "url"
                  ? "bg-orange-500 text-white shadow-lg shadow-orange-500/25"
                  : "text-gray-400 hover:text-white",
              )}
            >
              <Link2 className="w-4 h-4" />
              Scan URL
            </button>
            <button
              onClick={() => {
                setScanMode("file");
                setScanResult(null);
              }}
              className={cn(
                "flex-1 flex items-center justify-center gap-2 py-3 px-4 rounded-lg text-sm font-semibold transition-all",
                scanMode === "file"
                  ? "bg-orange-500 text-white shadow-lg shadow-orange-500/25"
                  : "text-gray-400 hover:text-white",
              )}
            >
              <Upload className="w-4 h-4" />
              Scan File
            </button>
          </div>

          {/* URL Input */}
          <AnimatePresence mode="wait">
            {scanMode === "url" ? (
              <motion.div
                key="url"
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: 20 }}
                className="flex flex-col sm:flex-row gap-3 mb-6"
              >
                <div className="flex-1 relative">
                  <Globe className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                  <input
                    type="text"
                    value={urlInput}
                    onChange={(e) => setUrlInput(e.target.value)}
                    placeholder="Masukkan URL situs (contoh: https://situs-mencurigakan.com)"
                    className="w-full pl-12 pr-4 py-4 bg-white/10 border border-white/20 rounded-xl text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-orange-500 focus:border-transparent transition-all"
                    onKeyDown={(e) => e.key === "Enter" && handleScan()}
                  />
                </div>
                <button
                  onClick={handleScan}
                  disabled={isScanning || !urlInput.trim()}
                  className="px-8 py-4 bg-orange-500 hover:bg-orange-600 disabled:bg-gray-600 disabled:cursor-not-allowed text-white font-semibold rounded-xl hover:shadow-lg hover:shadow-orange-500/25 transition-all flex items-center justify-center gap-2 min-w-40"
                >
                  {isScanning ? (
                    <Loader2 className="w-5 h-5 animate-spin" />
                  ) : (
                    <Search className="w-5 h-5" />
                  )}
                  {isScanning ? "Scanning..." : "Scan URL"}
                </button>
              </motion.div>
            ) : (
              <motion.div
                key="file"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                className="mb-6"
              >
                <div
                  onDragOver={(e) => {
                    e.preventDefault();
                    setIsDragging(true);
                  }}
                  onDragLeave={() => setIsDragging(false)}
                  onDrop={handleFileDrop}
                  onClick={() => fileInputRef.current?.click()}
                  className={cn(
                    "border-2 border-dashed rounded-2xl p-10 text-center cursor-pointer transition-all",
                    isDragging
                      ? "border-orange-500 bg-orange-500/10"
                      : fileName
                        ? "border-green-500 bg-green-500/10"
                        : "border-white/20 bg-white/5 hover:border-orange-500/50 hover:bg-white/10",
                  )}
                >
                  <input
                    ref={fileInputRef}
                    type="file"
                    accept=".apk,.html,.htm,.js,.json,.xml"
                    onChange={handleFileSelect}
                    className="hidden"
                  />
                  {fileName ? (
                    <div>
                      <FileText className="w-12 h-12 text-green-400 mx-auto mb-3" />
                      <p className="text-white font-semibold">{fileName}</p>
                      <p className="text-gray-400 text-sm mt-1">
                        Klik untuk ganti file
                      </p>
                    </div>
                  ) : (
                    <div>
                      <Upload className="w-12 h-12 text-gray-400 mx-auto mb-3" />
                      <p className="text-white font-semibold mb-1">
                        Drag & drop file di sini
                      </p>
                      <p className="text-gray-400 text-sm">
                        atau klik untuk pilih file
                      </p>
                      <p className="text-gray-500 text-xs mt-2">
                        Mendukung: .apk, .html, .js, .json, .xml
                      </p>
                    </div>
                  )}
                </div>
                {fileName && (
                  <button
                    onClick={handleScan}
                    disabled={isScanning}
                    className="w-full mt-4 px-8 py-4 bg-orange-500 hover:bg-orange-600 disabled:bg-gray-600 text-white font-semibold rounded-xl hover:shadow-lg hover:shadow-orange-500/25 transition-all flex items-center justify-center gap-2"
                  >
                    {isScanning ? (
                      <Loader2 className="w-5 h-5 animate-spin" />
                    ) : (
                      <Search className="w-5 h-5" />
                    )}
                    {isScanning ? "Scanning..." : "Scan File"}
                  </button>
                )}
              </motion.div>
            )}
          </AnimatePresence>

          {/* Scanning Progress */}
          <AnimatePresence>
            {isScanning && (
              <motion.div
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: "auto" }}
                exit={{ opacity: 0, height: 0 }}
                className="mb-6"
              >
                <div className="bg-white/10 rounded-2xl p-6">
                  <div className="flex items-center gap-3 mb-4">
                    <Loader2 className="w-6 h-6 text-orange-500 animate-spin" />
                    <div>
                      <p className="text-white font-semibold">Memindai...</p>
                      <p className="text-gray-400 text-sm">
                        {scanProgress < 30
                          ? "Mengecek database ancaman..."
                          : scanProgress < 60
                            ? "Menganalisis konten..."
                            : scanProgress < 90
                              ? "Mendeteksi pola judi online..."
                              : "Menyusun laporan..."}
                      </p>
                    </div>
                  </div>
                  <div className="w-full bg-white/20 rounded-full h-3">
                    <motion.div
                      className="bg-lienar-to-r from-orange-500 to-orange-400 h-3 rounded-full"
                      initial={{ width: 0 }}
                      animate={{ width: `${Math.min(scanProgress, 100)}%` }}
                      transition={{ duration: 0.3 }}
                    />
                  </div>
                  <p className="text-orange-400 text-sm mt-2 text-right">
                    {Math.min(Math.round(scanProgress), 100)}%
                  </p>
                </div>
              </motion.div>
            )}
          </AnimatePresence>

          {/* Scan Results */}
          <div ref={resultsRef}>
            <AnimatePresence>
              {scanResult && (
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -20 }}
                  className="space-y-6"
                >
                  {/* Result Header */}
                  <div
                    className={cn(
                      "rounded-2xl p-6 border",
                      scanResult.status === "safe"
                        ? "bg-green-500/10 border-green-500/30"
                        : scanResult.status === "warning"
                          ? "bg-orange-500/10 border-orange-500/30"
                          : "bg-red-500/10 border-red-500/30",
                    )}
                  >
                    <div className="flex flex-col sm:flex-row items-start sm:items-center gap-4 mb-4">
                      <div
                        className={cn(
                          "w-16 h-16 rounded-2xl bg-lienar-to-br flex items-center justify-center",
                          getScoreBg(scanResult.score),
                        )}
                      >
                        {scanResult.status === "safe" ? (
                          <ShieldCheck className="w-8 h-8 text-white" />
                        ) : scanResult.status === "warning" ? (
                          <AlertTriangle className="w-8 h-8 text-white" />
                        ) : (
                          <XCircle className="w-8 h-8 text-white" />
                        )}
                      </div>
                      <div className="flex-1">
                        <h3
                          className={cn(
                            "text-2xl font-bold",
                            scanResult.status === "safe"
                              ? "text-green-400"
                              : scanResult.status === "warning"
                                ? "text-orange-400"
                                : "text-red-400",
                          )}
                        >
                          {scanResult.status === "safe"
                            ? "Aman!"
                            : scanResult.status === "warning"
                              ? "Peringatan!"
                              : "Bahaya Terdeteksi!"}
                        </h3>
                        <p className="text-gray-400 text-sm truncate max-w-md">
                          {scanResult.url}
                        </p>
                      </div>
                      <div className="text-center">
                        <p
                          className={cn(
                            "text-4xl font-bold",
                            getScoreColor(scanResult.score),
                          )}
                        >
                          {scanResult.score}
                        </p>
                        <p className="text-gray-400 text-xs">Skor Keamanan</p>
                      </div>
                    </div>

                    {/* Threats List */}
                    {scanResult.threats.length > 0 && (
                      <div className="space-y-3 mt-4">
                        <h4 className="text-white font-semibold flex items-center gap-2">
                          <AlertTriangle className="w-4 h-4 text-orange-400" />
                          Ancaman Terdeteksi ({scanResult.threats.length})
                        </h4>
                        {scanResult.threats.map((threat, idx) => (
                          <div
                            key={idx}
                            className="bg-white/5 rounded-xl p-4 border border-white/10"
                          >
                            <div className="flex items-start gap-3">
                              <div
                                className={cn(
                                  "w-8 h-8 rounded-lg flex items-center justify-center shrink-0 mt-0.5",
                                  threat.severity === "high"
                                    ? "bg-red-500/20"
                                    : threat.severity === "medium"
                                      ? "bg-orange-500/20"
                                      : "bg-yellow-500/20",
                                )}
                              >
                                {threat.severity === "high" ? (
                                  <XCircle className="w-4 h-4 text-red-400" />
                                ) : (
                                  <AlertTriangle className="w-4 h-4 text-orange-400" />
                                )}
                              </div>
                              <div className="flex-1">
                                <div className="flex items-center gap-2 mb-1">
                                  <span className="text-white font-semibold text-sm">
                                    {threat.type}
                                  </span>
                                  <span
                                    className={cn(
                                      "text-xs px-2 py-0.5 rounded-full font-medium",
                                      getSeverityBadge(threat.severity),
                                    )}
                                  >
                                    {threat.severity === "high"
                                      ? "Tinggi"
                                      : threat.severity === "medium"
                                        ? "Sedang"
                                        : "Rendah"}
                                  </span>
                                </div>
                                <p className="text-gray-400 text-sm">
                                  {threat.description}
                                </p>
                              </div>
                            </div>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>

                  {/* ===== APP DOWNLOAD RECOMMENDATION ===== */}
                  <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.3 }}
                    className="bg-lienar-to-br from-orange-500/20 to-orange-600/10 rounded-2xl p-6 sm:p-8 border border-orange-500/30"
                  >
                    <div className="flex items-start gap-4 mb-6">
                      <div className="w-14 h-14 bg-lienar-to-br from-orange-500 to-orange-600 rounded-2xl flex items-center justify-center shrink-0 shadow-lg shadow-orange-500/25">
                        <Smartphone className="w-7 h-7 text-white" />
                      </div>
                      <div>
                        <h3 className="text-xl font-bold text-white mb-1">
                          Dapatkan Perlindungan Penuh!
                        </h3>
                        <p className="text-gray-300 text-sm">
                          Scanner web ini hanya memberikan gambaran awal. Untuk
                          perlindungan real-time dan fitur lengkap, download
                          aplikasi JudolScan.
                        </p>
                      </div>
                    </div>

                    <div className="grid sm:grid-cols-2 gap-4 mb-6">
                      <div className="flex items-center gap-3 bg-white/10 rounded-xl p-3">
                        <CheckCircle className="w-5 h-5 text-orange-400 shrink-0" />
                        <span className="text-white text-sm">
                          Scan seluruh perangkat otomatis
                        </span>
                      </div>
                      <div className="flex items-center gap-3 bg-white/10 rounded-xl p-3">
                        <CheckCircle className="w-5 h-5 text-orange-400 shrink-0" />
                        <span className="text-white text-sm">
                          Deteksi real-time 24/7
                        </span>
                      </div>
                      <div className="flex items-center gap-3 bg-white/10 rounded-xl p-3">
                        <CheckCircle className="w-5 h-5 text-orange-400 shrink-0" />
                        <span className="text-white text-sm">
                          Database 10.000+ ancaman
                        </span>
                      </div>
                      <div className="flex items-center gap-3 bg-white/10 rounded-xl p-3">
                        <CheckCircle className="w-5 h-5 text-orange-400 shrink-0" />
                        <span className="text-white text-sm">
                          Perlindungan anak & keluarga
                        </span>
                      </div>
                    </div>

                    <div className="flex flex-col sm:flex-row gap-3">
                      <a
                        href="#download"
                        className="flex-1 flex items-center justify-center gap-2 px-6 py-4 bg-orange-500 hover:bg-orange-600 text-white font-semibold rounded-xl hover:shadow-lg hover:shadow-orange-500/25 transition-all"
                      >
                        <Download className="w-5 h-5" />
                        Download JudolScan Gratis
                        <ArrowRight className="w-4 h-4" />
                      </a>
                      <button
                        onClick={() => {
                          setScanResult(null);
                          setUrlInput("");
                          setFileName("");
                          setScanProgress(0);
                        }}
                        className="px-6 py-4 bg-white/10 text-white font-semibold rounded-xl hover:bg-white/20 transition-all flex items-center justify-center gap-2"
                      >
                        <Scan className="w-5 h-5" />
                        Scan Lagi
                      </button>
                    </div>

                    <div className="mt-4 flex items-center justify-center gap-4 text-xs text-gray-400">
                      <span className="flex items-center gap-1">
                        <Star className="w-3 h-3 text-orange-400 fill-orange-400" />{" "}
                        Rating 4.8
                      </span>
                      <span className="flex items-center gap-1">
                        <Download className="w-3 h-3 text-orange-400" /> 100K+
                        Download
                      </span>
                      <span className="flex items-center gap-1">
                        <CheckCircle className="w-3 h-3 text-orange-400" /> 100%
                        Gratis
                      </span>
                    </div>
                  </motion.div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {/* Info Note */}
          {!isScanning && !scanResult && (
            <div className="flex items-start gap-3 mt-6 bg-white/5 rounded-xl p-4 border border-white/10">
              <Info className="w-5 h-5 text-orange-400 shrink-0 mt-0.5" />
              <p className="text-gray-400 text-sm">
                <strong className="text-gray-300">Catatan:</strong> Scanner web
                ini menggunakan simulasi untuk demonstrasi. Untuk pemindaian
                nyata dan perlindungan menyeluruh, gunakan aplikasi JudolScan
                yang memiliki database lengkap dan kemampuan analisis mendalam.
                Dibuat oleh{" "}
                <strong className="text-orange-400">Permikomnas</strong>.
              </p>
            </div>
          )}
        </motion.div>

        {/* Quick Stats */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="grid grid-cols-3 gap-4 mt-8"
        >
          {[
            { icon: Eye, value: "10,000+", label: "Situs Terdata" },
            { icon: ShieldCheck, value: "5,000+", label: "Scan Harian" },
            { icon: Building2, value: "Permikomnas", label: "Organisasi" },
          ].map((item, idx) => (
            <div
              key={idx}
              className="bg-white/5 backdrop-blur-sm rounded-xl p-4 text-center border border-white/10"
            >
              <item.icon className="w-6 h-6 text-orange-400 mx-auto mb-2" />
              <p className="text-lg font-bold text-white">{item.value}</p>
              <p className="text-xs text-gray-400">{item.label}</p>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}

// ========================
// Stats Component
// ========================
function Stats() {
  const stats = [
    {
      icon: Download,
      value: "100K+",
      label: "Download di Play Store",
      color: "bg-orange-500",
    },
    {
      icon: Star,
      value: "4.8",
      label: "Rating Pengguna",
      color: "bg-orange-600",
    },
    { icon: Users, value: "50K+", label: "Pengguna Aktif", color: "bg-black" },
    {
      icon: Shield,
      value: "1M+",
      label: "Aplikasi Terdeteksi",
      color: "bg-gray-800",
    },
  ];

  return (
    <section id="stats" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Permikomnas Banner */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="bg-lienar-to-r from-black via-gray-900 to-black rounded-2xl p-6 sm:p-8 mb-12 flex flex-col sm:flex-row items-center gap-4 sm:gap-8"
        >
          <div className="w-16 h-16 bg-lienar-to-br from-orange-500 to-orange-600 rounded-2xl flex items-center justify-center shrink-0 shadow-lg shadow-orange-500/25">
            <Building2 className="w-8 h-8 text-white" />
          </div>
          <div className="text-center sm:text-left flex-1">
            <h3 className="text-xl sm:text-2xl font-bold text-white mb-1">
              Dikembangkan oleh{" "}
              <span className="text-orange-400">Permikomnas</span>
            </h3>
            <p className="text-gray-400 text-sm sm:text-base">
              Perhimpunan Mahasiswa Informatika dan Komputer Nasional —
              berkomitmen membangun teknologi untuk kebaikan masyarakat
              Indonesia.
            </p>
          </div>
          <a
            href="#download"
            className="px-6 py-3 bg-orange-500 hover:bg-orange-600 text-white font-semibold rounded-xl transition-all flex items-center gap-2 shrink-0"
          >
            Tentang Kami
            <ExternalLink className="w-4 h-4" />
          </a>
        </motion.div>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
          {stats.map((stat, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="bg-gray-50 rounded-2xl p-6 text-center hover:shadow-lg transition-shadow"
            >
              <div
                className={cn(
                  "w-14 h-14 mx-auto rounded-xl flex items-center justify-center mb-4",
                  stat.color,
                )}
              >
                <stat.icon className="w-7 h-7 text-white" />
              </div>
              <p className="text-3xl font-bold text-gray-900 mb-1">
                {stat.value}
              </p>
              <p className="text-sm text-gray-600">{stat.label}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

// ========================
// Features Component
// ========================
function Features() {
  const features = [
    {
      icon: Scan,
      title: "Scan Cerdas",
      description:
        "Pemindaian otomatis mendeteksi aplikasi judi online dan situs berbahaya di perangkat Anda.",
      color: "from-black to-gray-800",
    },
    {
      icon: AlertTriangle,
      title: "Deteksi Real-time",
      description:
        "Peringatan instan ketika ada aktivitas mencurigakan atau aplikasi berbahaya terdeteksi.",
      color: "from-orange-500 to-orange-600",
    },
    {
      icon: Lock,
      title: "Perlindungan Anak",
      description:
        "Fitur khusus untuk melindungi anak-anak dari akses konten judi online dan situs tidak pantas.",
      color: "from-gray-700 to-black",
    },
    {
      icon: Zap,
      title: "Scan Cepat",
      description:
        "Teknologi scanning canggih yang memindai seluruh perangkat dalam hitungan detik.",
      color: "from-orange-400 to-orange-500",
    },
    {
      icon: Globe,
      title: "Database Lengkap",
      description:
        "Database terupdate dengan ribuan aplikasi judi online dan situs berbahaya di Indonesia.",
      color: "from-gray-800 to-gray-900",
    },
    {
      icon: Award,
      title: "100% Gratis",
      description:
        "Semua fitur tersedia gratis tanpa biaya langganan atau pembelian dalam aplikasi.",
      color: "from-orange-600 to-orange-700",
    },
  ];

  return (
    <section id="features" className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4">
            Fitur Unggulan JudolScan
          </h2>
          <p className="text-lg text-gray-600">
            Berbagai fitur canggih oleh{" "}
            <strong className="text-orange-600">Permikomnas</strong> untuk
            melindungi Anda dan keluarga dari bahaya judi online
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="group bg-white rounded-2xl p-6 shadow-sm hover:shadow-xl transition-all duration-300 hover:-translate-y-1"
            >
              <div
                className={cn(
                  "w-14 h-14 rounded-xl bg-lienar-to-br flex items-center justify-center mb-5 group-hover:scale-110 transition-transform",
                  feature.color,
                )}
              >
                <feature.icon className="w-7 h-7 text-white" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-3">
                {feature.title}
              </h3>
              <p className="text-gray-600 leading-relaxed">
                {feature.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

// ========================
// How It Works Component
// ========================
function HowItWorks() {
  const steps = [
    {
      number: "01",
      title: "Download & Install",
      description:
        "Unduh JudolScan secara gratis dari Google Play Store dan instal di perangkat Anda.",
    },
    {
      number: "02",
      title: "Lakukan Scanning",
      description:
        "Tekan tombol scan untuk memindai seluruh aplikasi dan aktivitas di perangkat Anda.",
    },
    {
      number: "03",
      title: "Lihat Hasil",
      description:
        "Dapatkan laporan lengkap tentang aplikasi berbahaya yang terdeteksi beserta rekomendasi.",
    },
    {
      number: "04",
      title: "Hapus Aplikasi Berbahaya",
      description:
        "Hapus aplikasi judi online dan bersihkan perangkat Anda dengan satu ketukan.",
    },
  ];

  return (
    <section id="how-it-works" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4">
            Cara Menggunakan JudolScan
          </h2>
          <p className="text-lg text-gray-600">
            Mudah dan cepat! Lindungi perangkat Anda dalam 4 langkah sederhana
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {steps.map((step, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="relative"
            >
              <div className="text-6xl font-bold text-orange-100 mb-4">
                {step.number}
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-3">
                {step.title}
              </h3>
              <p className="text-gray-600">{step.description}</p>
              {index < steps.length - 1 && (
                <div className="hidden lg:block absolute top-8 right-0 w-full h-0.5 bg-lienar-to-r from-orange-200 to-transparent transform translate-x-1/2"></div>
              )}
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

// ========================
// FAQ Component
// ========================
function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const faqs = [
    {
      question: "Siapa Permikomnas dan apa hubungannya dengan JudolScan?",
      answer:
        "Permikomnas (Perhimpunan Mahasiswa Informatika dan Komputer Nasional) adalah organisasi mahasiswa IT yang mengembangkan JudolScan sebagai proyek sosial untuk membantu masyarakat Indonesia melawan bahaya judi online. JudolScan dibuat sepenuhnya oleh tim developer Permikomnas khusus nya wilayah 14",
    },
    {
      question: "Apakah JudolScan benar-benar gratis?",
      answer:
        "Ya, JudolScan 100% gratis untuk digunakan. Tidak ada biaya langganan, tidak ada pembelian dalam aplikasi, dan tidak ada iklan yang mengganggu. Kami berkomitmen untuk membantu masyarakat Indonesia bebas dari judi online.",
    },
    {
      question: "Bagaimana cara kerja pemindaian JudolScan?",
      answer:
        "JudolScan menggunakan database canggih yang berisi ribuan aplikasi judi online dan situs berbahaya. Saat Anda melakukan scan, aplikasi akan memeriksa semua aplikasi terinstal, riwayat browser, dan aktivitas perangkat untuk mendeteksi konten berbahaya.",
    },
    {
      question: "Apakah data saya aman menggunakan JudolScan?",
      answer:
        "Sangat aman! JudolScan tidak mengirimkan data pribadi Anda ke server kami. Semua pemindaian dilakukan secara lokal di perangkat Anda. Kami menghargai privasi pengguna dan tidak mengumpulkan informasi pribadi.",
    },
    {
      question: "Apakah JudolScan tersedia untuk iOS?",
      answer:
        "Saat ini JudolScan tersedia untuk perangkat Android dan dapat diunduh dari Google Play Store. Versi iOS sedang dalam pengembangan dan akan segera hadir.",
    },
    {
      question: "Bagaimana jika ada aplikasi judi yang tidak terdeteksi?",
      answer:
        'Database kami diperbarui secara berkala. Jika Anda menemukan aplikasi judi yang belum terdeteksi, Anda dapat melaporkannya melalui fitur "Laporkan Aplikasi" di dalam aplikasi. Tim kami akan segera menambahkannya ke database.',
    },
    {
      question: "Apakah JudolScan memperlambat perangkat saya?",
      answer:
        "Tidak, JudolScan dirancang untuk berjalan ringan di latar belakang. Pemindaian dilakukan secara efisien tanpa membebani performa perangkat Anda.",
    },
  ];

  return (
    <section id="faq" className="py-20 bg-gray-50">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4">
            Pertanyaan yang Sering Diajukan
          </h2>
          <p className="text-lg text-gray-600">
            Temukan jawaban atas pertanyaan umum tentang JudolScan dan
            Permikomnas
          </p>
        </div>

        <div className="space-y-4">
          {faqs.map((faq, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="bg-white rounded-2xl overflow-hidden shadow-sm"
            >
              <button
                onClick={() => setOpenIndex(openIndex === index ? null : index)}
                className="w-full flex items-center justify-between p-6 text-left"
              >
                <span className="font-semibold text-gray-900 pr-4">
                  {faq.question}
                </span>
                {openIndex === index ? (
                  <ChevronUp className="w-5 h-5 text-orange-600 shrink-0" />
                ) : (
                  <ChevronDown className="w-5 h-5 text-gray-400 shrink-0" />
                )}
              </button>
              <AnimatePresence>
                {openIndex === index && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: "auto", opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.2 }}
                  >
                    <div className="px-6 pb-6 text-gray-600 leading-relaxed">
                      {faq.answer}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

// ========================
// Download CTA Component
// ========================
function DownloadCTA() {
  return (
    <section
      id="download"
      className="py-20 bg-lienar-to-br from-gray-900 via-black to-gray-800 relative overflow-hidden"
    >
      <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHZpZXdCb3g9IjAgMCA2MCA2MCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48ZyBmaWxsPSJub25lIiBmaWxsLXJ1bGU9ImV2ZW5vZGQiPjxnIGZpbGw9IiNmZmZmZmYiIGZpbGwtb3BhY2l0eT0iMC4wMyI+PGNpcmNsZSBjeD0iMzAiIGN5PSIzMCIgcj0iMiIvPjwvZz48L2c+PC9zdmc+')] opacity-30"></div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div>
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-orange-500/20 backdrop-blur-sm rounded-full text-orange-400 text-sm font-medium mb-6">
              <Building2 className="w-4 h-4" />
              Produk Resmi Permikomnas
            </div>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white mb-6">
              Siap Melindungi Keluarga Anda?
            </h2>
            <p className="text-lg text-gray-300 mb-8">
              Download JudolScan sekarang dan bebas dari khawatir akan bahaya
              judi online. Aplikasi ini gratis dan selalu akan gratis! Dibuat
              dengan ❤️ oleh tim Permikomnas.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 mb-8">
              <a
                href="https://play.google.com"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-3 px-8 py-4 bg-orange-500 hover:bg-orange-600 text-white font-semibold rounded-xl hover:shadow-xl hover:shadow-orange-500/25 transition-all"
              >
                <Download className="w-6 h-6" />
                <div className="text-left">
                  <p className="text-xs text-white/80">GET IT ON</p>
                  <p className="text-lg font-bold -mt-1">Google Play</p>
                </div>
              </a>
            </div>

            <div className="flex flex-wrap gap-4">
              <div className="flex items-center gap-2 text-orange-400">
                <CheckCircle className="w-5 h-5" />
                <span className="text-sm">100K+ Download</span>
              </div>
              <div className="flex items-center gap-2 text-orange-400">
                <CheckCircle className="w-5 h-5" />
                <span className="text-sm">Rating 4.8</span>
              </div>
              <div className="flex items-center gap-2 text-orange-400">
                <CheckCircle className="w-5 h-5" />
                <span className="text-sm">Gratis Selamanya</span>
              </div>
            </div>
          </div>

          <div className="hidden lg:flex justify-center">
            <div className="relative">
              <div className="absolute inset-0 bg-orange-500/30 rounded-full blur-3xl"></div>
              <div className="relative bg-white/10 backdrop-blur-sm rounded-3xl p-8 border border-white/20">
                <div className="flex items-center gap-4 mb-6">
                  <div className="w-16 h-16 bg-lienar-to-br from-black to-gray-800 rounded-2xl flex items-center justify-center">
                    <Shield className="w-8 h-8 text-white" />
                  </div>
                  <div>
                    <h3 className="text-xl font-bold text-white">JudolScan</h3>
                    <p className="text-orange-400 text-sm">by Permikomnas</p>
                    <p className="text-gray-400 text-xs">
                      Anti Judi Online Scanner
                    </p>
                  </div>
                </div>

                <div className="space-y-4 mb-6">
                  <div className="flex items-center justify-between text-white">
                    <span>Download</span>
                    <span className="font-bold">100,000+</span>
                  </div>
                  <div className="flex items-center justify-between text-white">
                    <span>Rating</span>
                    <div className="flex items-center gap-1">
                      <Star className="w-5 h-5 text-orange-400 fill-orange-400" />
                      <span className="font-bold">4.8</span>
                    </div>
                  </div>
                  <div className="flex items-center justify-between text-white">
                    <span>Ukuran</span>
                    <span className="font-bold">15 MB</span>
                  </div>
                  <div className="flex items-center justify-between text-white">
                    <span>Versi</span>
                    <span className="font-bold">2.1.0</span>
                  </div>
                  <div className="flex items-center justify-between text-white">
                    <span>Developer</span>
                    <span className="font-bold text-orange-400">
                      Permikomnas
                    </span>
                  </div>
                </div>

                <button className="w-full py-3 bg-orange-500 hover:bg-orange-600 text-white font-semibold rounded-xl transition-colors">
                  Install Aplikasi
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

// ========================
// Footer Component
// ========================
function Footer() {
  return (
    <footer className="bg-gray-900 text-gray-300 py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid md:grid-cols-4 gap-8 mb-8">
          <div className="md:col-span-2">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-10 h-10 bg-lienar-to-br from-black to-gray-800 rounded-xl flex items-center justify-center">
                <img
                  src="/logo.png"
                  alt="logo judolscan"
                  className="w-full h-full rounded-full object-contain"
                />
              </div>
              <div>
                <span className="text-xl font-bold text-white">JudolScan</span>
                <p className="text-[10px] text-orange-400 font-medium tracking-wider">
                  PERMIKOMNAS
                </p>
              </div>
            </div>
            <p className="text-gray-400 mb-4 max-w-sm">
              Aplikasi scanner cerdas untuk mendeteksi dan melindungi dari
              bahaya judi online. Dibuat oleh{" "}
              <strong className="text-orange-400">Permikomnas</strong> —
              Lindungi keluarga Anda, lindungi masa depan.
            </p>

            {/* Permikomnas Info */}
            <div className="bg-white/5 rounded-xl p-4 border border-white/10 mb-4">
              <div className="flex items-center gap-3 mb-2">
                <Building2 className="w-5 h-5 text-orange-400" />
                <span className="text-white font-semibold text-sm">
                  Permikomnas
                </span>
              </div>
              <p className="text-gray-400 text-xs leading-relaxed">
                Perhimpunan Mahasiswa Informatika dan Komputer Nasional.
                Organisasi yang bergerak di bidang pengembangan teknologi
                informasi untuk kebaikan masyarakat Indonesia.
              </p>
            </div>

            <div className="flex gap-4">
              <a
                href="https://permikomnas.blogspot.com/"
                className="w-10 h-10 bg-gray-800 rounded-lg flex items-center justify-center hover:bg-orange-600 transition-colors"
              >
                <Globe className="w-5 h-5" />
              </a>
            </div>
          </div>

          <div>
            <h4 className="text-white font-semibold mb-4">Menu</h4>
            <ul className="space-y-2">
              <li>
                <a
                  href="#home"
                  className="hover:text-orange-400 transition-colors"
                >
                  Beranda
                </a>
              </li>
              <li>
                <a
                  href="#features"
                  className="hover:text-orange-400 transition-colors"
                >
                  Fitur
                </a>
              </li>
              <li>
                <a
                  href="#web-scanner"
                  className="hover:text-orange-400 transition-colors"
                >
                  Scanner Web
                </a>
              </li>
              <li>
                <a
                  href="#stats"
                  className="hover:text-orange-400 transition-colors"
                >
                  Statistik
                </a>
              </li>
              <li>
                <a
                  href="#faq"
                  className="hover:text-orange-400 transition-colors"
                >
                  FAQ
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="text-white font-semibold mb-4">Kontak</h4>
            <ul className="space-y-2">
              <li className="text-sm">support@judolscan.id</li>
              <li className="text-sm">permikomnas@org.id</li>
            </ul>
          </div>
        </div>

        <div className="border-t border-gray-800 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-sm text-gray-500">
            © 2026 JudolScan by Permikomnas. All rights reserved.
          </p>
          <div className="flex items-center gap-5">
            <a
              className="text-sm hover:underline"
              href="/kebijakan-privasi"
              target="_blank"
              rel="noopener noreferrer"
            >
              Kebijakan Privasi
            </a>
            <a
              className="text-sm hover:underline"
              href="/syarat-dan-ketentuan"
              target="_blank"
              rel="noopener noreferrer"
            >
              Syarat & Ketentuan
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}

// ========================
// Main App Component
// ========================
function App() {
  return (
    <div className="min-h-screen bg-black">
      <Navbar />
      <Hero />
      <WebScanner />
      <Stats />
      <Features />
      <HowItWorks />
      <FAQ />
      <DownloadCTA />
      <Footer />
    </div>
  );
}

export default App;
