import React, { useState } from 'react';
import { ArrowLeft, CreditCard, Check } from 'lucide-react';

const EcoCashPayment = ({ 
  order, 
  onBack, 
  onPaymentSuccess, 
  merchantNumber = "0785493854" 
}) => {
  const [phoneNumber, setPhoneNumber] = useState('');
  const [isProcessing, setIsProcessing] = useState(false);
  const [paymentStatus, setPaymentStatus] = useState('pending');

  const handleEcoCashPayment = async () => {
    if (!phoneNumber.trim()) {
      alert('Please enter your EcoCash phone number');
      return;
    }

    setIsProcessing(true);
    
    try {
      // In a real implementation, you would call your backend API
      // which would integrate with PayNow or EcoCash directly
      
      // For demonstration, we'll simulate the payment process
      setTimeout(() => {
        setIsProcessing(false);
        setPaymentStatus('success');
        
        // After successful payment simulation
        setTimeout(() => {
          onPaymentSuccess();
        }, 2000);
      }, 3000);
      
      // In a real implementation, you would redirect to EcoCash:
      // window.location.href = `tel:*151*1*1*${merchantNumber}*${order.total}*1#`;
      
    } catch (error) {
      setIsProcessing(false);
      setPaymentStatus('failed');
      console.error('Payment error:', error);
    }
  };

  if (paymentStatus === 'success') {
    return (
      <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
        <div className="bg-white p-8 max-w-md rounded-xl text-center">
          <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
            <Check className="text-green-600" size={40} />
          </div>
          <h2 className="text-2xl font-bold mb-2">Payment Successful!</h2>
          <p className="text-lg mb-6">
            Thank you for your payment!
          </p>
          <p className="mb-4">
            Your EcoCash payment to {merchantNumber} was processed successfully.
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
      <div className="bg-white p-6 md:p-8 max-w-md w-full mx-4 rounded-xl shadow-lg">
        <div className="flex items-center gap-4 mb-6">
          <button
            onClick={onBack}
            className="bg-amber-600 text-white p-2 rounded-lg hover:bg-amber-700"
            aria-label="Go back to payment options"
          >
            <ArrowLeft size={20} />
          </button>
          <h1 className="text-2xl md:text-3xl font-bold">EcoCash Payment</h1>
        </div>

        <div className="mb-6">
          <h2 className="text-xl font-semibold mb-4">Order Summary</h2>
          <div className="bg-gray-100 p-4 rounded-lg">
            <p className="text-lg">Total Amount: ${order.total}</p>
            <p className="text-sm mt-2">You will pay to: {merchantNumber}</p>
          </div>
        </div>

        <div className="space-y-4">
          <div>
            <label className="block text-sm font-medium mb-2">
              Your EcoCash Phone Number
            </label>
            <input
              type="tel"
              value={phoneNumber}
              onChange={(e) => setPhoneNumber(e.target.value)}
              className="w-full p-3 rounded-lg border border-gray-300 bg-white focus:ring-2 focus:ring-amber-500"
              placeholder="0771234567"
              aria-label="EcoCash phone number"
            />
          </div>

          <div className="bg-blue-50 p-4 rounded-lg">
            <h3 className="font-semibold text-blue-800 mb-2">How it works:</h3>
            <ol className="text-sm text-blue-700 list-decimal list-inside space-y-1">
              <li>Enter your EcoCash registered phone number</li>
              <li>Click "Pay with EcoCash"</li>
              <li>Confirm the payment on your phone when prompted</li>
              <li>Wait for payment confirmation</li>
            </ol>
          </div>

          <button
            onClick={handleEcoCashPayment}
            disabled={isProcessing}
            className="w-full py-3 rounded-lg font-semibold flex items-center justify-center gap-2 disabled:opacity-50 bg-green-600 text-white hover:bg-green-700"
          >
            {isProcessing ? (
              <>
                <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white"></div>
                Processing...
              </>
            ) : (
              <>
                <CreditCard size={20} />
                Pay with EcoCash (${order.total})
              </>
            )}
          </button>
        </div>
      </div>
    </div>
  );
};

export default EcoCashPayment;