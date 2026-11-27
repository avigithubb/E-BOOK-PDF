import React, { useState, useEffect } from 'react';
import { FileText, CheckCircle2, AlertCircle } from 'lucide-react';
import GooglePayButton from '@google-pay/button-react';
import { jwtDecode } from 'jwt-decode';
import { useAuth } from '../AuthContext';

const CartItem = (props) => {
  const [paymentData, setPaymentData] = useState({});
  const [paymentStatus, setPaymentStatus] = useState(false);
  const [statusMsg, setStatusMsg] = useState({ type: '', msg: '' });
  const { token } = useAuth?.() || { token: null };

  useEffect(() => {
    if (paymentStatus && token) {
      try {
        const decodedToken = jwtDecode(token);
        fetch('https://avle30zmf0.execute-api.ap-south-1.amazonaws.com/Prod/payment-gateway', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            payload: paymentData,
            user_id: decodedToken.user_id,
            pdf_name: props.pdf_name,
          }),
        })
          .then((res) => res.json())
          .then((data) => {
            if (data?.message === 'payment success' || data?.status === 'success') {
              setStatusMsg({
                type: 'success',
                msg: 'Payment successful! Visit My PDFs from your menu to download.',
              });
              if (props.onPaymentSuccess) {
                props.onPaymentSuccess(props.pdf_name);
              }
            } else {
              setStatusMsg({
                type: 'error',
                msg: data?.message || 'Payment processing was not completed.',
              });
            }
            setPaymentStatus(false);
          })
          .catch(() => {
            setStatusMsg({
              type: 'error',
              msg: 'Network error processing payment.',
            });
            setPaymentStatus(false);
          });
      } catch (err) {
        setPaymentStatus(false);
      }
    }
  }, [paymentStatus, token, paymentData, props]);

  return (
    <div className="rounded-[26px] border border-[#c6dbea] bg-white/70 p-5 sm:p-6 shadow-xs transition hover:bg-white hover:shadow-md">
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-5">
        <div className="flex items-center gap-4">
          <div className="flex h-16 w-14 shrink-0 items-center justify-center rounded-2xl bg-[#d8ebfb] text-[#1769aa]">
            <FileText size={28} />
          </div>
          <div>
            <span className="rounded-full bg-[#d8ebfb] px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-[.14em] text-[#1769aa]">
              {props.category || 'Academic Resource'}
            </span>
            <h3 className="serif mt-1 text-lg font-semibold text-[#102a43]">{props.pdf_name}</h3>
            <p className="text-xs text-[#5d7287]">Quantity: {props.quantity || 1}</p>
          </div>
        </div>

        <div className="flex flex-col sm:items-end gap-2 w-full sm:w-auto">
          <span className="serif text-2xl font-bold text-[#102a43]">
            ₹{props.price || 49}
          </span>
          <div className="mt-1">
            <GooglePayButton
              environment="TEST"
              buttonSizeMode="fill"
              paymentRequest={{
                apiVersion: 2,
                apiVersionMinor: 0,
                allowedPaymentMethods: [
                  {
                    type: 'CARD',
                    parameters: {
                      allowedAuthMethods: ['PAN_ONLY', 'CRYPTOGRAM_3DS'],
                      allowedCardNetworks: ['MASTERCARD', 'VISA'],
                    },
                    tokenizationSpecification: {
                      type: 'PAYMENT_GATEWAY',
                      parameters: {
                        gateway: 'example',
                        gatewayMerchantId: 'exampleGatewayMerchantId',
                      },
                    },
                  },
                ],
                merchantInfo: {
                  merchantId: 'BCR2DN7TSDNKXMQU',
                  merchantName: 'EPDF Reading Room',
                },
                transactionInfo: {
                  totalPriceStatus: 'FINAL',
                  totalPriceLabel: 'Total',
                  totalPrice: `${props.price || '49'}`,
                  currencyCode: 'INR',
                  countryCode: 'IN',
                },
              }}
              onLoadPaymentData={(paymentReq) => {
                setPaymentData(paymentReq);
                setPaymentStatus(true);
              }}
            />
          </div>
        </div>
      </div>

      {statusMsg.msg && (
        <div
          className={`mt-4 flex items-center gap-2 rounded-xl p-3 text-xs font-semibold ${
            statusMsg.type === 'success'
              ? 'bg-emerald-50 text-emerald-800 border border-emerald-200'
              : 'bg-rose-50 text-rose-800 border border-rose-200'
          }`}
        >
          {statusMsg.type === 'success' ? <CheckCircle2 size={15} /> : <AlertCircle size={15} />}
          {statusMsg.msg}
        </div>
      )}
    </div>
  );
};

export default CartItem;