import React, { useState, useEffect } from 'react';
import { Button } from '../../components/ui/button';
import { Input } from '../../components/ui/input';
import { useAuth } from '../../context/AuthContext';

import { getCredit, topupCredit } from '../../services/credit';

import './CreditTopUp.css';
import CreditTopUpSkeleton from './CreditTopUpSkeleton';

const CreditTopUp = () => {
  const [loading, setLoading] = useState(true);
  const {user} = useAuth();
  const [currentCredit, setCurrentCredit] = useState(0);
  const [message, setMessage] = useState({ text: '', type: '' });
  const [topUpAmount, setTopUpAmount] = useState('');

  const [selectedPreset, setSelectedPreset] = useState<number | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const presetAmounts = [5, 10, 100, 300, 500, 1000];


  useEffect(()=> {


    const fetchCredit = async ()=>{

      try{
        setLoading(true);

        const response = await getCredit();

        setCurrentCredit(response.data.credit);
        

      }catch(err:any){

        console.error("Error fetching credit: ", err);

        const errMsg = err.response?.status === 401 ? 'Please login to view your credit information.': 'Failed to load credit data.';
        setMessage({text: errMsg , type: 'error'});
 
      }finally{
        const timer = setTimeout(()=>{

          setLoading(false);

        },1500);

        return () => clearTimeout(timer);
      }

    }

    fetchCredit();

  }, []); 

  const handlePresetClick = (amount: number) => {
    setTopUpAmount(amount.toString());
    setSelectedPreset(amount);
  };

  const handleInputChange = (e:any) => {

    const value = e.target.value.replace(/[^0-9]/g, '');
    setTopUpAmount(value);
    setSelectedPreset(null);

  };

  const handleTopUpSubmit = async (e:any) => {
    e.preventDefault();

    const amountToAdd = parseInt(topUpAmount, 10);

    if(isNaN(amountToAdd) || amountToAdd <= 0){
      setMessage({text: 'Please enter a valid amount (must be greater than 0)' , type: 'error'});
      return;
    }

    setIsSubmitting(true);
    setMessage({text:'', type: ''});
    
    try{

      const response = await topupCredit(amountToAdd);

      const newCredit = response.data.newCredit;
      setCurrentCredit(newCredit);
      setMessage({text: `Top-successful! new balance: ${newCredit.toLocaleString()} $` , type: 'success'});
      setTopUpAmount('');
      setSelectedPreset(null);

    }catch(err:any){

       console.error("Error topping up:", err);
      const errorMessage = err.response?.data?.message || 'Top-up issued';
      setMessage({ text: errorMessage, type: 'error' });

    }finally{
      setIsSubmitting(false);
    }

  };

  useEffect(() =>{

    if(message.text){

      const timer = setTimeout(() =>{
        setMessage({text: '' , type: ''});
      }, 5000);
      return () => clearTimeout(timer);
    }

  }, [message]);

  if(loading){

    return <CreditTopUpSkeleton />

  }

  return (
    <div className='credit-topup-container'>
      <h2>Credit Top-up</h2>
      <div className='credit-display'>
        Balance: <span>{currentCredit?.toLocaleString()}</span> $
      </div>
      <form onSubmit={handleTopUpSubmit} className='topup-form'>
        <label htmlFor='amount'>Select the amount to top up</label>
        <div className='preset-buttons'>
          {presetAmounts.map((amount) => (
            <Button
              key={amount}
              onClick={() => handlePresetClick(amount)}
              type='button'
              className={selectedPreset === amount ? 'active' : ''}
            >
              {amount}
            </Button>
          ))}
        </div>
        <Input
          value={topUpAmount}
          placeholder='Or enter your own amount'
          className='amount-input'
          type='text'
          id='amount'
          onChange={handleInputChange}
        />
        <Button type='submit' className='submit-button'>
          Confirm Top-up
        </Button>
      </form>
      {message.text && (<div className={`message ${message.type}`}>{message.text}</div>)}
    </div>
  );
};

export default CreditTopUp;
