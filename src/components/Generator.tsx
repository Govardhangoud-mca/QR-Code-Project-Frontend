import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { QrCode, Download, Link2, Type } from 'lucide-react';
import { TextField, Button, CircularProgress } from '@mui/material';
import Swal from 'sweetalert2';

const Generator = () => {
  const [inputText, setInputText] = useState('');
  const [qrCodeImage, setQrCodeImage] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);

  const handleGenerateQR = async () => {
    if (!inputText.trim()) {
      Swal.fire({
        icon: 'warning',
        title: 'Input Required',
        text: 'Please enter text or a URL to generate QR code',
        background: '#1e293b',
        color: '#fff',
        confirmButtonColor: '#06b6d4',
      });
      return;
    }

    setIsLoading(true);
    setQrCodeImage(null);

    try {
      const response = await fetch('https://qr-code-project-backend-1.onrender.com/', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ text: inputText }),
      });

      if (!response.ok) {
        throw new Error(`Failed to generate QR code: ${response.statusText}`);
      }

      const blob = await response.blob();
      const imageUrl = URL.createObjectURL(blob);
      setQrCodeImage(imageUrl);

      Swal.fire({
        icon: 'success',
        title: 'Success!',
        text: 'QR Code generated successfully',
        background: '#1e293b',
        color: '#fff',
        confirmButtonColor: '#06b6d4',
        timer: 2000,
        showConfirmButton: false,
      });
    } catch (err) {
      Swal.fire({
        icon: 'error',
        title: 'Generation Failed',
        text: err instanceof Error ? err.message : 'Failed to generate QR code',
        background: '#1e293b',
        color: '#fff',
        confirmButtonColor: '#06b6d4',
      });
    } finally {
      setIsLoading(false);
    }
  };

  const handleDownload = () => {
    if (!qrCodeImage) return;

    const link = document.createElement('a');
    link.href = qrCodeImage;
    link.download = `qrcode-${Date.now()}.png`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);

    Swal.fire({
      icon: 'success',
      title: 'Downloaded!',
      text: 'QR Code has been saved to your device',
      background: '#1e293b',
      color: '#fff',
      confirmButtonColor: '#06b6d4',
      timer: 2000,
      showConfirmButton: false,
    });
  };

  return (
    <section id="generator" className="py-20 px-4 relative">
      <div className="max-w-4xl mx-auto">
        {/* Section Header */}
        <div className="text-center mb-12" data-aos="fade-up">
          <motion.h2
            className="text-4xl md:text-5xl font-bold text-white mb-4"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            Generate Your QR Code
          </motion.h2>
          <motion.p
            className="text-xl text-slate-300"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            Enter any text or URL below to create your QR code
          </motion.p>
        </div>

        {/* Generator Card */}
        <motion.div
          className="bg-white/5 backdrop-blur-xl border border-white/10 rounded-3xl p-8 md:p-12 shadow-2xl"
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          data-aos="fade-up"
          data-aos-delay="200"
        >
          {/* Input Section */}
          <div className="space-y-6 mb-8">
            <div className="flex items-center gap-3 text-slate-300 mb-4">
              <Link2 className="w-5 h-5 text-cyan-400" />
              <span className="font-medium">Enter URL or Text</span>
            </div>

            <TextField
              fullWidth
              multiline
              rows={3}
              value={inputText}
              onChange={(e) => setInputText(e.target.value)}
              placeholder="https://example.com or any text you want to encode"
              disabled={isLoading}
              sx={{
                '& .MuiOutlinedInput-root': {
                  color: 'white',
                  backgroundColor: 'rgba(255, 255, 255, 0.05)',
                  borderRadius: 3,
                  fontSize: '1.1rem',
                  '& fieldset': {
                    borderColor: 'rgba(255, 255, 255, 0.2)',
                    borderWidth: 2,
                  },
                  '&:hover fieldset': {
                    borderColor: 'rgba(6, 182, 212, 0.5)',
                  },
                  '&.Mui-focused fieldset': {
                    borderColor: '#06b6d4',
                  },
                },
                '& .MuiInputBase-input::placeholder': {
                  color: 'rgba(255, 255, 255, 0.4)',
                  opacity: 1,
                },
              }}
            />

            <motion.div whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}>
              <Button
                fullWidth
                variant="contained"
                size="large"
                onClick={handleGenerateQR}
                disabled={isLoading}
                startIcon={isLoading ? <CircularProgress size={20} color="inherit" /> : <QrCode />}
                sx={{
                  background: 'linear-gradient(135deg, #06b6d4 0%, #3b82f6 100%)',
                  color: 'white',
                  py: 2,
                  fontSize: '1.1rem',
                  fontWeight: 600,
                  borderRadius: 3,
                  textTransform: 'none',
                  boxShadow: '0 10px 30px rgba(6, 182, 212, 0.3)',
                  '&:hover': {
                    background: 'linear-gradient(135deg, #0891b2 0%, #2563eb 100%)',
                    boxShadow: '0 15px 40px rgba(6, 182, 212, 0.4)',
                  },
                  '&:disabled': {
                    background: 'rgba(255, 255, 255, 0.1)',
                    color: 'rgba(255, 255, 255, 0.5)',
                  },
                }}
              >
                {isLoading ? 'Generating...' : 'Generate QR Code'}
              </Button>
            </motion.div>
          </div>

          {/* QR Code Display */}
          <AnimatePresence mode="wait">
            {qrCodeImage && (
              <motion.div
                initial={{ opacity: 0, scale: 0.8, y: 20 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.8, y: -20 }}
                transition={{ duration: 0.5, type: "spring" }}
                className="space-y-6"
              >
                {/* Divider */}
                <div className="flex items-center gap-4 my-8">
                  <div className="flex-1 h-px bg-gradient-to-r from-transparent via-white/20 to-transparent" />
                  <span className="text-slate-400 font-medium">Your QR Code</span>
                  <div className="flex-1 h-px bg-gradient-to-r from-transparent via-white/20 to-transparent" />
                </div>

                {/* QR Code Image */}
                <motion.div
                  className="bg-white rounded-2xl p-8 flex items-center justify-center shadow-2xl"
                  whileHover={{ scale: 1.02 }}
                  transition={{ duration: 0.3 }}
                >
                  <img
                    src={qrCodeImage}
                    alt="Generated QR Code"
                    className="max-w-full h-auto"
                    style={{ maxHeight: '400px' }}
                  />
                </motion.div>

                {/* Download Button */}
                <motion.div whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}>
                  <Button
                    fullWidth
                    variant="outlined"
                    size="large"
                    onClick={handleDownload}
                    startIcon={<Download />}
                    sx={{
                      color: 'white',
                      borderColor: 'rgba(255, 255, 255, 0.3)',
                      borderWidth: 2,
                      py: 2,
                      fontSize: '1.1rem',
                      fontWeight: 600,
                      borderRadius: 3,
                      textTransform: 'none',
                      '&:hover': {
                        borderColor: '#06b6d4',
                        backgroundColor: 'rgba(6, 182, 212, 0.1)',
                        borderWidth: 2,
                      },
                    }}
                  >
                    Download QR Code
                  </Button>
                </motion.div>
              </motion.div>
            )}
          </AnimatePresence>
        </motion.div>

        {/* Info Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-12" data-aos="fade-up" data-aos-delay="400">
          <motion.div
            className="bg-gradient-to-br from-blue-500/10 to-cyan-500/10 backdrop-blur-sm border border-blue-500/20 rounded-2xl p-6"
            whileHover={{ scale: 1.02, borderColor: 'rgba(59, 130, 246, 0.4)' }}
          >
            <div className="flex items-start gap-4">
              <div className="bg-blue-500/20 p-3 rounded-xl">
                <Link2 className="w-6 h-6 text-blue-400" />
              </div>
              <div>
                <h3 className="text-white font-semibold text-lg mb-2">Perfect for URLs</h3>
                <p className="text-slate-300 text-sm">
                  Share website links, social media profiles, or any online content with ease
                </p>
              </div>
            </div>
          </motion.div>

          <motion.div
            className="bg-gradient-to-br from-cyan-500/10 to-teal-500/10 backdrop-blur-sm border border-cyan-500/20 rounded-2xl p-6"
            whileHover={{ scale: 1.02, borderColor: 'rgba(6, 182, 212, 0.4)' }}
          >
            <div className="flex items-start gap-4">
              <div className="bg-cyan-500/20 p-3 rounded-xl">
                <Type className="w-6 h-6 text-cyan-400" />
              </div>
              <div>
                <h3 className="text-white font-semibold text-lg mb-2">Any Text Works</h3>
                <p className="text-slate-300 text-sm">
                  Create QR codes for contact info, WiFi passwords, messages, and more
                </p>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Generator;
