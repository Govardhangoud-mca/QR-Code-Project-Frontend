import { motion } from 'framer-motion';
import { QrCode, Heart, Github, Twitter, Linkedin } from 'lucide-react';

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="relative py-16 px-4 border-t border-white/10">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 mb-12">
          {/* Brand Section */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <div className="flex items-center gap-3 mb-4">
              <div className="bg-gradient-to-br from-blue-500 to-cyan-500 p-3 rounded-xl">
                <QrCode className="w-6 h-6 text-white" />
              </div>
              <span className="text-2xl font-bold text-white">QR Generator</span>
            </div>
            <p className="text-slate-300 leading-relaxed">
              The fastest and most reliable QR code generator. Create professional QR codes
              in seconds, completely free.
            </p>
          </motion.div>

          {/* Quick Links */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
          >
            <h3 className="text-white font-semibold text-lg mb-4">Quick Links</h3>
            <ul className="space-y-3">
              <li>
                <a
                  href="#generator"
                  className="text-slate-300 hover:text-cyan-400 transition-colors duration-200"
                >
                  Generate QR Code
                </a>
              </li>
              <li>
                <a
                  href="#"
                  className="text-slate-300 hover:text-cyan-400 transition-colors duration-200"
                >
                  Features
                </a>
              </li>
              <li>
                <a
                  href="#"
                  className="text-slate-300 hover:text-cyan-400 transition-colors duration-200"
                >
                  API Documentation
                </a>
              </li>
              <li>
                <a
                  href="#"
                  className="text-slate-300 hover:text-cyan-400 transition-colors duration-200"
                >
                  Privacy Policy
                </a>
              </li>
            </ul>
          </motion.div>

          {/* Connect Section */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <h3 className="text-white font-semibold text-lg mb-4">Connect With Us</h3>
            <p className="text-slate-300 mb-4">
              Follow us on social media for updates and tips
            </p>
            <div className="flex gap-4">
              <motion.a
                href="https://github.com/Govardhangoud-mca"
                className="bg-white/5 hover:bg-white/10 border border-white/10 p-3 rounded-xl transition-all duration-200"
                whileHover={{ scale: 1.1, y: -2 }}
                whileTap={{ scale: 0.95 }}
              >
                <Github className="w-5 h-5 text-slate-300" />
              </motion.a>
              <motion.a
                href="https://www.twitter.com/@SGovardhan73718"
                className="bg-white/5 hover:bg-white/10 border border-white/10 p-3 rounded-xl transition-all duration-200"
                whileHover={{ scale: 1.1, y: -2 }}
                whileTap={{ scale: 0.95 }}
              >
                <Twitter className="w-5 h-5 text-slate-300" />
              </motion.a>
              <motion.a
                href="https://www.linkedin.com/in/suragowni-govardhan-goud/"
                className="bg-white/5 hover:bg-white/10 border border-white/10 p-3 rounded-xl transition-all duration-200"
                whileHover={{ scale: 1.1, y: -2 }}
                whileTap={{ scale: 0.95 }}
              >
                <Linkedin className="w-5 h-5 text-slate-300" />
              </motion.a>
            </div>
          </motion.div>
        </div>

        {/* Bottom Bar */}
        <motion.div
          className="pt-8 border-t border-white/10"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.3 }}
        >
          <div className="flex flex-col md:flex-row items-center justify-between gap-4">
            <p className="text-slate-400 text-sm flex items-center gap-2">
              © {currentYear} QR Generator. Made with{' '}
              <Heart className="w-4 h-4 text-red-500 fill-current animate-pulse" /> by Your Govardhan Goud
            </p>
            <p className="text-slate-400 text-sm">
              Powered by{' '}
              <span className="text-cyan-400 font-medium">localhost:8080 API</span>
            </p>
          </div>
        </motion.div>
      </div>
    </footer>
  );
};

export default Footer;
