import { motion } from 'framer-motion';
import { Smartphone, Download, Lock, Zap, Globe, Image } from 'lucide-react';
import { Card, CardContent } from '@mui/material';

const features = [
  {
    icon: Zap,
    title: 'Lightning Fast',
    description: 'Generate QR codes in milliseconds with our optimized backend API',
    color: 'from-yellow-400 to-orange-500',
  },
  {
    icon: Smartphone,
    title: 'Mobile Friendly',
    description: 'Perfectly responsive design that works seamlessly on all devices',
    color: 'from-blue-400 to-cyan-500',
  },
  {
    icon: Download,
    title: 'Easy Download',
    description: 'Download your QR codes instantly in high-quality PNG format',
    color: 'from-green-400 to-emerald-500',
  },
  {
    icon: Lock,
    title: 'Secure & Private',
    description: 'Your data is processed securely without storing any information',
    color: 'from-purple-400 to-pink-500',
  },
  {
    icon: Globe,
    title: 'URL Support',
    description: 'Create QR codes for websites, social media, or any URL',
    color: 'from-cyan-400 to-blue-500',
  },
  {
    icon: Image,
    title: 'High Quality',
    description: 'Crystal clear QR codes that are always scannable',
    color: 'from-pink-400 to-rose-500',
  },
];

const Features = () => {
  return (
    <section className="py-20 px-4 relative">
      <div className="max-w-7xl mx-auto">
        {/* Section Header */}
        <div className="text-center mb-16" data-aos="fade-up">
          <motion.h2
            className="text-4xl md:text-5xl font-bold text-white mb-4"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            Why Choose Us?
          </motion.h2>
          <motion.p
            className="text-xl text-slate-300 max-w-2xl mx-auto"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            Experience the best QR code generation with cutting-edge features
          </motion.p>
        </div>

        {/* Features Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              whileHover={{ y: -8 }}
              data-aos="fade-up"
              data-aos-delay={index * 100}
            >
              <Card
                sx={{
                  height: '100%',
                  background: 'rgba(255, 255, 255, 0.05)',
                  backdropFilter: 'blur(10px)',
                  border: '1px solid rgba(255, 255, 255, 0.1)',
                  borderRadius: 4,
                  transition: 'all 0.3s ease',
                  '&:hover': {
                    background: 'rgba(255, 255, 255, 0.08)',
                    border: '1px solid rgba(255, 255, 255, 0.2)',
                    boxShadow: '0 20px 40px rgba(0, 0, 0, 0.3)',
                  },
                }}
              >
                <CardContent sx={{ p: 4 }}>
                  <div className="space-y-4">
                    {/* Icon */}
                    <motion.div
                      className="inline-block"
                      whileHover={{ rotate: 360, scale: 1.1 }}
                      transition={{ duration: 0.6 }}
                    >
                      <div className={`bg-gradient-to-br ${feature.color} p-4 rounded-2xl shadow-lg`}>
                        <feature.icon className="w-8 h-8 text-white" />
                      </div>
                    </motion.div>

                    {/* Content */}
                    <div>
                      <h3 className="text-2xl font-bold text-white mb-2">
                        {feature.title}
                      </h3>
                      <p className="text-slate-300 leading-relaxed">
                        {feature.description}
                      </p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Features;
