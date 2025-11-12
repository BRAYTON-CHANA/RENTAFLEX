'use client';

import React, { useState, useEffect } from 'react';
import { useReservation } from '@/hooks/reservation/useReservation';
import { format } from 'date-fns';
import { useGetInfoHostGuest } from '@/hooks/notifications/useGetInfoHostGuest';
import { useNotification } from '@/hooks/notifications/useNotification';

interface PaymentModalProps {
  isOpen: boolean;
  onClose: () => void;
  onPaymentSuccess: (reservationId: number) => void;
  totalAmount: number;
  reservationDetails: {
    checkIn: Date;
    checkOut: Date;
    nights: number;
  };
  accommodationId: number;
}

type PaymentMethod = 'tarjeta' | 'transferencia' | 'efectivo';

const PaymentModal: React.FC<PaymentModalProps> = ({ 
  isOpen, 
  onClose, 
  onPaymentSuccess, 
  totalAmount,
  reservationDetails,
  accommodationId
}) => {
  const [paymentMethod, setPaymentMethod] = useState<PaymentMethod>('tarjeta');
  const [transactionReference, setTransactionReference] = useState('');
  const [cardData, setCardData] = useState({
    cardNumber: '',
    cardHolder: '',
    expiryDate: '',
    cvv: '',
    cardType: '' as 'visa' | 'mastercard' | 'amex' | ''
  });
  const [isSuccessHandled, setIsSuccessHandled] = useState(false);

  const { createReservation, loading, error, success, reservationId } = useReservation();
  const { getInfo: getInfoHostGuest } = useGetInfoHostGuest();
  const { sendEmail } = useNotification();

  useEffect(() => {
    const handleSuccess = async () => {
      if (success && reservationId && !isSuccessHandled) {
        setIsSuccessHandled(true); // Prevent re-entry
        onPaymentSuccess(reservationId);
        try {
          const info = await getInfoHostGuest(reservationId);
          if (info) {
            // Email to guest
            await sendEmail({
              to: info.email_huesped,
              subject: '¡Reserva Creada Exitosamente!',
              message: `¡Hola ${info.nombre_completo_huesped}! Tu reserva ha sido creada exitosamente.`,
            });

            // Email to host
            await sendEmail({
              to: info.email_host,
              subject: '¡Nueva Reserva!',
              message: `¡Hola ${info.nombre_completo_host}! Han reservado tu alojamiento.`,
            });
          }
        } catch (error) {
          console.error("Failed to send notification emails:", error);
        }
        window.location.href = '/';
      }
    };
    
    handleSuccess();
  }, [success, reservationId, onPaymentSuccess, getInfoHostGuest, sendEmail, isSuccessHandled]);

  // Detectar tipo de tarjeta basado en el número
  useEffect(() => {
    const number = cardData.cardNumber.replace(/\s/g, '');
    if (/^4/.test(number)) {
      setCardData(prev => ({ ...prev, cardType: 'visa' }));
    } else if (/^5[1-5]/.test(number)) {
      setCardData(prev => ({ ...prev, cardType: 'mastercard' }));
    } else if (/^3[47]/.test(number)) {
      setCardData(prev => ({ ...prev, cardType: 'amex' }));
    } else {
      setCardData(prev => ({ ...prev, cardType: '' }));
    }
  }, [cardData.cardNumber]);

  const formatCardNumber = (value: string) => {
    const cleaned = value.replace(/\s/g, '').replace(/\D/g, '');
    const chunks = cleaned.match(/.{1,4}/g);
    return chunks ? chunks.join(' ') : '';
  };

  const formatExpiryDate = (value: string) => {
    const cleaned = value.replace(/\D/g, '');
    if (cleaned.length >= 3) {
      return `${cleaned.slice(0, 2)}/${cleaned.slice(2, 4)}`;
    }
    return cleaned;
  };

  const handleCardInputChange = (field: keyof typeof cardData, value: string) => {
    let formattedValue = value;
    
    if (field === 'cardNumber') {
      formattedValue = formatCardNumber(value);
    } else if (field === 'expiryDate') {
      formattedValue = formatExpiryDate(value);
    } else if (field === 'cvv') {
      formattedValue = value.replace(/\D/g, '').slice(0, cardData.cardType === 'amex' ? 4 : 3);
    }
    
    setCardData(prev => ({ ...prev, [field]: formattedValue }));
  };

  const validateCardForm = () => {
    if (cardData.cardNumber.replace(/\s/g, '').length < 16) return false;
    if (cardData.cardHolder.trim().length < 3) return false;
    if (cardData.expiryDate.length !== 5) return false;
    if (cardData.cvv.length < 3) return false;
    return true;
  };

  const handlePayment = async () => {
    if (paymentMethod === 'transferencia' && !transactionReference) {
      alert('Por favor, introduce la referencia de la transferencia.');
      return;
    }

    if (paymentMethod === 'tarjeta' && !validateCardForm()) {
      alert('Por favor, completa todos los datos de la tarjeta correctamente.');
      return;
    }

    const reservationData = {
      id_alojamiento: accommodationId,
      fecha_entrada: format(reservationDetails.checkIn, 'yyyy-MM-dd'),
      fecha_salida: format(reservationDetails.checkOut, 'yyyy-MM-dd'),
      precio_total: totalAmount,
      metodo_pago: paymentMethod,
      ...(paymentMethod === 'transferencia' && { referencia_transaccion: transactionReference }),
      ...(paymentMethod === 'tarjeta' && { 
        referencia_transaccion: `TARJ_${Date.now()}_${Math.random().toString(36).substr(2, 9)}` 
      }),
    };

    await createReservation(reservationData);
  };

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD' }).format(amount);
  };
  
  const handleClose = () => {
    setPaymentMethod('tarjeta');
    setTransactionReference('');
    setCardData({
      cardNumber: '',
      cardHolder: '',
      expiryDate: '',
      cvv: '',
      cardType: ''
    });
    setIsSuccessHandled(false); // Reset on close
    onClose();
  };

  const renderPaymentForm = () => {
    switch (paymentMethod) {
      case 'tarjeta':
        return (
          <div className="bg-blue-50 p-4 rounded-lg space-y-4">
            <h3 className="font-semibold text-blue-800 mb-2">Datos de la Tarjeta</h3>
            
            <div>
              <label htmlFor="cardNumber" className="block text-sm font-medium text-blue-800 mb-1">
                Número de Tarjeta *
              </label>
              <div className="relative">
                <input
                  type="text"
                  id="cardNumber"
                  value={cardData.cardNumber}
                  onChange={(e) => handleCardInputChange('cardNumber', e.target.value)}
                  placeholder="1234 5678 9012 3456"
                  maxLength={19}
                  className="w-full p-3 border border-blue-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent pl-12"
                  required
                />
                <div className="absolute left-3 top-1/2 transform -translate-y-1/2">
                  {cardData.cardType === 'visa' && <span className="text-blue-600 font-bold">VISA</span>}
                  {cardData.cardType === 'mastercard' && <span className="text-red-600 font-bold">MC</span>}
                  {cardData.cardType === 'amex' && <span className="text-green-600 font-bold">AMEX</span>}
                  {!cardData.cardType && <span className="text-gray-400">💳</span>}
                </div>
              </div>
            </div>

            <div>
              <label htmlFor="cardHolder" className="block text-sm font-medium text-blue-800 mb-1">
                Nombre del Titular *
              </label>
              <input
                type="text"
                id="cardHolder"
                value={cardData.cardHolder}
                onChange={(e) => handleCardInputChange('cardHolder', e.target.value.toUpperCase())}
                placeholder="JUAN PEREZ"
                className="w-full p-3 border border-blue-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent uppercase"
                required
              />
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <label htmlFor="expiryDate" className="block text-sm font-medium text-blue-800 mb-1">
                  Vencimiento *
                </label>
                <input
                  type="text"
                  id="expiryDate"
                  value={cardData.expiryDate}
                  onChange={(e) => handleCardInputChange('expiryDate', e.target.value)}
                  placeholder="MM/AA"
                  maxLength={5}
                  className="w-full p-3 border border-blue-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  required
                />
              </div>
              <div>
                <label htmlFor="cvv" className="block text-sm font-medium text-blue-800 mb-1">
                  CVV *
                </label>
                <input
                  type="text"
                  id="cvv"
                  value={cardData.cvv}
                  onChange={(e) => handleCardInputChange('cvv', e.target.value)}
                  placeholder={cardData.cardType === 'amex' ? '1234' : '123'}
                  maxLength={cardData.cardType === 'amex' ? 4 : 3}
                  className="w-full p-3 border border-blue-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  required
                />
              </div>
            </div>

            <div className="bg-white p-3 rounded border border-blue-200">
              <div className="flex items-start space-x-2">
                <div className="text-green-500 mt-0.5">🔒</div>
                <div className="text-xs text-gray-600">
                  <p className="font-semibold text-green-600">Pago 100% Seguro</p>
                  <p>Tus datos están protegidos con encriptación SSL. No almacenamos información de tu tarjeta.</p>
                </div>
              </div>
            </div>
          </div>
        );

      case 'transferencia':
        return (
          <div className="bg-blue-50 p-4 rounded-lg space-y-3">
            <h3 className="font-semibold text-blue-800">Instrucciones para Transferencia</h3>
            <div className="space-y-1 text-sm border-t border-b border-blue-200 py-2">
              <p><strong>Banco:</strong> FinanzasParaTodos</p>
              <p><strong>Nro. Cuenta:</strong> 123-456-7890</p>
              <p><strong>Monto:</strong> {formatCurrency(totalAmount)}</p>
            </div>
            <div>
              <label htmlFor="transactionReference" className="block text-sm font-medium text-blue-800 mb-1">
                Número de Referencia *
              </label>
              <input
                type="text"
                id="transactionReference"
                value={transactionReference}
                onChange={(e) => setTransactionReference(e.target.value)}
                placeholder="Ej: 0012345"
                className="w-full p-2 border border-blue-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                required
              />
            </div>
          </div>
        );

      case 'efectivo':
        return (
          <div className="bg-green-50 p-4 rounded-lg">
            <h3 className="font-semibold text-green-800">Pago en Efectivo</h3>
            <p className="text-sm text-green-700">
              Tu reserva será confirmada y podrás realizar el pago al momento del check-in.
            </p>
          </div>
        );

      default:
        return null;
    }
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black bg-opacity-60 flex justify-center items-center z-[1000] p-4">
      <div className="bg-white rounded-2xl p-6 max-w-md w-full max-h-[90vh] overflow-y-auto">
        <div className="flex justify-between items-center mb-6">
          <h2 className="text-2xl font-bold text-gray-800">Confirmar Reserva</h2>
          <button onClick={handleClose} className="text-gray-400 hover:text-gray-600 text-2xl">×</button>
        </div>

        <div className="bg-gray-50 p-4 rounded-lg mb-6">
          <h3 className="font-semibold text-gray-800 mb-2">Tu Estadía</h3>
          <div className="space-y-1 text-sm text-gray-600">
            <div className="flex justify-between"><span>Check-in:</span><span>{format(reservationDetails.checkIn, 'dd/MM/yyyy')}</span></div>
            <div className="flex justify-between"><span>Check-out:</span><span>{format(reservationDetails.checkOut, 'dd/MM/yyyy')}</span></div>
            <div className="flex justify-between"><span>Noches:</span><span>{reservationDetails.nights}</span></div>
            <div className="border-t pt-2 mt-2"><div className="flex justify-between font-semibold text-lg text-gray-800"><span>Total:</span><span>{formatCurrency(totalAmount)}</span></div></div>
          </div>
        </div>

        <div className="mb-6">
          <label className="block text-sm font-medium text-gray-700 mb-3">Método de Pago</label>
          <div className="grid grid-cols-3 gap-2">
            {[
              { value: 'tarjeta', label: 'Tarjeta', icon: '💳' },
              { value: 'transferencia', label: 'Transferencia', icon: '🏦' },
              { value: 'efectivo', label: 'Efectivo', icon: '💰' }
            ].map((method) => (
              <button 
                key={method.value} 
                onClick={() => setPaymentMethod(method.value as PaymentMethod)} 
                className={`p-3 border-2 rounded-lg text-center transition-all ${
                  paymentMethod === method.value 
                    ? 'border-coral-500 bg-coral-50 text-coral-700' 
                    : 'border-gray-200 hover:border-gray-300'
                }`}
              >
                <div className="text-lg mb-1">{method.icon}</div>
                <div className="text-xs font-medium">{method.label}</div>
              </button>
            ))}
          </div>
        </div>
        
        <div className="mb-6">{renderPaymentForm()}</div>

        {error && (
          <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded relative mb-4" role="alert">
            <strong className="font-bold">¡Error!</strong>
            <span className="block sm:inline ml-2">{error}</span>
          </div>
        )}

        <div className="space-y-3">
          <button 
            onClick={handlePayment} 
            disabled={loading || (paymentMethod === 'tarjeta' && !validateCardForm())}
            className="w-full bg-coral-500 text-white py-3 rounded-lg font-semibold hover:bg-coral-600 disabled:bg-gray-400 disabled:cursor-not-allowed transition-colors"
          >
            {loading ? (
              <div className="flex items-center justify-center">
                <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white mr-3"></div>
                Procesando...
              </div>
            ) : 'Confirmar y Reservar'}
          </button>
        </div>
        
        <div className="text-center mt-4">
          <button onClick={handleClose} className="w-full text-gray-600 py-2 hover:text-gray-800 transition-colors text-sm">
            Cancelar
          </button>
        </div>
      </div>
    </div>
  );
};

export default PaymentModal;