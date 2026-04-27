import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Upload, Clock, CheckCircle, Loader, CreditCard, QrCode, Smartphone } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { QRCodeSVG } from 'qrcode.react';

type OrderStatus = 'form' | 'waiting' | 'payment' | 'completed';
type PaymentMethod = 'sbp' | 'card' | 'yookassa';

const isDemoMode = () => {
  if (typeof window === 'undefined') return true;

  // Always use demo mode unless explicitly deployed on Vercel
  const hostname = window.location.hostname;

  // Production mode only on custom Vercel domains
  const isVercelProduction = hostname.endsWith('.vercel.app') &&
                             !hostname.includes('localhost');

  return !isVercelProduction;
};

export function Order() {
  const { t } = useLanguage();
  const [status, setStatus] = useState<OrderStatus>('form');
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [previewUrl, setPreviewUrl] = useState<string>('');
  const [brief, setBrief] = useState('');
  const [timeLeft, setTimeLeft] = useState(0);
  const [amount, setAmount] = useState(0);
  const [orderId, setOrderId] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [showDemoBanner, setShowDemoBanner] = useState(false);
  const [paymentMethod, setPaymentMethod] = useState<PaymentMethod>('sbp');
  const [sbpLink, setSbpLink] = useState('');

  useEffect(() => {
    setShowDemoBanner(isDemoMode());
  }, []);

  useEffect(() => {
    if (status === 'payment' && amount > 0) {
      // Generate SBP link
      const bankId = '100000000111'; // Сбербанк (demo)
      const merchantId = 'MA0000000553';
      const sbpUrl = `https://qr.nspk.ru/${bankId}/${merchantId}?amount=${amount}&cur=RUB&orderNumber=${orderId}`;
      setSbpLink(sbpUrl);
    }
  }, [status, amount, orderId]);

  useEffect(() => {
    if (status === 'waiting' && timeLeft > 0) {
      const timer = setInterval(() => {
        setTimeLeft((prev) => {
          if (prev <= 1) {
            clearInterval(timer);
            return 0;
          }
          return prev - 1;
        });
      }, 1000);
      return () => clearInterval(timer);
    }
  }, [status, timeLeft]);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      setSelectedFile(file);
      const reader = new FileReader();
      reader.onloadend = () => {
        setPreviewUrl(reader.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!selectedFile || !brief.trim()) {
      alert(t('order.error.fillFields'));
      return;
    }

    setIsSubmitting(true);

    try {
      const demoMode = isDemoMode();
      console.log('🔍 Demo mode:', demoMode);

      if (!demoMode) {
        // Production: use real API
        console.log('📡 Production mode - sending to API');
        const formData = new FormData();
        formData.append('photo', selectedFile);
        formData.append('brief', brief);

        const response = await fetch('/api/telegram/send-order', {
          method: 'POST',
          body: formData,
        });

        if (!response.ok) {
          throw new Error(`HTTP error! status: ${response.status}`);
        }

        const data = await response.json();

        if (data.success) {
          setOrderId(data.orderId);
          setStatus('waiting');
          setTimeLeft(300); // 5 minutes
          pollForPrice(data.orderId);
        } else {
          alert(t('order.error.sendFailed'));
        }
      } else {
        // Demo mode: simulate order submission
        const demoOrderId = `ORD-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`;

        console.log('🎭 DEMO MODE - Order Simulated');
        console.log('━━━━━━━━━━━━━━━━━━━━━━━━━━━━');
        console.log('📋 Order ID:', demoOrderId);
        console.log('📸 Photo:', selectedFile.name, `(${(selectedFile.size / 1024).toFixed(2)} KB)`);
        console.log('📝 Brief:', brief);
        console.log('━━━━━━━━━━━━━━━━━━━━━━━━━━━━');
        console.log('ℹ️  In production, this will be sent to Telegram');
        console.log('⏱️  Simulating 10-second price calculation...');

        setOrderId(demoOrderId);
        setStatus('waiting');
        setTimeLeft(300); // 5 minutes

        // Simulate price response after 10 seconds
        setTimeout(() => {
          const demoPrice = Math.floor(Math.random() * 5000) + 3000; // Random price 3000-8000
          console.log('━━━━━━━━━━━━━━━━━━━━━━━━━━━━');
          console.log('💰 Demo: Price calculated:', `${demoPrice.toLocaleString('ru-RU')} ₽`);
          console.log('✅ Moving to payment step');
          console.log('━━━━━━━━━━━━━━━━━━━━━━━━━━━━');
          setAmount(demoPrice);
          setStatus('payment');
        }, 10000);
      }
    } catch (error) {
      console.error('❌ Error submitting order:', error);
      alert(t('order.error.sendFailed'));
    } finally {
      setIsSubmitting(false);
    }
  };

  const pollForPrice = async (id: string) => {
    const checkPrice = async () => {
      try {
        if (isDemoMode()) {
          // Demo mode handled in handleSubmit
          return;
        }

        const response = await fetch(`/api/orders/${id}`);
        const data = await response.json();

        if (data.amount) {
          setAmount(data.amount);
          setStatus('payment');
        } else if (timeLeft > 0) {
          setTimeout(checkPrice, 5000); // Check every 5 seconds
        }
      } catch (error) {
        console.error('Error checking price:', error);
      }
    };

    checkPrice();
  };

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  };

  return (
    <div className="pt-32 pb-24 px-8 lg:px-32">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
        className="max-w-4xl mx-auto"
      >
        <h1 className="text-7xl lg:text-9xl mb-16 leading-none">{t('order.title')}</h1>

        {/* Demo Mode Banner */}
        {showDemoBanner && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            className="mb-8 p-6 border border-foreground/20 bg-foreground/5"
          >
            <div className="flex items-start gap-3">
              <span className="text-xl">ℹ️</span>
              <div className="flex-1">
                <p className="text-sm mb-2" style={{ fontFamily: 'Inter, sans-serif' }}>
                  {t('order.demo.banner')}
                </p>
                <p className="text-xs opacity-60" style={{ fontFamily: 'Inter, sans-serif' }}>
                  {t('order.demo.console')}
                </p>
              </div>
            </div>
          </motion.div>
        )}

        <AnimatePresence mode="wait">
          {/* Form Step */}
          {status === 'form' && (
            <motion.form
              key="form"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onSubmit={handleSubmit}
              className="space-y-12"
            >
              {/* File Upload */}
              <div>
                <h3 className="text-3xl mb-6">{t('order.upload.title')}</h3>
                <label className="block">
                  <input
                    type="file"
                    accept="image/*"
                    onChange={handleFileChange}
                    className="hidden"
                  />
                  <div
                    className="border-2 border-dashed border-foreground/20 hover:border-foreground/40 transition-colors duration-500 p-12 text-center cursor-pointer"
                    data-cursor-view
                  >
                    {previewUrl ? (
                      <div className="space-y-4">
                        <img
                          src={previewUrl}
                          alt="Preview"
                          className="max-h-96 mx-auto object-contain"
                          style={{ filter: 'contrast(1.05) saturate(0.9)' }}
                        />
                        <p className="text-sm opacity-60" style={{ fontFamily: 'Inter, sans-serif' }}>
                          {t('order.upload.change')}
                        </p>
                      </div>
                    ) : (
                      <div className="space-y-4">
                        <Upload className="w-16 h-16 mx-auto opacity-30" />
                        <p className="text-lg" style={{ fontFamily: 'Inter, sans-serif' }}>
                          {t('order.upload.prompt')}
                        </p>
                      </div>
                    )}
                  </div>
                </label>
              </div>

              {/* Brief */}
              <div>
                <h3 className="text-3xl mb-6">{t('order.brief.title')}</h3>
                <textarea
                  value={brief}
                  onChange={(e) => setBrief(e.target.value)}
                  placeholder={t('order.brief.placeholder')}
                  rows={8}
                  className="w-full p-6 border border-foreground/20 bg-transparent resize-none focus:outline-none focus:border-foreground/40 transition-colors duration-500"
                  style={{ fontFamily: 'Inter, sans-serif' }}
                />
                <p className="mt-4 text-sm opacity-50" style={{ fontFamily: 'Inter, sans-serif', maxWidth: '65ch' }}>
                  {t('order.brief.hint')}
                </p>
              </div>

              {/* Submit */}
              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full py-6 bg-foreground text-background hover:opacity-80 transition-opacity duration-500 disabled:opacity-40"
                style={{ fontFamily: 'Inter, sans-serif' }}
              >
                {isSubmitting ? t('order.button.sending') : t('order.button.submit')}
              </button>
            </motion.form>
          )}

          {/* Waiting Step */}
          {status === 'waiting' && (
            <motion.div
              key="waiting"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="text-center py-16"
            >
              <Clock className="w-24 h-24 mx-auto mb-8 opacity-40" />
              <h2 className="text-5xl mb-6">{t('order.waiting.title')}</h2>
              <p className="text-2xl mb-8 opacity-60" style={{ fontFamily: 'Inter, sans-serif' }}>
                {t('order.waiting.description')}
              </p>

              <div className="inline-flex items-center gap-4 px-12 py-6 border border-foreground/20">
                <Loader className="w-6 h-6 animate-spin" />
                <span className="text-4xl" style={{ fontFamily: 'JetBrains Mono, monospace' }}>
                  {formatTime(timeLeft)}
                </span>
              </div>

              <p className="mt-8 text-sm opacity-40" style={{ fontFamily: 'Inter, sans-serif' }}>
                {t('order.waiting.orderId')}: {orderId}
              </p>
            </motion.div>
          )}

          {/* Payment Step */}
          {status === 'payment' && (
            <motion.div
              key="payment"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="space-y-12"
            >
              <div className="text-center py-8 border-b border-foreground/10">
                <h2 className="text-5xl mb-4">{t('order.payment.title')}</h2>
                <p className="text-6xl" style={{ fontFamily: 'JetBrains Mono, monospace' }}>
                  {amount.toLocaleString('ru-RU')} ₽
                </p>
              </div>

              {/* Payment Method Tabs */}
              <div className="flex gap-4 border-b border-foreground/10">
                <button
                  onClick={() => setPaymentMethod('sbp')}
                  className={`pb-4 px-6 transition-all duration-500 ${
                    paymentMethod === 'sbp'
                      ? 'border-b-2 border-foreground opacity-100'
                      : 'opacity-40 hover:opacity-60'
                  }`}
                  style={{ fontFamily: 'Inter, sans-serif' }}
                >
                  <div className="flex items-center gap-2">
                    <QrCode size={20} />
                    <span>{t('order.payment.sbp')}</span>
                  </div>
                </button>
                <button
                  onClick={() => setPaymentMethod('card')}
                  className={`pb-4 px-6 transition-all duration-500 ${
                    paymentMethod === 'card'
                      ? 'border-b-2 border-foreground opacity-100'
                      : 'opacity-40 hover:opacity-60'
                  }`}
                  style={{ fontFamily: 'Inter, sans-serif' }}
                >
                  <div className="flex items-center gap-2">
                    <CreditCard size={20} />
                    <span>{t('order.payment.card')}</span>
                  </div>
                </button>
                <button
                  onClick={() => setPaymentMethod('yookassa')}
                  className={`pb-4 px-6 transition-all duration-500 ${
                    paymentMethod === 'yookassa'
                      ? 'border-b-2 border-foreground opacity-100'
                      : 'opacity-40 hover:opacity-60'
                  }`}
                  style={{ fontFamily: 'Inter, sans-serif' }}
                >
                  <div className="flex items-center gap-2">
                    <Smartphone size={20} />
                    <span>{t('order.payment.yookassa')}</span>
                  </div>
                </button>
              </div>

              {/* Payment Method Content */}
              <AnimatePresence mode="wait">
                {/* SBP */}
                {paymentMethod === 'sbp' && (
                  <motion.div
                    key="sbp"
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -20 }}
                    transition={{ duration: 0.4 }}
                    className="space-y-6"
                  >
                    <div className="text-center">
                      <h3 className="text-2xl mb-2">{t('order.payment.sbp.title')}</h3>
                      <p className="text-sm opacity-60" style={{ fontFamily: 'Inter, sans-serif' }}>
                        {t('order.payment.sbp.description')}
                      </p>
                    </div>

                    <div className="flex justify-center p-8 bg-white rounded-lg">
                      {sbpLink ? (
                        <div className="space-y-4">
                          <QRCodeSVG
                            value={sbpLink}
                            size={256}
                            level="H"
                            includeMargin={true}
                          />
                          <p className="text-xs text-center text-gray-600" style={{ fontFamily: 'Inter, sans-serif' }}>
                            {t('order.payment.sbp.scan')}
                          </p>
                        </div>
                      ) : (
                        <div className="w-64 h-64 bg-gray-100 flex items-center justify-center">
                          <Loader className="w-8 h-8 animate-spin text-gray-400" />
                        </div>
                      )}
                    </div>

                    <div className="text-center space-y-2">
                      <p className="text-sm opacity-60" style={{ fontFamily: 'Inter, sans-serif' }}>
                        {t('order.payment.sbp.hint')}
                      </p>
                      <div className="flex flex-wrap justify-center gap-2 pt-2">
                        {['Сбербанк', 'Тинькофф', 'Альфа-Банк', 'ВТБ', 'Райффайзен'].map((bank) => (
                          <span
                            key={bank}
                            className="px-3 py-1 text-xs border border-foreground/10 rounded-full"
                            style={{ fontFamily: 'Inter, sans-serif' }}
                          >
                            {bank}
                          </span>
                        ))}
                      </div>
                    </div>

                    <button
                      type="button"
                      className="w-full py-4 bg-foreground text-background hover:opacity-80 transition-opacity duration-500"
                      style={{ fontFamily: 'Inter, sans-serif' }}
                      onClick={() => setStatus('completed')}
                    >
                      {t('order.payment.confirm')}
                    </button>
                  </motion.div>
                )}

                {/* Card */}
                {paymentMethod === 'card' && (
                  <motion.div
                    key="card"
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -20 }}
                    transition={{ duration: 0.4 }}
                    className="space-y-6"
                  >
                    <div className="text-center">
                      <h3 className="text-2xl mb-2">{t('order.payment.card.title')}</h3>
                      <p className="text-sm opacity-60" style={{ fontFamily: 'Inter, sans-serif' }}>
                        {t('order.payment.card.description')}
                      </p>
                    </div>

                    <div className="space-y-4 max-w-md mx-auto">
                      <div>
                        <label className="block text-sm mb-2 opacity-70" style={{ fontFamily: 'Inter, sans-serif' }}>
                          {t('order.payment.card.number')}
                        </label>
                        <input
                          type="text"
                          placeholder="0000 0000 0000 0000"
                          maxLength={19}
                          className="w-full p-4 border border-foreground/20 bg-transparent focus:outline-none focus:border-foreground/40 transition-colors duration-300"
                          style={{ fontFamily: 'JetBrains Mono, monospace' }}
                        />
                      </div>

                      <div className="grid grid-cols-2 gap-4">
                        <div>
                          <label className="block text-sm mb-2 opacity-70" style={{ fontFamily: 'Inter, sans-serif' }}>
                            {t('order.payment.card.expiry')}
                          </label>
                          <input
                            type="text"
                            placeholder="ММ/ГГ"
                            maxLength={5}
                            className="w-full p-4 border border-foreground/20 bg-transparent focus:outline-none focus:border-foreground/40 transition-colors duration-300"
                            style={{ fontFamily: 'JetBrains Mono, monospace' }}
                          />
                        </div>
                        <div>
                          <label className="block text-sm mb-2 opacity-70" style={{ fontFamily: 'Inter, sans-serif' }}>
                            {t('order.payment.card.cvv')}
                          </label>
                          <input
                            type="text"
                            placeholder="CVV"
                            maxLength={3}
                            className="w-full p-4 border border-foreground/20 bg-transparent focus:outline-none focus:border-foreground/40 transition-colors duration-300"
                            style={{ fontFamily: 'JetBrains Mono, monospace' }}
                          />
                        </div>
                      </div>

                      <div>
                        <label className="block text-sm mb-2 opacity-70" style={{ fontFamily: 'Inter, sans-serif' }}>
                          {t('order.payment.card.holder')}
                        </label>
                        <input
                          type="text"
                          placeholder="IVAN IVANOV"
                          className="w-full p-4 border border-foreground/20 bg-transparent focus:outline-none focus:border-foreground/40 transition-colors duration-300 uppercase"
                          style={{ fontFamily: 'JetBrains Mono, monospace' }}
                        />
                      </div>

                      <div className="flex items-center gap-2 pt-2">
                        <img src="https://upload.wikimedia.org/wikipedia/commons/0/04/Visa.svg" alt="Visa" className="h-6 opacity-60" />
                        <img src="https://upload.wikimedia.org/wikipedia/commons/2/2a/Mastercard-logo.svg" alt="Mastercard" className="h-6 opacity-60" />
                        <img src="https://upload.wikimedia.org/wikipedia/commons/f/fa/MIR_logo.svg" alt="Мир" className="h-6 opacity-60" />
                      </div>

                      <button
                        type="button"
                        className="w-full py-4 bg-foreground text-background hover:opacity-80 transition-opacity duration-500 mt-6"
                        style={{ fontFamily: 'Inter, sans-serif' }}
                        onClick={() => setStatus('completed')}
                      >
                        {t('order.payment.button')} {amount.toLocaleString('ru-RU')} ₽
                      </button>
                    </div>
                  </motion.div>
                )}

                {/* YooKassa */}
                {paymentMethod === 'yookassa' && (
                  <motion.div
                    key="yookassa"
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -20 }}
                    transition={{ duration: 0.4 }}
                    className="space-y-6"
                  >
                    <div className="text-center">
                      <h3 className="text-2xl mb-2">{t('order.payment.yookassa.title')}</h3>
                      <p className="text-sm opacity-60" style={{ fontFamily: 'Inter, sans-serif' }}>
                        {t('order.payment.yookassa.description')}
                      </p>
                    </div>

                    <div className="grid grid-cols-2 sm:grid-cols-3 gap-4 max-w-2xl mx-auto">
                      {[
                        { name: 'ЮMoney', icon: '💳' },
                        { name: 'Qiwi', icon: '🥝' },
                        { name: 'WebMoney', icon: '💼' },
                        { name: 'Альфа-Клик', icon: '🏦' },
                        { name: 'Сбербанк Онлайн', icon: '🟢' },
                        { name: 'Тинькофф', icon: '🟡' },
                      ].map((method) => (
                        <button
                          key={method.name}
                          className="p-6 border border-foreground/20 hover:border-foreground/40 hover:bg-foreground/5 transition-all duration-300 text-center"
                          onClick={() => setStatus('completed')}
                        >
                          <div className="text-3xl mb-2">{method.icon}</div>
                          <div className="text-sm" style={{ fontFamily: 'Inter, sans-serif' }}>
                            {method.name}
                          </div>
                        </button>
                      ))}
                    </div>

                    <p className="text-xs text-center opacity-40" style={{ fontFamily: 'Inter, sans-serif' }}>
                      {t('order.payment.yookassa.redirect')}
                    </p>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          )}

          {/* Completed Step */}
          {status === 'completed' && (
            <motion.div
              key="completed"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="text-center py-16"
            >
              <CheckCircle className="w-24 h-24 mx-auto mb-8 text-green-600" />
              <h2 className="text-5xl mb-6">{t('order.completed.title')}</h2>
              <p className="text-xl opacity-60" style={{ fontFamily: 'Inter, sans-serif', maxWidth: '65ch', margin: '0 auto' }}>
                {t('order.completed.description')}
              </p>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.div>
    </div>
  );
}
